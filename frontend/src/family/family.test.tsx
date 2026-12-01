import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { familyApi } from '../api/family'
import { parseFamilyRoute } from '../components/family/FamilyPages'
import { factorCodes } from '../components/family/FamilySendSheet'
import { FamilyProvider } from '../hooks/useFamily'
import { ServiceStatusProvider } from '../hooks/useServiceStatus'
import { readDeviceToken, saveDeviceToken } from './deviceToken'
import { shareFixture } from '../test/shareFixture'

const summary = (overrides = {}) => ({
  premium: false, auto_alert: { enabled: false, link_id: null }, links: [], push_subscribed: false,
  waiting_requests: 0, new_replies: 0, server_time: '2026-11-25T01:00:00+00:00', ...overrides,
})

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
}

beforeAll(() => {
  HTMLDialogElement.prototype.showModal ??= function () {}
  HTMLDialogElement.prototype.close ??= function () {}
})
beforeEach(() => {
  vi.spyOn(HTMLDialogElement.prototype, 'showModal').mockImplementation(function (this: HTMLDialogElement) { this.open = true })
  vi.spyOn(HTMLDialogElement.prototype, 'close').mockImplementation(function (this: HTMLDialogElement) { this.open = false })
})

afterEach(() => localStorage.clear())

test('가족 화면 주소를 해석한다', () => {
  expect(parseFamilyRoute('#text')).toBeNull()
  expect(parseFamilyRoute('#family')).toEqual({ name: 'protect' })
  expect(parseFamilyRoute('#family/records/received')).toEqual({ name: 'records', box: 'received' })
  expect(parseFamilyRoute('#family/records')).toEqual({ name: 'records', box: 'sent' })
  expect(parseFamilyRoute('#family/request/abc')).toEqual({ name: 'request', id: 'abc' })
  expect(parseFamilyRoute('#family/invite/tok%2B')).toEqual({ name: 'invite', token: 'tok+' })
})

test('직접 공유하는 확인 요청에는 위험 요소 코드와 원문만 넣고 근거 목록·보낸 번호는 넣지 않는다', async () => {
  saveDeviceToken('device-token-123456')
  const fetchMock = vi.fn().mockResolvedValue(json({ request_ids: ['r1'] }, 201))
  vi.stubGlobal('fetch', fetchMock)
  const result = shareFixture()
  await familyApi.sendRequests({ link_ids: ['l1'], risk_level: result.risk_level, factor_codes: factorCodes(result), content: '문자 원문' })
  const [url, init] = fetchMock.mock.calls[0]
  expect(url).toBe('/api/v1/family/requests')
  expect(init.headers.Authorization).toBe('Bearer device-token-123456')
  const body = JSON.parse(init.body)
  expect(Object.keys(body).sort()).toEqual(['content', 'factor_codes', 'link_ids', 'risk_level'])
  expect(body.content).toBe('문자 원문')
})

test('서버가 기기를 모르면 저장한 기기 열쇠를 지운다', async () => {
  saveDeviceToken('device-token-123456')
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json({ error: { code: 'DEVICE_REQUIRED', message: 'x', retryable: false } }, 401)))
  await expect(familyApi.summary()).rejects.toMatchObject({ code: 'DEVICE_REQUIRED' })
  expect(readDeviceToken()).toBeNull()
})

function renderApp(fetchMock: ReturnType<typeof vi.fn>) {
  vi.stubGlobal('fetch', fetchMock)
  return render(<ServiceStatusProvider><FamilyProvider><App /></FamilyProvider></ServiceStatusProvider>)
}

function server(handlers: Record<string, (init?: RequestInit) => Response>) {
  return vi.fn(async (url: string, init?: RequestInit) => {
    const key = `${init?.method ?? 'GET'} ${url}`
    if (url === '/api/v1/health/ready') {
      return json({ status: 'ready', mode: 'rules', url_reputation: 'off', llm_review: 'off', family: 'live', push: 'off' })
    }
    const handler = handlers[key]
    if (!handler) throw new Error(`unexpected ${key}`)
    return handler(init)
  })
}

