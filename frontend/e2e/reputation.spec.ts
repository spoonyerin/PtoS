import { expect, test } from '@playwright/test'

// e2e가 쓰는 실제 백엔드가 평판 조회를 켜지 않았음을 확인한다. 이미 떠 있던 서버를 재사용해
// playwright.config.ts의 PTOS_SAFE_BROWSING_MODE='' 가 적용되지 않은 경우도 여기서 실패한다.
test('e2e 백엔드는 URL 평판 외부 조회를 하지 않는다', async ({ request }) => {
  const response = await request.post('/api/v1/analyses', { data: { input_type: 'url', content: 'https://example.invalid/e2e-guard' } })
  expect(response.status()).toBe(200)
  const body = await response.json()
  expect(body.urls[0].reputation.status).toBe('not_connected')
  expect(['key_missing', 'policy_pending']).toContain(body.urls[0].reputation.reason)
  expect(body.urls[0].reputation.provider).toBeNull()
  expect(body.analysis_stages[2]).toEqual({ name: 'url_reputation', status: 'not_connected' })
  const ready = await request.get('/api/v1/health/ready')
  expect(await ready.json()).toMatchObject({ status: 'ready', mode: 'rules', url_reputation: 'off', llm_review: 'off', push: 'off' })
})

const NOTICE = '주소에서 만든 일부 정보(해시)만 Google로 보내 위험 사이트인지 조회해요.'
const ADVISORY = 'https://developers.google.com/safe-browsing/v4/advisory'

test('실제 백엔드(꺼짐)에서는 전송 안내를 숨긴다', async ({ page }) => {
  await page.goto('/#text')
  await expect(page.locator('.input-screen .development-note')).toHaveCount(0)
  await expect(page.getByText(NOTICE)).toHaveCount(0)
})

for (const [name, handler] of [
  ['켜짐', (route: import('@playwright/test').Route) => route.fulfill({ json: { status: 'ready', mode: 'rules', url_reputation: 'live', llm_review: 'off' } })],
  ['상태 확인 실패', (route: import('@playwright/test').Route) => route.abort()],
] as const) {
  test(`가짜 준비 상태 ${name}여도 문자·링크·사진 입력의 요청한 부연 설명은 숨긴다`, async ({ page }) => {
    await page.route('**/api/v1/health/ready', handler)
    await page.goto('/#text')
    const notice = page.getByRole('note').filter({ hasText: NOTICE })
    await expect(notice).toHaveCount(0)
    await expect(page.locator('.input-screen .development-note')).toHaveCount(0)
    // 새 화면에는 입력 방식 라디오가 없다. 홈 메뉴로 링크·사진 확인 화면에 들어간다.
    await page.getByRole('button', { name: '홈으로 돌아가기' }).click()
    await page.getByRole('button', { name: '링크 확인하기' }).click()
    await expect(page.getByRole('note').filter({ hasText: NOTICE })).toHaveCount(0)
    await expect(page.getByText('실제 개인정보는 가리고 입력해주세요.', { exact: true })).toHaveCount(0)
    await expect(page.locator('.development-note')).toHaveCount(0)
    await expect(page.getByRole('textbox', { name: 'URL 주소' })).toHaveAttribute('aria-describedby', 'message-count')
    await page.getByRole('button', { name: '홈으로 돌아가기' }).click()
    await page.getByRole('button', { name: '사진으로 확인하기' }).click()
    await expect(page.getByRole('heading', { name: '사진으로 확인하기' })).toBeVisible()
    await expect(page.getByRole('note')).toHaveCount(0)
  })
}

