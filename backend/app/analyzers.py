"""분석기 경계. 규칙(평판 포함)과 문장 전체 점수 모델은 CompositeAnalyzer에서 종합한다."""

import asyncio
from typing import Protocol

from .contracts import AnalysisInput, AnalysisResult, AnalysisStage, InputAssessment, RiskLevel, UrlFinding, UrlOccurrence, UrlReputation
from .rule_detection import RuleScan, scan_rules
from .rule_policy import decide
from .rule_templates import render
from .reputation_policy import combine_reputation
from .urls import extract_urls
from .sender_check import OfficialNumbers, check_sender, combine_sender
from .llm_policy import SENT_NOTICE, LlmScope, combine_llm, limitation_for, should_review, stage_status
from .llm_review import LlmReview, LlmReviewer, mask_for_llm
from .model_adapter import ModelState, prepare_model_text
from .model_policy import (
    BASE_LIMITATION, MODEL_LIMITATIONS, NORMAL_ACTIONS, STAGE_STATUS, ModelOutcome, combine_model, link_only, normal_eligible,
)
from .url_reputation import DisconnectedReputationProvider, UrlReputationProvider


RULES_ONLY_LIMITATION = "규칙 기반 개발 버전: 경량 모델의 문맥 분석은 아직 없어요. 결과는 안전을 보장하지 않아요."


class Analyzer(Protocol):
    async def analyze(self, data: AnalysisInput) -> AnalysisResult: ...


class RuleBasedAnalyzer:
    def __init__(self, reputation_provider: UrlReputationProvider | None = None, official_numbers: OfficialNumbers | None = None):
        # 공식 번호 목록은 create_app이 환경 변수로 지정된 파일에서 한 번 읽는다. 없으면 번호 형태만 비교한다.
        self.official_numbers = official_numbers
        # 실제 평판 조회는 create_app에서 앱당 한 번만 만든다. 직접 생성한 분석기는 외부로 조회하지 않는다.
        self.reputation_provider = reputation_provider if reputation_provider is not None else DisconnectedReputationProvider("not_configured")

    async def analyze(self, data: AnalysisInput) -> AnalysisResult:
        extraction = extract_urls(data.content, direct=data.input_type == "url")
        async def lookup(record):
            return await self.reputation_provider.lookup(record.value) if record.value else UrlReputation(status="not_requested")

        # The provider includes queue wait in its deadline. One slow URL must
        # not multiply the analysis deadline and erase already found text rules.
        reputations = await asyncio.gather(*(lookup(record) for record in extraction.records))
        urls = []
        for record, reputation in zip(extraction.records, reputations):
            urls.append(UrlFinding(
                original_url=record.original_url,
                normalized_url=record.value.normalized_url if record.value else None,
                ascii_host=record.value.ascii_host if record.value else None,
                validation_status="valid" if record.value else "invalid",
                validation_message=record.error or "HTTP(S) 주소 형식만 확인했어요. 실제 존재 여부나 안전 여부를 확인한 것은 아니에요.",
                warnings=record.warnings,
                occurrences=[UrlOccurrence(text=o.text, start=o.start, end=o.end) for o in record.occurrences],
                reputation=reputation,
            ))
        if data.input_type == "url":
            scan = RuleScan([], True, InputAssessment(status="url_only", reasons=["URL만으로는 문자의 발신자·요구 행동을 확인할 수 없어요."]))
        else:
            scan = scan_rules(data.content, url_spans=extraction.spans)
        level, reason = decide(scan)
        explanation, actions = render(scan, level)
        evidence = [finding.evidence for finding in scan.findings]
        # 보낸 번호 비교: 불일치만 판정을 올린다. 번호가 맞아도 낮추지 않는다 (sender_check.py).
        sender = check_sender(None if data.input_type == "url" else data.sender_number, scan.findings, self.official_numbers)
        level, reason, explanation, actions, evidence = combine_sender(level, reason, explanation, actions, evidence, sender)
        level, reason, explanation, actions, evidence = combine_reputation(level, reason, explanation, actions, evidence, urls)
        limitations = [
            RULES_ONLY_LIMITATION,
            "부정·인용·대화 주체를 처리하는 규칙은 제한적이며 우회 표현을 놓치거나 잘못 경고할 수 있어요.",
            *scan.assessment.reasons,
            *sender.limitations,
        ]
        valid_urls = [url for url in urls if url.validation_status == "valid"]
        if not valid_urls:
            reputation_stage = "not_applicable"
            if urls:
                limitations.append("형식 확인이 필요한 URL 후보는 평판 조회 대상으로 전달하지 않았어요.")
        elif all(url.reputation.status == "not_connected" for url in valid_urls):
            reputation_stage = "not_connected"
            limitations.append("URL의 형식과 평판은 별개예요. 평판 조회는 미연결이며 주소를 열거나 외부로 조회하지 않았어요.")
        elif any(url.reputation.status in {"unavailable", "timeout", "auth_error", "rate_limited", "not_connected"} for url in valid_urls):
            reputation_stage = "unavailable"
            limitations.append("평판 조회를 완료하지 못한 주소가 있어요. 규칙 결과를 안전 보증으로 사용하지 마세요.")
        else:
            reputation_stage = "completed"
            limitations.append("평판 결과 없음은 안전 판정이 아니며, 위협 목록 일치도 문자의 발신자나 사기를 확정하지 않아요. 문자 규칙의 근거는 함께 유지해요.")
        if any(url.reputation.status == "unknown" for url in valid_urls):
            limitations.append("전체 해시와 유효한 위협 유형이 일치하는 자료를 확인하지 못했어요. 미등록·새로운 위협을 놓칠 수 있어요.")
        return AnalysisResult(
            risk_level=level, confidence=None,
            risk_factors=list(dict.fromkeys(item.label for item in evidence)),
            explanation=explanation, action_guidance=actions,
            limitations=limitations, analysis_version="rules-reputation-dev-v9",
            evidence=evidence, input_assessment=scan.assessment,
            analysis_stages=[
                AnalysisStage(name="rules", status="completed"),
                AnalysisStage(name="lightweight_model", status="not_implemented"),
                AnalysisStage(name="url_reputation", status=reputation_stage),
                AnalysisStage(name="sender_check", status=sender.stage),
            ],
            policy_reason=reason, urls=urls,
        )