test('가족 기능이 꺼져 있어도 카드는 유지하고 실제 가족 요청은 보내지 않는다', async () => {
  history.replaceState(null, '', '/')
  const fetchMock = vi.fn().mockResolvedValue(json({ status: 'ready', mode: 'rules', url_reputation: 'off', llm_review: 'off' }))
  renderApp(fetchMock)
  await waitFor(() => expect(fetchMock).toHaveBeenCalled())
  const card = screen.getByRole('button', { name: /가족 보호/ })
  expect(card).toBeInTheDocument()
  await userEvent.click(card)
  expect(await screen.findByText(/가족 보호 기능이 이 서버에서 꺼져 있어요/)).toBeInTheDocument()
  expect(fetchMock.mock.calls.every(([url]) => url === '/api/v1/health/ready')).toBe(true)
  expect(readDeviceToken()).toBeNull()
})

test('홈의 가족 보호 카드에서 시연용 프리미엄을 시작하고 가족 연결 화면으로 간다', async () => {
  history.replaceState(null, '', '/')
  const fetchMock = server({
    'POST /api/v1/family/devices': () => json({ device_token: 'device-token-abcdefgh' }, 201),
    'PUT /api/v1/family/premium': () => json(summary({ premium: true })),
    'GET /api/v1/family/me': () => json(summary({ premium: true })),
  })
  renderApp(fetchMock)
  const tile = await screen.findByRole('button', { name: /가족 보호.*프리미엄 이용권/ })
  // 가족 보호를 쓰기 전에는 기기를 등록하지 않는다.
  expect(readDeviceToken()).toBeNull()
  await userEvent.click(tile)
  expect(await screen.findByRole('heading', { name: '가족 보호 프리미엄' })).toBeInTheDocument()
  expect(screen.getByText('시연용 · 실제 결제 없음')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: '프리미엄 시작하기 (시연용)' }))
  expect(await screen.findByText('프리미엄이 시작됐어요!')).toBeInTheDocument()
  expect(readDeviceToken()).toBe('device-token-abcdefgh')
  await userEvent.click(screen.getByRole('button', { name: '지금 가족 연결하기' }))
  expect(await screen.findByRole('heading', { name: '가족 연결하기' })).toBeInTheDocument()
  expect(location.hash).toBe('#family/connect')
})

test('받은 확인 요청에 의견을 보내고, 공유한 원문을 일반 텍스트로 보여 준다', async () => {
  saveDeviceToken('device-token-123456')
  history.replaceState(null, '', '/#family/request/r1')
  const item = {
    id: 'r1', box: 'received', name: '엄마', risk_level: 'dangerous', factor_codes: ['LINK_CLICK'], auto: false,
    content: '택배가 반송됐어요.\n<b>확인</b> https://example.invalid/a', created_at: '2026-11-25T01:00:00+00:00', expires_at: '2026-12-02T01:00:00+00:00', viewed_at: '2026-11-25T01:01:00+00:00', reply: null,
  }
  let sentBody = ''
  const fetchMock = server({
    'GET /api/v1/family/me': () => json(summary({ links: [{ id: 'l1', role: 'protected', name: '엄마', relation: null, status: 'connected', invite_expires_at: null }] })),
    'GET /api/v1/family/requests/r1': () => json(item),
    'POST /api/v1/family/requests/r1/reply': init => {
      sentBody = String(init?.body)
      return json({ ...item, reply: { choice: 'custom', text: '전화할게요', replied_at: '2026-11-25T01:02:00+00:00' } })
    },
  })
  renderApp(fetchMock)
  expect(await screen.findByText((_, node) => node?.tagName === 'SPAN' && node.textContent === '엄마 님이 확인을 요청했어요.')).toBeInTheDocument()
  expect(screen.getByText('링크 클릭·접속 요구')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: '위험 단계' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: '확인한 문자' })).toBeInTheDocument()
  const message = document.querySelector('.family-shared-message')!
  expect(message.textContent).toBe('택배가 반송됐어요.\n<b>확인</b> https://example.invalid/a')
  expect(message.querySelector('a, b')).toBeNull()
  expect(screen.queryByText(/문자 원문은 오지 않았어요/)).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('radio', { name: '직접 입력하기' }))
  await userEvent.type(screen.getByRole('textbox', { name: '보낼 메시지' }), '전화할게요')
  await userEvent.click(screen.getByRole('button', { name: '의견 보내기' }))
  expect(await screen.findByText('보낸 의견')).toBeInTheDocument()
  expect(JSON.parse(sentBody)).toEqual({ choice: 'custom', text: '전화할게요' })
})

