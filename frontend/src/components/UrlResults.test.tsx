import { render, screen } from '@testing-library/react'
import type { UrlFinding } from '../api/types'
import { UrlResults } from './UrlResults'
import { GOOGLE_ADVISORY_URL } from './GoogleAdvisory'

function finding(status: UrlFinding['reputation']['status']): UrlFinding {
  return {
    original_url: 'https://예시.한국/공지?private=token', normalized_url: 'https://xn--vv4b11d.xn--3e0b707e/', ascii_host: 'xn--vv4b11d.xn--3e0b707e',
    validation_status: 'valid', validation_message: '주소 형식만 확인했어요.', warnings: [], occurrences: [],
    reputation: { status, provider: 'google_safe_browsing_v5', checked_at: null, full_hash_verified: false, cache_hit: false },
  }
}

test.each([
  ['unknown', '확실한 일치를 찾지 못했어요'], ['auth_error', '확인하지 못했어요'],
  ['rate_limited', '확인 요청이 많아'], ['timeout', '오래 걸려'], ['unavailable', '확인하지 못했어요'],
] as const)('평판 상태 %s를 쉬운 말로 알리고 안전 판정으로 바꾸지 않으며 URL은 클릭되지 않는다', (status, label) => {
  const { container } = render(<UrlResults urls={[finding(status)]} />)
  expect(screen.getByText(new RegExp(label))).toBeVisible()
  expect(screen.getByText(/안전하다는 뜻은 아니에요/)).toBeVisible()
  expect(screen.getByText(/Google 위험 사이트 목록으로 확인했어요/)).toBeVisible()
  expect(container.querySelector('a, img, iframe')).toBeNull()
})

test('개발용 표기(해시·캐시·정규화 주소·확인 시각)를 보여 주지 않고 위협 유형은 쉬운 말로 보여 준다', () => {
  const url = finding('malicious')
  url.reputation = { ...url.reputation, full_hash_verified: true, threat_types: ['SOCIAL_ENGINEERING'], checked_at: '2026-10-23T00:00:00Z', cache_hit: true }
  render(<UrlResults urls={[url]} />)
  expect(screen.getByText(/속여서 정보를 빼가는 사이트/)).toBeVisible()
  expect(screen.queryByText(/SHA-256|캐시|정규화|ASCII|SOCIAL_ENGINEERING|2026-10-23/)).toBeNull()
  expect(screen.getByText(/잘못 표시할 수 있어요/)).toBeVisible()
})

test('기능이 꺼진 상태와 확인 횟수 소진을 구분한다', () => {
  const held = finding('not_connected')
  held.reputation.reason = 'policy_pending'
  const limited = finding('rate_limited')
  limited.reputation.reason = 'local_limit'
  render(<UrlResults urls={[held, limited]} />)
  expect(screen.getByText(/링크 확인 기능이 꺼져 있어/)).toBeVisible()
  expect(screen.getByText(/확인 횟수를 모두 써서/)).toBeVisible()
})

test('형식이 올바르지 않은 주소는 형식 안내를 보여 준다', () => {
  const url = finding('not_requested')
  url.validation_status = 'invalid'
  url.validation_message = '주소 형식을 확인해 주세요.'
  url.reputation.provider = null
  render(<UrlResults urls={[url]} />)
  expect(screen.getByText('주소 형식을 확인해 주세요.')).toBeVisible()
  expect(screen.getByText(/형식이 올바르지 않아/)).toBeVisible()
  expect(screen.queryByText(/Google/)).toBeNull()
})

test('Google 전체 해시 경고에만 고정 Advisory 링크 하나를 붙이고 사용자 URL은 링크로 만들지 않는다', () => {
  const url = finding('malicious')
  url.reputation = { ...url.reputation, full_hash_verified: true, threat_types: ['MALWARE'] }
  const { container } = render(<UrlResults urls={[url]} />)
  expect(screen.getByText('위험한 사이트일 수 있다는 보고가 있어요', { exact: false })).toBeVisible()
  expect(screen.getByText(/위험한 사이트를 놓치거나 안전한 사이트를 위험으로 잘못 표시할 수 있어요/)).toBeVisible()
  const links = container.querySelectorAll('a')
  expect(links).toHaveLength(1)
  expect(links[0]).toHaveAttribute('href', GOOGLE_ADVISORY_URL)
  expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer')
  expect(links[0]).toHaveTextContent('Advisory provided by Google')
  expect(container.querySelector('img, iframe')).toBeNull()
})

test.each([
  ['다른 공급자의 일치', 'other_provider', true],
  ['전체 해시 미검증', 'google_safe_browsing_v5', false],
])('%s에는 Google 표기를 붙이지 않는다', (_name, provider, verified) => {
  const url = finding('malicious')
  url.reputation = { ...url.reputation, provider, full_hash_verified: verified }
  const { container } = render(<UrlResults urls={[url]} />)
  expect(container.querySelector('a')).toBeNull()
  expect(screen.queryByText(/Advisory provided by Google/)).toBeNull()
})