class CompositeAnalyzer:
    """규칙과 모델을 둘 다 실행하고 종합한다. 규칙 결과로 모델을 생략하지 않는다 (short-circuit 금지).

    모델 단계가 없거나 실패하면 규칙 결과와 근거를 그대로 두고 analysis_stages와 limitations에만 표시한다.
    """

    VERSION = "rules-model-dev-v10"

    def __init__(self, rules: RuleBasedAnalyzer, model_state: ModelState, model_timeout: float = 1.0,
                 llm: LlmReviewer | None = None, llm_scope: LlmScope = "model_uncertain", llm_timeout: float = 3.0):
        self.rules = rules
        self.model_state = model_state
        self.model_timeout = model_timeout
        # 조건부 추가 검토. 기본은 없음이다. create_app은 켜는 조건을 모두 만족할 때만 넣는다 (docs/LLM_POLICY.md).
        self.llm = llm
        self.llm_scope = llm_scope
        self.llm_timeout = llm_timeout

    async def _llm_review(self, data: AnalysisInput) -> LlmReview:
        masked = mask_for_llm(data.content, extract_urls(data.content).spans)
        try:
            async with asyncio.timeout(self.llm_timeout):
                return await self.llm.review(masked)
        except TimeoutError:
            return LlmReview("timeout")
        except Exception:
            # 예외 문자열에 입력이 섞일 수 있어 기록하지 않는다.
            return LlmReview("unavailable")

    async def _model_outcome(self, data: AnalysisInput) -> ModelOutcome:
        if data.input_type == "url":
            return "not_applicable"
        if self.model_state.status != "loaded" or self.model_state.model is None:
            return self.model_state.status
        model = self.model_state.model
        text = prepare_model_text(data.content, extract_urls(data.content).spans)
        try:
            # CPU 추론은 스레드에서 돌린다. 시간 초과 시 스레드는 끝까지 돌지만 결과는 버린다.
            async with asyncio.timeout(self.model_timeout):
                score = await asyncio.to_thread(model.score, text)
        except TimeoutError:
            return "timeout"
        except Exception:
            # 예외 문자열에 입력이 섞일 수 있어 기록하지 않는다.
            return "error"
        if score >= model.threshold:
            return "flagged"
        # 정상 임계값이 있는 모델만: 교차검증에서 어떤 사기 문자의 점수보다도 낮은 구간.
        normal_threshold = getattr(model, "normal_threshold", None)
        return "clear" if normal_threshold is not None and score < normal_threshold else "not_flagged"

    async def analyze(self, data: AnalysisInput) -> AnalysisResult:
        result, outcome = await asyncio.gather(self.rules.analyze(data), self._model_outcome(data))
        reputation_stage = next(stage.status for stage in result.analysis_stages if stage.name == "url_reputation")
        eligible = normal_eligible(result.risk_level, result.input_assessment.status, {e.rule_id for e in result.evidence},
                                   bool(result.urls), reputation_stage)
        level, reason, explanation = combine_model(result.risk_level, result.policy_reason, result.explanation, outcome, eligible,
                                                   link_only(result.risk_level, result.policy_reason, result.evidence))
        actions = result.action_guidance
        if level == RiskLevel.NORMAL and not result.evidence:
            actions = NORMAL_ACTIONS
        limitations = [BASE_LIMITATION, MODEL_LIMITATIONS[outcome], *(text for text in result.limitations if text != RULES_ONLY_LIMITATION)]
        stages = [stage if stage.name != "lightweight_model" else AnalysisStage(name="lightweight_model", status=STAGE_STATUS[outcome])
                  for stage in result.analysis_stages]
        # 조건부 추가 검토: 규칙과 모델을 모두 본 뒤, 판단하기 어려운 경우에만 호출한다. 실패해도 앞의 결과와 근거는 그대로다.
        review = None
        has_normal_band = getattr(self.model_state.model, "normal_threshold", None) is not None
        if self.llm is not None and should_review(level, outcome, result.input_assessment.status, bool(result.evidence),
                                                  self.llm_scope, has_normal_band):
            review = await self._llm_review(data)
            level, reason, explanation = combine_llm(level, reason, explanation, review)
            limitations += [SENT_NOTICE, limitation_for(review)]
        stages.append(AnalysisStage(name="llm_review", status=stage_status(self.llm is not None, review)))
        return result.model_copy(update={
            "action_guidance": actions,
            "risk_level": level, "policy_reason": reason, "explanation": explanation,
            "limitations": limitations, "analysis_version": self.VERSION, "analysis_stages": stages,
        })
