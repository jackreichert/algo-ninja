import {expect, test} from '@playwright/test'

for (const width of [1200, 390]) {
  test('Find interactive designs and inspect provider equivalents at ' + width, async ({page}) => {
    await page.setViewportSize({width, height: 850})
    await page.goto('./#/system-design')
    const search = page.getByRole('searchbox', {name: 'Search design questions'})
    await search.fill('15-rate-limiter')
    await expect(page.locator('.design-list a')).toHaveCount(1)
    await search.clear()
    await page.locator('.design-lab[href$="16-notifications"]').click()
    const button = (name: string) => page.getByRole('button', {name, exact: true})
    await button('Build design').click()
    await expect(page.locator('.start-sketch')).toBeVisible()
    const before = await page.locator('.studio-bytes').textContent()
    if (width < 720) await button('Components').click()
    await button('About Queue').click()
    await button('AWS').click()
    await expect(page.getByRole('link', {name: 'Amazon SQS'})).toBeVisible()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
    await expect(button('About Queue')).toBeFocused()
    expect(await page.locator('.studio-bytes').textContent()).toBe(before)
    await button('Add Queue').click()
    if (width < 720) await page.keyboard.press('Escape')
    await expect(page.locator('.studio-node')).toContainText('Queue')
    if (width > 720) {
      const bar = page.locator('.studio-bar')
      const beforeJump = await bar.boundingBox()
      await button('Editing').click()
      await expect(page.locator('#studio-editing')).toBeInViewport()
      await button('Brief').click()
      await expect(page.locator('#studio-brief')).toBeInViewport()
      expect(await bar.boundingBox()).toEqual(beforeJump)
    }
    await button('Review').click()
    await expect(page.locator('.studio-review')).toBeFocused()
  })
}