// These are explicitly FAKE reputation response UI checks, never Google calls.
for (const [status, label] of [
  ['unknown', '안전 판정 아님'],
  ['auth_error', '인증 오류'],
  ['rate_limited', '호출 제한'],
  ['timeout', '시간 초과'],
  ['malicious', '전체 SHA-256 해시 일치'],
]) {
  test(`가짜 평판 ${status} 표시와 원문 근거·비링크를 브라우저로 확인한다`, async ({
    page,
  }) => {
    const external: string[] = []
    await page.route('**/*', (route) => {
      if (new URL(route.request().url()).origin !== 'http://127.0.0.1:5173') {
        external.push(route.request().url())
        return route.abort()
      }
      return route.continue()
    })
    await page.route('**/api/v1/analyses', async (route) => {
      const response = await route.fetch()
      const body = await response.json()
      const url = body.urls[0]
      url.reputation = {
        status,
        provider: 'google_safe_browsing_v5',
        checked_at: '2026-10-22T00:00:00Z',
        full_hash_verified: status === 'malicious',
        cache_hit: true,
        threat_types: status === 'malicious' ? ['SOCIAL_ENGINEERING'] : [],
      }
      if (status === 'malicious') {
        const occurrence = url.occurrences[0]
        body.risk_factors.push('URL 위협 목록의 전체 해시 일치')
        body.evidence.push({
          factor_code: 'URL_REPUTATION_MATCH',
          label: 'URL 위협 목록의 전체 해시 일치',
          source: 'url_reputation',
          rule_id: 'fake-browser-match',
          snippet: occurrence.text,
          start: occurrence.start,
          end: occurrence.end,
        })
      }
      await route.fulfill({ response, json: body })
    })
    await page.goto('/#text')
    await page
      .getByRole('textbox', { name: '문자 내용' })
      .fill('은행입니다. 인증번호를 알려주세요. https://example.invalid/test')
    await page.getByRole('button', { name: '분석하기' }).click()
    await expect(
      page.getByRole('heading', { name: '위험', exact: true }),
    ).toBeVisible()
    await page.locator('.result-details > summary').click()
    await expect(
      page.locator('q').filter({ hasText: '인증번호를 알려주세요' }),
    ).toBeVisible()
    const urls = page.getByRole('region', { name: 'URL 형식 및 평판' })
    await expect(urls).toContainText(label)
    await expect(urls).toContainText('Google Safe Browsing')
    await expect(urls).toContainText('안전한 사이트를 위험으로 잘못 표시할 수 있어요')
    // 사용자 URL은 링크가 아니다. 화면의 링크는 Google 경고에 붙는 고정 Advisory 주소뿐이다.
    await expect(urls.locator('img, iframe')).toHaveCount(0)
    await expect(page.locator('a[href*="example.invalid"]')).toHaveCount(0)
    if (status === 'malicious') {
      await expect(urls).toContainText('위험한 사이트일 수 있다는 보고가 있어요')
      const urlEvidence = page.locator('li').filter({ has: page.locator('q', { hasText: 'https://example.invalid/test' }) })
      await expect(urlEvidence.getByRole('link', { name: 'Advisory provided by Google' })).toHaveAttribute('href', ADVISORY)
      const ruleEvidence = page.locator('li').filter({ has: page.locator('q', { hasText: '인증번호를 알려주세요' }) })
      await expect(ruleEvidence.getByRole('link')).toHaveCount(0)
      // 요약 카드도 Google 경고 카드에만 표기한다 (C1).
      const googleCard = page.locator('.evidence-item').filter({ hasText: 'URL 위협 목록의 전체 해시 일치' })
      await expect(googleCard.getByRole('link', { name: 'Advisory provided by Google' })).toHaveAttribute('href', ADVISORY)
      const ruleCard = page.locator('.evidence-item').filter({ hasText: '인증번호·개인정보 요구' })
      await expect(ruleCard.getByRole('link')).toHaveCount(0)
      await expect(urls.locator('a')).toHaveCount(1)
      await expect(urls.locator('a')).toHaveAttribute('href', ADVISORY)
      const hrefs = await page.locator('a[href]').evaluateAll(links => links.map(a => a.getAttribute('href')))
      expect(hrefs.length).toBeGreaterThan(0)
      expect(hrefs.every(href => href === ADVISORY || href === '#main')).toBe(true)
    } else {
      await expect(urls.locator('a')).toHaveCount(0)
      await expect(page.getByText('Advisory provided by Google')).toHaveCount(0)
    }
    expect(external).toEqual([])
  })
}