const noticeRequest = {
  id: 'notice-request', box: 'received', name: '엄마', risk_level: 'dangerous', factor_codes: ['IMPERSONATION'],
  auto: false, content: null, created_at: '2026-11-30T01:00:00Z', expires_at: '2026-12-07T01:00:00Z', viewed_at: null, reply: null,
}
const noticeReply = { ...noticeRequest, id: 'notice-reply', box: 'sent', name: '우리 딸',
  reply: { choice: 'looks_dangerous', text: null, replied_at: '2026-11-30T02:00:00Z' } }

test('알림 합계와 요청·의견 목록을 표시하고 요청을 누를 때만 상세를 조회한다', async () => {
  history.replaceState(null, '', '/')
  saveDeviceToken('device-token-123456')
  const fetchMock = server({
    'GET /api/v1/family/me': () => json(summary({ waiting_requests: 1, new_replies: 1 })),
    'GET /api/v1/family/requests?box=received': () => json({ items: [noticeRequest] }),
    'GET /api/v1/family/requests?box=sent': () => json({ items: [noticeReply] }),
    'GET /api/v1/family/requests/notice-request': () => json(noticeRequest),
  })
  renderApp(fetchMock)
  const bell = screen.getByRole('button', { name: '알림' })
  await waitFor(() => expect(bell).toHaveAccessibleDescription('확인 대기 요청 1건, 새 의견 1건'))
  await userEvent.click(bell)
  await screen.findByRole('button', { name: /우리 딸 님이 의견을 보냈어요/ })
  const request = await screen.findByRole('button', { name: /엄마 님이 문자 확인을 요청했어요/ })
  expect(fetchMock.mock.calls.some(([url]) => String(url).endsWith('/requests/notice-request'))).toBe(false)
  await userEvent.click(request)
  expect(await screen.findByRole('heading', { name: '가족 보호 요청' })).toBeInTheDocument()
  expect(location.hash).toBe('#family/request/notice-request')
  expect(screen.queryByRole('dialog', { name: '알림' })).not.toBeInTheDocument()
})

test('의견 알림에서 상세로 이동하고 서버가 읽음 처리한 새 의견 건수가 갱신된다', async () => {
  history.replaceState(null, '', '/')
  saveDeviceToken('device-token-123456')
  let unread = 1
  const fetchMock = server({
    'GET /api/v1/family/me': () => json(summary({ premium: true, new_replies: unread })),
    'GET /api/v1/family/requests?box=received': () => json({ items: [] }),
    'GET /api/v1/family/requests?box=sent': () => json({ items: [noticeReply] }),
    'GET /api/v1/family/requests/notice-reply': () => { unread = 0; return json(noticeReply) },
  })
  renderApp(fetchMock)
  await userEvent.click(screen.getByRole('button', { name: '알림' }))
  await userEvent.click(await screen.findByRole('button', { name: /우리 딸 님이 의견을 보냈어요/ }))
  expect(await screen.findByRole('heading', { name: '확인 요청 상태' })).toBeInTheDocument()
  expect(location.hash).toBe('#family/request/notice-reply')
  await userEvent.click(screen.getByRole('button', { name: '홈으로' }))
  await waitFor(() => expect(screen.getByRole('button', { name: '알림' })).toHaveAccessibleDescription('확인 대기 요청 0건, 새 의견 0건'))
})

