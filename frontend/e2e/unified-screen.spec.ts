import { expect, test } from '@playwright/test'

for (const query of ['', '?mode=preview', '?mode=connected']) {
  test(`같은 화면과 API 오류 처리 사용: ${query || '기본 주소'}`, async ({ page }) => {
    await page.route('**/api/v1/health/ready', route => route.fulfill({ json: {
      status: 'ready', mode: 'rules', url_reputation: 'off', llm_review: 'off', family: 'off', push: 'off',
    } }))
    let submissions = 0
    await page.route('**/api/v1/analyses', route => {
      submissions++
      return route.fulfill({ status: 503, json: { error: { code: 'ANALYSIS_UNAVAILABLE', message: 'unavailable', retryable: true } } })
    })
    await page.goto(`/${query}`)
    await expect(page.getByRole('button', { name: /가족 보호/ })).toBeVisible()
    await expect(page.locator('.application-mode, .preview-scenario, .family-dev-panel')).toHaveCount(0)
    await page.getByRole('button', { name: '문자 확인하기', exact: true }).click()
    await page.getByRole('textbox', { name: '문자 내용' }).fill('서버 오류 시 합성 결과로 바꾸지 않는지 확인합니다.')
    await page.getByRole('button', { name: '분석하기', exact: true }).click()
    await expect(page.getByRole('alert')).toBeVisible()
    expect(submissions).toBe(1)
    await expect(page.locator('.result-card')).toHaveCount(0)
  })
}
