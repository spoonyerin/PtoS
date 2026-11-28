"""모델 종합 v3(임시): 행동 요구가 링크 요구뿐인 문자는 모델이 점수를 낸 경우에만 모델 판단에 맡긴다.
모두 가짜 모델이며 실제 모델 성능 검증이 아니다. 문장은 직접 지은 예시다.
"""

import asyncio

import pytest

from app.analyzers import CompositeAnalyzer, RuleBasedAnalyzer
from app.contracts import AnalysisInput, FactorCode as F
from app.model_adapter import ModelState
from app.model_policy import LINK_ONLY_HEADING, LINK_MODEL_REASON, LINK_ONLY_REASON, MODEL_SIGNAL_EXPLANATION
from app.url_reputation import DisconnectedReputationProvider

LINK_ONLY = "[가상마트] 이번 주 할인 상품을 확인하세요.\n바로가기 https://example.invalid/a"
LINK_WITH_URGENCY_CREDENTIAL = "[가상은행] 오늘 자정까지 인증번호를 입력하세요. 확인: https://example.invalid/b"
LINK_AND_MONEY = "회비는 아래 계좌로 입금 바랍니다. 확인: https://example.invalid/c"


class FakeModel:
    version = "fake-v1"
    threshold = 0.5
    normal_threshold = 0.01

    def __init__(self, score=0.0, error=False):
        self._score, self.error = score, error

    def score(self, text):
        if self.error:
            raise RuntimeError("fail")
        return self._score


def run(text, state):
    analyzer = CompositeAnalyzer(RuleBasedAnalyzer(DisconnectedReputationProvider("test")), state, 1.0)
    return asyncio.run(analyzer.analyze(AnalysisInput(input_type="text", content=text)))


def rules_only(text):
    return asyncio.run(RuleBasedAnalyzer(DisconnectedReputationProvider("test")).analyze(AnalysisInput(input_type="text", content=text)))


def test_rules_alone_still_suspicious():
    result = rules_only(LINK_ONLY)
    assert result.risk_level.value == "suspicious" and result.policy_reason == "ACTIONABLE_SIGNAL"


@pytest.mark.parametrize("score", [0.2, 0.001])
def test_link_only_low_score_is_insufficient_not_normal(score):
    result = run(LINK_ONLY, ModelState("loaded", FakeModel(score)))
    assert result.risk_level.value == "insufficient_information"
    assert result.policy_reason == LINK_ONLY_REASON
    assert result.explanation.startswith(LINK_ONLY_HEADING)
    # 링크 근거와 행동 안내는 그대로 남는다.
    assert F.LINK_CLICK in {e.factor_code for e in result.evidence}
    assert result.action_guidance


def test_link_only_high_score_stays_suspicious():
    result = run(LINK_ONLY, ModelState("loaded", FakeModel(0.9)))
    assert result.risk_level.value == "suspicious"
    assert result.policy_reason == LINK_MODEL_REASON
    assert MODEL_SIGNAL_EXPLANATION in result.explanation


@pytest.mark.parametrize("state", [
    ModelState("not_configured", None), ModelState("load_failed", None), ModelState("loaded", FakeModel(error=True)),
])
def test_link_only_without_model_score_keeps_rule_warning(state):
    result = run(LINK_ONLY, state)
    assert result.risk_level.value == "suspicious" and result.policy_reason == "ACTIONABLE_SIGNAL"


@pytest.mark.parametrize("text", [LINK_WITH_URGENCY_CREDENTIAL, LINK_AND_MONEY])
def test_other_requests_are_not_handed_to_model(text):
    before = rules_only(text)
    after = run(text, ModelState("loaded", FakeModel(0.001)))
    assert before.risk_level.value in ("suspicious", "dangerous")
    assert after.risk_level == before.risk_level and after.policy_reason == before.policy_reason
