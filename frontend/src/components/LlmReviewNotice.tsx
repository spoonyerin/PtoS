import { useLlmReviewStatus } from '../hooks/useServiceStatus'

export const LLM_REVIEW_NOTICE =
  '판단이 어려운 문자는 추가 검토를 위해, 주소·전화번호·긴 숫자를 가린 문장이 외부 AI 서비스로 전송될 수 있어요.'

// 문자 분석 요청 직전에 보이는 안내. 서버가 추가 검토를 켰다고 알려 줄 때만 보인다(2026-12-01 사용자 결정).
// 추가 검토는 기본 꺼짐이고 서버가 켜짐을 알리지 않으면 전송기도 만들지 않는다.
export function LlmReviewNotice() {
  if (useLlmReviewStatus() !== 'live') return null
  return <p className="hint url-check-notice llm-review-notice" role="note">{LLM_REVIEW_NOTICE}</p>
}
