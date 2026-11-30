import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { LLM_REVIEW_NOTICE } from '../components/LlmReviewNotice'
import { ServiceStatusProvider, useUrlReputationStatus } from './useServiceStatus'

const NOTICE = '링크 주소는 그대로 보내지 않아요. 주소에서 만든 일부 정보(해시)만 Google로 보내 위험 사이트인지 조회해요.'

beforeEach(() => {
  history.replaceState(null, '', '/#text')
  vi.stubGlobal('scrollTo', vi.fn())
})

// 새 화면에는 입력 방식 라디오가 없다. 홈 메뉴로 다른 확인 화면에 들어간다.
async function openPage(name: '링크 확인하기' | '사진으로 확인하기') {
  await userEvent.click(screen.getByRole('button', { name: '홈으로 돌아가기' }))
  await userEvent.click(screen.getByRole('button', { name }))
}

function ReputationProbe() { return <span data-testid={`status-${useUrlReputationStatus()}`} /> }

function renderWith(fetchMock: ReturnType<typeof vi.fn>) {
  vi.stubGlobal('fetch', fetchMock)
  return render(<ServiceStatusProvider><ReputationProbe /><App /></ServiceStatusProvider>)
}

function ready(url_reputation: unknown, llm_review: unknown = 'off') {
  return vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'ready', mode: 'rules', url_reputation, llm_review })))
}

test('서버가 켜져 있어도 문자·링크 입력의 부연 설명을 숨긴다', async () => {
  const fetchMock = ready('live')
  renderWith(fetchMock)
  await screen.findByTestId('status-live')
  expect(screen.queryByText(NOTICE)).not.toBeInTheDocument()
  expect(fetchMock).toHaveBeenCalledWith('/api/v1/health/ready', expect.objectContaining({ cache: 'no-store' }))
  await openPage('링크 확인하기')
  expect(screen.queryByRole('note')).not.toBeInTheDocument()
  expect(screen.queryByText('실제 개인정보는 가리고 입력해주세요.')).not.toBeInTheDocument()
  expect(screen.queryByText(/Google로 보내 위험 사이트 목록과 대조해요/)).not.toBeInTheDocument()
})

test('꺼짐이 확인되면 안내를 숨긴다', async () => {
  renderWith(ready('off'))
  await screen.findByTestId('status-off')
  expect(screen.queryByRole('note')).toBeNull()
  expect(screen.queryByText(NOTICE)).toBeNull()
})

test.each([
  ['연결 실패', vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))],
  ['HTTP 503', vi.fn().mockResolvedValue(new Response('{}', { status: 503 }))],
  ['알 수 없는 값', ready('maybe')],
  ['JSON 아님', vi.fn().mockResolvedValue(new Response('not json'))],
])('상태 확인 실패(%s)여도 요청한 부연 설명은 숨기고 추가 검토 안내도 숨긴다', async (_name, fetchMock) => {
  renderWith(fetchMock)
  await waitFor(() => expect(fetchMock).toHaveBeenCalled())
  // 문자 입력 화면은 서버 상태와 무관하게 요청한 두 설명을 숨긴다.
  expect(screen.queryByText(NOTICE)).not.toBeInTheDocument()
  expect(screen.queryByText(LLM_REVIEW_NOTICE)).not.toBeInTheDocument()
  expect(screen.queryByText(/대조하는 기능이 켜져 있는지 확인하지 못했어요/)).not.toBeInTheDocument()
})

test('스크린샷 업로드 화면에는 전송 안내가 없다', async () => {
  renderWith(ready('live'))
  await screen.findByTestId('status-live')
  await openPage('사진으로 확인하기')
  expect(screen.queryByRole('note')).toBeNull()
})

test.each([
  ['live', /Google로 보내 위험 사이트 목록과 대조해요/],
  ['off', /대조하는 기능은 지금 꺼져 있어요/],
])('홈 하단 안내는 서버 상태(%s)에 맞춰 바뀌고 고정된 미연결 문구가 없다', async (status, expected) => {
  history.replaceState(null, '', '/')
  renderWith(ready(status))
  await screen.findByText(expected)
  expect(screen.queryByText(/아직 연결되지 않았어요/)).toBeNull()
})

test('추가 검토가 켜져 있다고 확인될 때만 문자 입력 화면에 전송 안내를 보이고 링크 입력에는 보이지 않는다', async () => {
  renderWith(ready('off', 'live'))
  await screen.findByTestId('status-off')
  expect(await screen.findByText(LLM_REVIEW_NOTICE)).toBeInTheDocument()
  expect(screen.queryByText(NOTICE)).toBeNull()
  await openPage('링크 확인하기')
  expect(screen.queryByText(LLM_REVIEW_NOTICE)).not.toBeInTheDocument()
})

test('추가 검토가 꺼져 있다고 확인되면 그 안내를 숨긴다', async () => {
  renderWith(ready('live', 'off'))
  await screen.findByTestId('status-live')
  expect(screen.queryByText(LLM_REVIEW_NOTICE)).toBeNull()
  expect(screen.queryByText(NOTICE)).not.toBeInTheDocument()
})

test('추가 검토 상태가 없어도 문자 입력 화면의 부연 설명은 숨긴다', async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'ready', mode: 'rules', url_reputation: 'off' })))
  renderWith(fetchMock)
  await waitFor(() => expect(fetchMock).toHaveBeenCalled())
  expect(screen.queryByText(LLM_REVIEW_NOTICE)).not.toBeInTheDocument()
  expect(screen.queryByText(NOTICE)).not.toBeInTheDocument()
})
