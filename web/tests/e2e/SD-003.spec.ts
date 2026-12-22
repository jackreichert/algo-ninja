import {expect, test, type Page} from '@playwright/test'

test.use({hasTouch: true})

type DraftNode = {id: string, type: string, label: string, config: Record<string, unknown>}
type DraftEdge = {from: string, to: string, operation: string, traffic?: string}
type DraftFile = {nodes: DraftNode[], edges: DraftEdge[], view: {viewport: {x: number, y: number, zoom: number}, groups: {nodeIds: string[]}[]}}

const steps = [
  ['API', 'api'],
  ['Queue', 'queue'],
  ['Worker', 'worker'],
  ['External provider', 'external-provider'],
] as const

function topology(raw: string) {
  const doc = JSON.parse(raw) as DraftFile
  const nodes = [...doc.nodes].sort((left, right) => {
    const type = left.type.localeCompare(right.type)
    if (type !== 0) return type
    const label = left.label.localeCompare(right.label)
    if (label !== 0) return label
    const config = JSON.stringify(left.config).localeCompare(JSON.stringify(right.config))
    if (config !== 0) return config
    return left.id.localeCompare(right.id)
  })
  const alias = new Map(nodes.map((node, index) => [node.id, `a${index + 1}`]))
  const edges = doc.edges.map(edge => ({
    from: alias.get(edge.from),
    to: alias.get(edge.to),
    operation: edge.operation,
    traffic: edge.traffic ?? null,
  }))
  edges.sort((left, right) => JSON.stringify(left).localeCompare(JSON.stringify(right)))
  return {
    nodes: nodes.map(node => ({type: node.type, label: node.label, config: node.config})),
    edges,
  }
}

async function bytes(page: Page) {
  const raw = await page.locator('.studio-bytes').textContent()
  if (!raw) throw new Error('missing design document')
  return raw
}

async function openDesign(page: Page) {
  const close = page.getByRole('button', {name: 'Close design', exact: true})
  if (await close.isVisible()) await page.reload()
  else await page.goto('./#/system-design/16-notifications')
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase('algo-dojo-studio')
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error ?? new Error('Could not clear studio storage.'))
    request.onblocked = () => reject(new Error('Studio storage is still open.'))
  }))
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')
  await expect(page.locator('main.studio')).toHaveAttribute('data-exercise', 'notifications')
}

async function addComponent(page: Page, label: string, mode: 'keyboard' | 'pointer' | 'touch', at: {x: number, y: number}) {
  if (mode === 'keyboard') {
    const button = page.getByRole('button', {name: `Add ${label}`, exact: true})
    await button.focus()
    await page.keyboard.press('Enter')
    return
  }
  const place = page.getByRole('button', {name: `Place ${label}`, exact: true})
  if (mode === 'pointer') await place.click()
  else await place.tap()
  const pane = page.locator('.react-flow__pane')
  if (mode === 'pointer') await pane.click({position: at})
  else await pane.tap({position: at})
}

async function connectParts(
  page: Page,
  from: string,
  operation: string,
  to: string,
  traffic: string,
  mode: 'keyboard' | 'pointer' | 'touch',
) {
  const editing = page.getByRole('region', {name: 'Editing'})
  await editing.getByLabel('Source').selectOption({label: from})
  await editing.getByLabel('Target').selectOption({label: to})
  await editing.getByLabel('Operation').selectOption(operation)
  await editing.getByLabel('Traffic').selectOption(traffic)
  const button = editing.getByRole('button', {name: 'Connect', exact: true})
  if (mode === 'keyboard') {
    await button.focus()
    await page.keyboard.press('Enter')
  } else if (mode === 'pointer') await button.click()
  else await button.tap()
}

