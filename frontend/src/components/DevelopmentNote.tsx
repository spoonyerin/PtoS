import {
  useUrlReputationStatus,
  type UrlReputationStatus,
} from '../hooks/useServiceStatus'

// 서버 상태에 맞춰 바뀌는 안내. 고정 문구("아직 연결되지 않았어요")는 켜진 서버에서 거짓이 된다.
// 준비 상태는 모델 연결 여부를 알려주지 않으므로 모델은 말하지 않는다.
const reputationNote: Record<UrlReputationStatus, string> = {
  // Google Safe Browsing 이용 조건: 주소 해시 전송과 목록의 한계(놓치거나 잘못 표시할 수 있음)를 알린다.
  live: '문자 속 링크는 주소에서 만든 일부 정보(해시)만 Google로 보내 위험 사이트 목록과 대조해요. Google 목록도 위험한 사이트를 놓치거나 안전한 사이트를 잘못 표시할 수 있어요.',
  off: '링크를 위험 사이트 목록과 대조하는 기능은 지금 꺼져 있어요.',
  unknown: '링크를 위험 사이트 목록과 대조하는 기능이 켜져 있는지 확인하지 못했어요.',
}

export function developmentNoteText(status: UrlReputationStatus): string {
  return `${reputationNote[status]} 분석 결과는 참고용이며 안전을 보장하지 않아요.`
}

export function DevelopmentNote() {
  const status = useUrlReputationStatus()
  return (
    <p className="development-note">
      {developmentNoteText(status)}
    </p>
  )
}
