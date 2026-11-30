import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // 회귀가 발생해도 테스트 중 사용자 URL에 실제로 연결하지 않는다.
  await page.route('**/*', (route) => {
    if (new URL(route.request().url()).origin !== 'http://127.0.0.1:5173')
      return route.abort()
    return route.continue()
  })
})

test('직접 IDN URL을 전송하고 쉬운 링크 결과를 링크 없이 표시한다', async ({
  page,
}) => {
  const external: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== 'http://127.0.0.1:5173')
      external.push(request.url())
  })
  await page.goto('/#text')
  await page.getByRole('button', { name: '홈으로 돌아가기' }).click()
  await page.getByRole('button', { name: '링크 확인하기', exact: true }).click()
  await page
    .getByRole('textbox', { name: 'URL 주소' })
    .fill('https://예시.한국/공지')
  const response = page.waitForResponse(
    (r) =>
      r.url().endsWith('/api/v1/analyses') && r.request().method() === 'POST',
  )
  await page.getByRole('button', { name: '분석하기' }).click()
  const api = await response
  expect(api.request().postDataJSON().input_type).toBe('url')
  const body = await api.json()
  expect(body.urls[0].reputation.status).toBe('not_connected')
  await expect(
    page.getByRole('heading', { name: '정보 부족', exact: true }),
  ).toBeVisible()
  expect(body.urls[0].original_url).toBe('https://예시.한국/공지')
  await page.locator('.result-details > summary').click()
  const section = page.getByRole('region', { name: '문자 속 링크를 확인했어요' })
  await expect(section).toContainText('https://예시.한국/공지')
  await expect(section).toContainText('위험 사이트 목록과 대조하지 않았어요')
  await expect(section).not.toContainText(/정규화|ASCII|xn--/)
  await expect(page.locator('.result-card a, .result-card iframe')).toHaveCount(0)
  expect(external).toEqual([])
  await page.screenshot({ path: 'test-results/url-direct.png', fullPage: true })
})

test('메시지의 구두점과 중복을 처리하고 무효 후보를 구분한다', async ({
  page,
}) => {
  await page.goto('/#text')
  await page
    .getByRole('textbox', { name: '문자 내용' })
    .fill(
      '😀 (HTTPS://EXAMPLE.INVALID:443), 다시 https://example.invalid/. 잘못된 https://-bad.invalid/ 주소입니다.',
    )
  const response = page.waitForResponse(r => r.url().endsWith('/api/v1/analyses') && r.request().method() === 'POST')
  await page.getByRole('button', { name: '분석하기' }).click()
  const body = await (await response).json()
  expect(body.urls).toHaveLength(2)
  expect(body.urls[0].occurrences).toHaveLength(2)
  expect(body.urls[0].reputation.status).toBe('not_connected')
  expect(body.urls[1].validation_status).toBe('invalid')
  expect(body.urls[1].reputation.status).toBe('not_requested')
  await expect(page.getByRole('heading', { name: '정보 부족', exact: true })).toBeVisible()
  await page.locator('.result-details > summary').click()
  const section = page.getByRole('region', { name: '문자 속 링크를 확인했어요' })
  await expect(section).toContainText('위험 사이트 목록과 대조하지 않았어요')
  await expect(section).toContainText('형식이 올바르지 않아')
  await expect(page.locator('.result-card a')).toHaveCount(0)
})

test('직접 잘못된 URL 오류 후 입력을 수정해 재시도한다', async ({ page }) => {
  await page.goto('/#text')
  await page.getByRole('button', { name: '홈으로 돌아가기' }).click()
  await page.getByRole('button', { name: '링크 확인하기', exact: true }).click()
  await page.getByRole('textbox').fill('ftp://example.invalid/')
  await page.getByRole('button', { name: '분석하기' }).click()
  await expect(page.getByRole('alert')).toContainText('http:// 또는 https://')
  await expect(page.getByRole('textbox')).toHaveValue('ftp://example.invalid/')
  await page.getByRole('textbox').fill('https://example.invalid/')
  await page.getByRole('button', { name: '분석하기' }).click()
  await expect(page.getByRole('heading', { name: '정보 부족', exact: true })).toBeVisible()
  await page.locator('.result-details > summary').click()
  await expect(page.getByRole('region', { name: '문자 속 링크를 확인했어요' })).toContainText('example.invalid')
})

test('최대 고유 URL 초과를 자르지 않고 안내한다', async ({ page }) => {
  await page.goto('/#text')
  await page
    .getByRole('textbox', { name: '문자 내용' })
    .fill(
      Array.from({ length: 11 }, (_, i) => `https://example.invalid/${i}`).join(
        ' ',
      ),
    )
  await page.getByRole('button', { name: '분석하기' }).click()
  await expect(page.getByRole('alert')).toContainText('10개 이하')
  await expect(
    page.getByRole('region', { name: '문자 속 링크를 확인했어요' }),
  ).toHaveCount(0)
})

test('링크 입력칸은 줄바꿈·화면 폭에 맞춰 늘어나고 지우면 다시 줄어든다', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#url')
  const input = page.getByRole('textbox', { name: 'URL 주소' })
  await expect(input).toHaveCSS('overflow-y', 'hidden')
  await expect(input).toHaveCSS('resize', 'none')
  const initial = (await input.boundingBox())!.height
  await input.fill('https://example.invalid/' + 'long-address-segment/'.repeat(12))
  await expect.poll(async () => (await input.boundingBox())!.height).toBeGreaterThan(initial)
  expect(await input.evaluate(el => el.scrollHeight <= el.clientHeight + 1)).toBe(true)
  const wide = (await input.boundingBox())!.height
  await page.setViewportSize({ width: 320, height: 740 })
  await expect.poll(async () => (await input.boundingBox())!.height).toBeGreaterThan(wide)
  expect(await input.evaluate(el => el.scrollHeight <= el.clientHeight + 1)).toBe(true)
  await page.screenshot({ path: 'test-results/url-auto-height.png', fullPage: true })
  await page.getByRole('button', { name: '입력 내용 지우기' }).click()
  await expect(input).toHaveValue('')
  await expect.poll(async () => (await input.boundingBox())!.height).toBeLessThan(wide)
  expect(await input.evaluate(el => el.scrollHeight <= el.clientHeight + 1)).toBe(true)
  await page.setViewportSize({ width: 390, height: 844 })
  await expect.poll(async () => (await input.boundingBox())!.height).toBeLessThanOrEqual(initial + 1)
  await expect(input).toBeFocused()
})
