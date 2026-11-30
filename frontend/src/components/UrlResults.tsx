import type { UrlFinding } from '../api/types'
import { GOOGLE_PROVIDER, GoogleAdvisory, isGoogleWarning } from './GoogleAdvisory'

// 링크 확인 결과를 쉬운 말로 알려 준다. 확인하지 못한 경우는 안전하다는 뜻이 아님을 함께 알린다.
const NOT_SAFE = '안전하다는 뜻은 아니에요.'
const reputationLabels: Record<UrlFinding['reputation']['status'], string> = {
  not_connected: '이 링크는 위험 사이트 목록과 대조하지 않았어요.',
  not_requested: '주소 형식이 올바르지 않아 위험 사이트 목록과 대조하지 않았어요.',
  malicious: '위험한 사이트일 수 있다는 보고가 있어요. 링크를 누르지 마세요.',
  benign: `위험 사이트 목록에는 보고가 없었어요. 하지만 ${NOT_SAFE}`,
  unknown: `위험 사이트 목록에서 확실한 일치를 찾지 못했어요. ${NOT_SAFE}`,
  unavailable: `지금은 위험 사이트 목록을 확인하지 못했어요. ${NOT_SAFE}`,
  timeout: `확인이 오래 걸려 끝내지 못했어요. ${NOT_SAFE}`,
  auth_error: `지금은 위험 사이트 목록을 확인하지 못했어요. ${NOT_SAFE}`,
  rate_limited: `확인 요청이 많아 지금은 확인하지 못했어요. ${NOT_SAFE}`,
}

// 서버 reason에 맞는 덧붙임 설명. 상태 문장과 겹치는 실패 사유는 따로 적지 않는다.
const reasonNotes: Record<string, string> = {
  policy_pending: '링크 확인 기능이 꺼져 있어 주소 정보를 Google로 보내지 않았어요.',
  local_limit: '오늘 쓸 수 있는 링크 확인 횟수를 모두 써서 확인하지 못했어요.',
  unsupported_details: '목록에 있는 위험 정보 가운데 이 서비스가 판단에 쓰지 않는 종류가 있었어요.',
}

const threatNames: Record<string, string> = {
  SOCIAL_ENGINEERING: '속여서 정보를 빼가는 사이트',
  MALWARE: '악성 프로그램을 퍼뜨리는 사이트',
  UNWANTED_SOFTWARE: '원하지 않는 프로그램을 설치하게 하는 사이트',
  POTENTIALLY_HARMFUL_APPLICATION: '해로울 수 있는 앱을 퍼뜨리는 사이트',
}

export function UrlResults({ urls }: { urls: UrlFinding[] }) {
  return <section className="result-section url-results" aria-labelledby="urls-title">
    <h3 id="urls-title">문자 속 링크를 확인했어요</h3>
    {!urls.length ? <p>문자에서 링크를 찾지 못했어요.</p> : <ol>
      {urls.map((url, index) => {
        const threats = url.reputation.threat_types?.map(type => threatNames[type]).filter(Boolean) ?? []
        return <li key={index}>
          {/* 사용자 주소는 링크로 만들지 않고 일반 글자로만 보여 준다. */}
          <p className="url-original">{url.original_url}</p>
          {url.validation_status !== 'valid' && <p>{url.validation_message}</p>}
          <p>{reputationLabels[url.reputation.status]}</p>
          {url.reputation.reason && reasonNotes[url.reputation.reason] && <p>{reasonNotes[url.reputation.reason]}</p>}
          {threats.length > 0 && <p>보고된 내용: {threats.join(', ')}</p>}
          {isGoogleWarning(url) && <GoogleAdvisory />}
          {url.reputation.provider === GOOGLE_PROVIDER &&
            <p className="url-provider-note">Google 위험 사이트 목록으로 확인했어요. 이 목록도 위험한 사이트를 놓치거나 안전한 사이트를 위험으로 잘못 표시할 수 있어요.</p>}
          {url.occurrences.length > 1 && <p>같은 주소가 {url.occurrences.length}번 나왔어요.</p>}
          {url.warnings.map(warning => <p key={warning}>{warning}</p>)}
        </li>
      })}
    </ol>}
  </section>
}