test('알림 조회 실패를 빈 목록으로 숨기지 않고 재시도할 수 있다', async () => {
  history.replaceState(null, '', '/')
  saveDeviceToken('device-token-123456')
  let failed = true
  const fetchMock = server({
    'GET /api/v1/family/me': () => json(summary()),
    'GET /api/v1/family/requests?box=received': () => failed ? json({ error: { code: 'UNKNOWN' } }, 503) : json({ items: [] }),
    'GET /api/v1/family/requests?box=sent': () => json({ items: [] }),
  })
  renderApp(fetchMock)
  await userEvent.click(screen.getByRole('button', { name: '알림' }))
  expect(await screen.findByRole('alert')).toBeInTheDocument()
  failed = false
  await userEvent.click(screen.getByRole('button', { name: '다시 불러오기' }))
  expect(await screen.findByText('아직 확인할 요청이나 도착한 의견이 없어요.')).toBeInTheDocument()
})

test('가족 보호를 시작하지 않은 기기에서 알림을 열어도 기기를 등록하지 않는다', async () => {
  history.replaceState(null, '', '/')
  const fetchMock = server({})
  renderApp(fetchMock)
  await userEvent.click(screen.getByRole('button', { name: '알림' }))
  expect(await screen.findByText(/아직 알림이 없어요. 가족을 연결하면/)).toBeInTheDocument()
  expect(fetchMock.mock.calls.every(([url]) => url === '/api/v1/health/ready')).toBe(true)
})

test.each([true, false])('프리미엄 %s에서도 두 역할의 가족을 한 목록에서 보고 관리한다', async premium => {
  saveDeviceToken('device-token-123456')
  history.replaceState(null, '', '/#family')
  const links = [
    { id: 'guardian-1', role: 'guardian', name: '우리 딸', relation: 'child', status: 'pending', invite_expires_at: '2026-12-02T01:00:00+00:00' },
    { id: 'protected-1', role: 'protected', name: '동생', relation: null, status: 'connected', invite_expires_at: null },
  ]
  renderApp(server({ 'GET /api/v1/family/me': () => json(summary({ premium, links })) }))
  expect(await screen.findByRole('heading', { name: '연결된 가족' })).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: '내가 지켜 주는 가족' })).toBeNull()
  expect(document.querySelectorAll('.family-link-list')).toHaveLength(1)
  expect(screen.getByText('우리 딸').closest('li')).toHaveTextContent('자식수락 대기')
  expect(screen.getByText('동생').closest('li')).toHaveTextContent('확인 요청을 받아요연결 완료')
  expect(screen.queryByRole('button', { name: '+ 가족 더 연결하기' }) !== null).toBe(premium)
  await userEvent.click(screen.getByRole('button', { name: '수정하기' }))
  expect(screen.getAllByRole('button', { name: '연결 끊기' })).toHaveLength(2)
})

const homeLink = (id: string, role: 'guardian' | 'protected', name: string, status: 'connected' | 'pending' = 'connected') => ({
  id, role, name, relation: role === 'guardian' ? 'child' : null, status,
  invite_expires_at: status === 'pending' ? '2026-12-02T01:00:00+00:00' : null,
})
test.each([
  { name: '보호자 한 명', premium: false, links: [homeLink('p1', 'protected', '엄마')], detail: '✓ 엄마 님과 연결 완료' },
  { name: '고령자 한 명', premium: true, links: [homeLink('g1', 'guardian', '우리 딸♥')], detail: '✓ 우리 딸♥ 님과 연결 완료' },
  { name: '두 역할과 수락 대기 혼합', premium: true, links: [homeLink('g1', 'guardian', '우리 딸♥'), homeLink('p1', 'protected', '동생'), homeLink('g2', 'guardian', '우리 아들', 'pending')], detail: '✓ 우리 딸♥ 님 외 1명과 연결 완료' },
])('홈 연결 안내를 역할과 무관하게 표시한다: $name', async ({ premium, links, detail }) => {
  saveDeviceToken('device-token-123456')
  history.replaceState(null, '', '/')
  renderApp(server({ 'GET /api/v1/family/me': () => json(summary({ premium, links })) }))
  expect(await screen.findByText(detail)).toHaveClass('is-connected')
  expect(screen.queryByText('✓ 가족을 지켜 주고 있어요')).toBeNull()
})