async function applySettings(page: Page, mode: 'keyboard' | 'pointer' | 'touch') {
  const editing = page.getByRole('region', {name: 'Editing'})
  const properties = page.getByRole('region', {name: 'Properties'})
  await editing.getByRole('button', {name: 'Edit Queue (n2)', exact: true}).click()
  await properties.getByRole('radio', {name: 'urgent', exact: true}).check()
  await properties.getByRole('button', {name: 'Apply settings', exact: true}).click()
  await editing.getByRole('button', {name: 'Edit Worker (n3)', exact: true}).click()
  await properties.getByLabel('Attempt limit').fill('3')
  const apply = properties.getByRole('button', {name: 'Apply settings', exact: true})
  if (mode === 'keyboard') {
    await apply.focus()
    await page.keyboard.press('Enter')
  } else if (mode === 'pointer') await apply.click()
  else await apply.tap()
}

async function draw(page: Page, mode: 'keyboard' | 'pointer' | 'touch') {
  const spots = [
    {x: 30, y: 36},
    {x: 250, y: 36},
    {x: 30, y: 220},
    {x: 250, y: 220},
  ]
  for (let index = 0; index < steps.length; index += 1) {
    await addComponent(page, steps[index][0], mode, spots[index])
    await expect(page.locator('.react-flow__node')).toHaveCount(index + 1)
  }
  await connectParts(page, 'API (n1)', 'enqueue', 'Queue (n2)', 'urgent', mode)
  await connectParts(page, 'Queue (n2)', 'dequeue', 'Worker (n3)', '', mode)
  await connectParts(page, 'Worker (n3)', 'send', 'External provider (n4)', '', mode)
  await expect(page.locator('.react-flow__edge')).toHaveCount(3)
  await applySettings(page, mode)
}

test('build design stays on the notifications question until it is opened', async ({page}) => {
  const seen: string[] = []
  page.on('request', request => seen.push(request.url()))
  await page.goto('./#/system-design/01-algoexpert')
  await expect(page.getByRole('heading', {level: 1})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toBeVisible()
  await expect(page.locator('main details')).toHaveCount(1)
  const preloads = await page.locator('link[rel="modulepreload"]').evaluateAll(nodes => nodes.map(node => node.getAttribute('href') ?? ''))
  expect(preloads.some(href => /studio-canvas|assets\/Canvas-/.test(href))).toBe(false)
  expect(seen.some(url => /studio-canvas|assets\/Canvas-/.test(url) || url.includes('/system-designs/answers/'))).toBe(false)

  await page.goto('./#/system-design/library')
  await expect(page.getByRole('heading', {level: 1, name: 'Component library'})).toBeVisible()
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toHaveCount(0)

  await page.goto('./#/system-design/16-notifications')
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toBeVisible()
  await expect(page.getByText('password resets')).toBeVisible()
  expect(seen.some(url => /studio-canvas|assets\/Canvas-/.test(url) || url.includes('/system-designs/answers/'))).toBe(false)
  const policy = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')
  expect(policy).toContain("script-src 'self'")
  expect(policy).toContain("style-src 'self'")
  expect(policy).toContain("style-src-attr 'unsafe-inline'")
  expect(policy).not.toContain('unsafe-eval')

  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('main details')).toHaveCount(0)
  await expect(page.locator('.studio-status')).toHaveText('Nothing on the canvas yet.')
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')
  await expect(page.locator('main.studio')).toHaveAttribute('data-exercise', 'notifications')
  await expect(page.getByRole('heading', {name: 'Brief'})).toBeVisible()
  await expect(page.getByText('password resets')).toBeVisible()
  await expect.poll(() => seen.some(url => url.includes('studio-canvas'))).toBe(true)
  expect(seen.some(url => url.includes('/system-designs/answers/'))).toBe(false)

  await page.getByRole('button', {name: 'Close design', exact: true}).click()
  await expect(page.getByRole('button', {name: 'Build design', exact: true})).toBeFocused()
  await expect(page.locator('main details')).toHaveCount(1)
  await expect(page.locator('main details')).toHaveJSProperty('open', false)
})

