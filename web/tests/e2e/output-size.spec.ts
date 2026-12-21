import {expect, test} from '@playwright/test'

for (const width of [1120, 390]) {
  test('resize output, switch panels, reload and reset at ' + width, async ({page}) => {
    await page.setViewportSize({width, height: 850})
    await page.goto('./')
    await page.getByRole('button', {name: 'Console'}).click()
    const handle = page.getByRole('separator', {name: 'Resize console and results'})
    const content = page.locator('.tray .content')
    await expect(content).toHaveCSS('height', '167px')
    await handle.scrollIntoViewIfNeeded()
    const box = (await handle.boundingBox())!
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x, y - 120, {steps: 6})
    await page.mouse.up()
    await expect(content).toHaveCSS('height', '287px')
    await expect(handle).toHaveAttribute('aria-valuenow', '287')
    expect(Math.abs((await handle.boundingBox())!.y - box.y + 120)).toBeLessThan(3)
    await page.getByRole('button', {name: 'Results'}).click()
    await expect(content).toHaveCSS('height', '287px')
    await page.reload()
    await expect(content).toHaveCSS('height', '287px')
    await handle.dblclick()
    await expect(content).toHaveCSS('height', '167px')
  })
}

test('the keyboard resizes expanded output within limits and resets it', async ({page}) => {
  await page.setViewportSize({width: 1080, height: 800})
  await page.goto('./')
  await page.getByRole('button', {name: 'Expand editor'}).click()
  const handle = page.getByRole('separator', {name: 'Resize console and results'})
  await handle.press('ArrowUp')
  await expect(handle).toHaveAttribute('aria-valuenow', '183')
  await handle.press('Shift+ArrowDown')
  await expect(handle).toHaveAttribute('aria-valuenow', '119')
  await handle.press('Home')
  await expect(handle).toHaveAttribute('aria-valuenow', '96')
  await handle.press('End')
  await expect(handle).toHaveAttribute('aria-valuenow', '520')
  await page.setViewportSize({width: 1080, height: 600})
  await expect(handle).toHaveAttribute('aria-valuenow', '390')
  await handle.press('Enter')
  await expect(handle).toHaveAttribute('aria-valuenow', '167')
  await expect(page.getByRole('status')).toHaveText('Ready')
})
