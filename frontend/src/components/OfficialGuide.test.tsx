import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { OfficialGuide } from './OfficialGuide'
import { guideCategories, guideOrganizations } from '../officialGuideData'

test('조사 자료의 56개 기관은 각 분야와 공식 확인 경로를 가진다', () => {
  expect(guideOrganizations).toHaveLength(56)
  expect(new Set(guideOrganizations.map(item => item.id)).size).toBe(56)
  expect(guideCategories.map(category => guideOrganizations.filter(item => item.categoryId === category.id).length)).toEqual([10, 8, 8, 8, 12, 10])
  for (const item of guideOrganizations) {
    expect(item.advice.length).toBeGreaterThanOrEqual(3)
    expect(item.links.length).toBeGreaterThan(0)
    for (const link of item.links) expect(link.href).toMatch(/^(https:\/\/|tel:\d+$)/)
    expect(new URL(item.sourceUrl).protocol).toBe('https:')
  }
})

test('각 분야의 기관 목록에서 안내와 공식 경로를 보고 선택 상태를 유지하며 돌아온다', async () => {
  const user = userEvent.setup()
  const onBack = vi.fn()
  render(<OfficialGuide onBack={onBack} />)
  for (const category of guideCategories) {
    const item = guideOrganizations.find(item => item.categoryId === category.id)!
    await user.click(screen.getByRole('button', { name: new RegExp(category.name) }))
    expect(screen.getByRole('heading', { name: category.name })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: item.name, pressed: false }))
    expect(screen.getByRole('heading', { name: item.name })).toBeInTheDocument()
    expect(screen.getByText(item.advice[0][0])).toBeInTheDocument()
    expect(screen.getByRole('link', { name: new RegExp(item.links[0].label) })).toHaveAttribute('href', item.links[0].href)
    await user.click(screen.getByRole('button', { name: '이전 가이드로 돌아가기' }))
    expect(screen.getByRole('button', { name: item.name, pressed: true })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '이전 가이드로 돌아가기' }))
  }
  await user.click(screen.getByRole('button', { name: '가족 보호로 돌아가기' }))
  expect(onBack).toHaveBeenCalledOnce()
  // 6개 분야를 모두 눌러 보므로 전체 테스트를 함께 돌리면 기본 5초 제한에 닿는다.
}, 20_000)

test('별칭·공백·영문 대소문자로 검색하고 미검색 상태에서 복구한다', async () => {
  const user = userEvent.setup()
  render(<OfficialGuide onBack={() => {}} />)
  const input = screen.getByRole('textbox', { name: '기관·은행·택배사 검색하기' })
  await user.type(input, 'my kt')
  expect(screen.getByRole('button', { name: /KT.*통신사/ })).toBeInTheDocument()
  await user.clear(input)
  await user.type(input, '서금원')
  await user.click(screen.getByRole('button', { name: /서민금융진흥원/ }))
  expect(screen.getByRole('heading', { name: '서민금융진흥원' })).toBeInTheDocument()
  expect(screen.getByText('광고성 대출 권유와 제도 안내 구분하기')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: '이전 가이드로 돌아가기' }))
  const categoryInput = screen.getByRole('textbox', { name: '기관·은행·택배사 검색하기' })
  await user.type(categoryInput, '없는기관')
  expect(screen.getByText(/일치하는 기관이 없어요/)).toBeInTheDocument()
  await user.clear(categoryInput)
  expect(screen.getByRole('button', { name: '금융감독원' })).toBeInTheDocument()
})

test('링크·SMS를 사용할 수 있는 기관의 예외는 기관별로 구분한다', async () => {
  const user = userEvent.setup()
  render(<OfficialGuide onBack={() => {}} />)
  await user.click(screen.getByRole('button', { name: /택배사·우체국/ }))
  await user.click(screen.getByRole('button', { name: '롯데택배' }))
  expect(within(screen.getByRole('list')).getByText('정상 배송 안내에도 링크가 올 수 있어요')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /1588-2121/ })).toHaveAttribute('href', 'tel:15882121')
})