test('pointer, touch, and keyboard normalize to the same design', async ({page}) => {
  const drawn: ReturnType<typeof topology>[] = []
  for (const mode of ['keyboard', 'pointer', 'touch'] as const) {
    await openDesign(page)
    await draw(page, mode)
    const raw = await bytes(page)
    drawn.push(topology(raw))
    if (mode === 'keyboard') {
      const editing = page.getByRole('region', {name: 'Editing'})
      await editing.getByLabel('Note text').fill('hold for retry')
      await editing.getByRole('button', {name: 'Add note', exact: true}).focus()
      await page.keyboard.press('Enter')
      await expect.poll(() => bytes(page)).toContain('hold for retry')
      await page.getByRole('button', {name: 'Undo', exact: true}).click()
      await expect.poll(() => bytes(page)).toBe(raw)
      await editing.getByRole('button', {name: 'Edit Queue (n2)', exact: true}).click()
      await page.locator('.react-flow__node[data-id="n2"] .studio-node').focus()
      await page.keyboard.press('ArrowRight')
      await expect.poll(() => bytes(page)).not.toBe(raw)
      await page.keyboard.press('Control+z')
      await expect.poll(() => bytes(page)).toBe(raw)
    }
    if (mode === 'touch') {
      const editing = page.getByRole('region', {name: 'Editing'})
      await editing.getByRole('button', {name: 'Edit Queue (n2)', exact: true}).tap()
      const properties = page.getByRole('region', {name: 'Properties'})
      await properties.getByLabel('Position X').fill('48')
      await properties.getByLabel('Position Y').fill('64')
      await properties.getByRole('button', {name: 'Move component', exact: true}).tap()
      await expect.poll(() => bytes(page)).not.toBe(raw)
      await page.getByRole('button', {name: 'Undo', exact: true}).tap()
      await expect.poll(() => bytes(page)).toBe(raw)
    }
  }
  expect(drawn[1]).toEqual(drawn[0])
  expect(drawn[2]).toEqual(drawn[0])
  expect(drawn[0].edges.map(edge => edge.operation).sort()).toEqual(['dequeue', 'enqueue', 'send'])
  expect(drawn[0].nodes.find(node => node.type === 'queue')?.config).toEqual({lane: 'urgent'})
  expect(drawn[0].nodes.find(node => node.type === 'worker')?.config).toEqual({attemptLimit: 3})
})

