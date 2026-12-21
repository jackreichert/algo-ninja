import {test, expect} from '@playwright/test'
import {readdirSync, existsSync, readFileSync} from 'node:fs'
import {join, resolve} from 'node:path'

const root = resolve('..', 'system-designs')
for (const slug of readdirSync(root).filter(name => existsSync(join(root, name, 'stress.json')))) {
  test('design, review, stress and reveal · ' + slug, async ({page}) => {
    const dir = join(root, slug)
    const read = (name: string) => JSON.parse(readFileSync(join(dir, name + '.json'), 'utf8'))
    const exercise = read('exercise')
    const reference = read('reference-design')
    const stress = read('stress')
    const requested: string[] = []
    page.on('request', request => requested.push(request.url()))
    await page.goto('./#/system-design/' + slug)
    const button = (name: string) => page.getByRole('button', {name, exact: true})
    await button('Build design').click()
    await expect(page.locator('main.studio')).toHaveAttribute('data-exercise', exercise.id)
    await button('Add API').click()
    await expect(page.locator('.studio-node')).toHaveCount(1)
    const bytes = page.locator('.studio-bytes')
    const before = await bytes.textContent()
    await button('Check structure').click()
    await expect(page.locator('.studio-review')).toHaveAttribute('data-review','current')
    await expect(page.locator('[data-finding]')).toHaveCount(read('rubric').rules.length)
    await button('Stress test').click()
    const panel = page.locator('.studio-stress')
    await expect(panel).toBeFocused()
    await expect(panel).toContainText(stress.resource)
    await panel.getByRole('checkbox').check()
    await expect(panel).toContainText((stress.units - 1) + ' active')
    await panel.getByRole('slider').press('End')
    await expect(panel).toContainText('Demand fits')
    await panel.locator('summary').click()
    await expect(panel).toContainText(stress.question)
    expect(requested.some(url => /reference-design-|system-designs\/answers\//.test(url))).toBe(false)
    await button('Open reference diagram').click()
    await expect(page.locator('[data-reference]')).toHaveAttribute('data-nodes', String(reference.nodes.length))
    await expect(page.getByRole('img', {name: 'Reference design'}).locator('rect')).toHaveCount(reference.nodes.length)
    await expect(page.getByRole('img', {name: 'Reference design'}).locator('path[marker-end]')).toHaveCount(reference.edges.length)
    expect(await bytes.textContent()).toBe(before)
  })
}