test('one drag and one delete are single undo steps', async ({page}) => {
  await openDesign(page)
  await draw(page, 'pointer')
  const built = await bytes(page)
  const queue = page.locator('.react-flow__node[data-id="n2"]')
  const box = await queue.boundingBox()
  if (!box) throw new Error('missing queue')
  const startX = box.x + box.width / 2
  const startY = box.y + box.height / 2
  await page.mouse.move(startX, startY)
  await page.mouse.down()
  await page.mouse.move(startX + 90, startY + 36, {steps: 12})
  await page.mouse.up()
  await expect.poll(() => bytes(page)).not.toBe(built)
  const dragged = await bytes(page)
  await page.getByRole('button', {name: 'Undo', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(built)
  await page.getByRole('button', {name: 'Redo', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(dragged)

  const editing = page.getByRole('region', {name: 'Editing'})
  await editing.getByLabel('Group label').fill('retries')
  await editing.getByRole('checkbox', {name: 'Include Queue (n2)', exact: true}).check()
  await editing.getByRole('button', {name: 'Create group', exact: true}).click()
  await expect.poll(async () => JSON.parse(await bytes(page)).view.groups.length).toBe(1)
  const grouped = await bytes(page)
  const parsed = JSON.parse(grouped) as DraftFile
  expect(parsed.view.groups[0].nodeIds).toContain('n2')
  await editing.getByRole('button', {name: 'Delete Queue (n2)', exact: true}).click()
  await expect.poll(async () => (JSON.parse(await bytes(page)) as DraftFile).nodes.some(node => node.id === 'n2')).toBe(false)
  await page.getByRole('button', {name: 'Undo', exact: true}).click()
  await expect.poll(() => bytes(page)).toBe(grouped)

  const intact = await bytes(page)
  await editing.getByRole('button', {name: 'Edit Worker (n3)', exact: true}).click()
  const properties = page.getByRole('region', {name: 'Properties'})
  await properties.getByLabel('Attempt limit').fill('0')
  await properties.getByRole('button', {name: 'Apply settings', exact: true}).click()
  await expect(page.getByRole('alert')).toContainText('at least 1')
  expect(await bytes(page)).toBe(intact)

  const source = page.locator('.react-flow__node[data-id="n1"] .react-flow__handle-right')
  const target = page.locator('.react-flow__node[data-id="n2"] .react-flow__handle-left')
  async function dragConnection() {
    await source.hover()
    await page.mouse.down()
    await target.hover()
    await expect(target).toHaveClass(/connectingto/)
    await page.mouse.up()
  }
  await dragConnection()
  const dialog = page.getByRole('dialog', {name: 'Choose operation'})
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', {name: 'Cancel', exact: true}).click()
  await expect(dialog).toBeHidden()
  expect(await bytes(page)).toBe(intact)
  await dragConnection()
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', {name: 'enqueue', exact: true}).click()
  await expect.poll(async () => (JSON.parse(await bytes(page)) as DraftFile).edges.length).toBe(4)

  const beforeView = JSON.parse(await bytes(page)).view.viewport as DraftFile['view']['viewport']
  await page.getByRole('button', {name: 'Zoom in', exact: true}).click()
  await expect.poll(async () => (JSON.parse(await bytes(page)) as DraftFile).view.viewport.zoom).toBeGreaterThan(beforeView.zoom)
  const zoomed = JSON.parse(await bytes(page)).view.viewport as DraftFile['view']['viewport']
  await page.getByRole('button', {name: 'Pan left', exact: true}).click()
  await expect.poll(async () => (JSON.parse(await bytes(page)) as DraftFile).view.viewport.x).not.toBe(zoomed.x)
  const panned = JSON.stringify((JSON.parse(await bytes(page)) as DraftFile).view.viewport)
  await page.getByRole('button', {name: 'Fit', exact: true}).click()
  await expect.poll(async () => JSON.stringify((JSON.parse(await bytes(page)) as DraftFile).view.viewport)).not.toBe(panned)
  await page.getByRole('button', {name: 'Zoom out', exact: true}).click()
  await page.getByRole('button', {name: 'Pan right', exact: true}).click()
  await page.getByRole('button', {name: 'Pan up', exact: true}).click()
  await page.getByRole('button', {name: 'Pan down', exact: true}).click()
})

test('a narrow viewport keeps the brief and editing available', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844})
  await openDesign(page)
  await expect(page.getByRole('button', {name: 'Add API', exact: true})).toHaveCount(0)
  await expect(page.getByText('password resets')).toHaveCount(0)
  await page.getByRole('button', {name: 'Brief', exact: true}).click()
  await expect(page.getByRole('dialog', {name: 'Brief'})).toBeVisible()
  await expect(page.getByText('password resets')).toBeVisible()
  await page.getByRole('button', {name: 'Close brief', exact: true}).click()
  await expect(page.getByRole('button', {name: 'Brief', exact: true})).toBeFocused()

  await page.getByRole('button', {name: 'Components', exact: true}).click()
  await page.getByRole('button', {name: 'Add API', exact: true}).tap()
  await expect(page.locator('.react-flow__node')).toHaveCount(1)
  await page.getByRole('button', {name: 'Place Queue', exact: true}).tap()
  await expect(page.getByRole('dialog', {name: 'Components'})).toHaveCount(0)
  await expect(page.getByRole('button', {name: 'Components', exact: true})).toBeFocused()
  await page.locator('.react-flow__pane').tap({position: {x: 240, y: 280}})
  await expect(page.locator('.react-flow__node')).toHaveCount(2)

  await page.getByRole('button', {name: 'Editing', exact: true}).click()
  const dialog = page.getByRole('dialog', {name: 'Editing'})
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('password resets')).toBeVisible()
  await dialog.getByRole('button', {name: 'Add Worker', exact: true}).tap()
  await expect(page.locator('.react-flow__node')).toHaveCount(3)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', {name: 'Editing', exact: true})).toBeFocused()
})
