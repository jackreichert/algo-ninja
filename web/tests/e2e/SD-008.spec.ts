import {readFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {expect, test, type Locator, type Page} from '@playwright/test'

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..')
const ranks: Record<string, number> = {Gap: 0, 'Needs detail': 1, Discuss: 2, Met: 3}

type Graph = {
  nodes: {id: string, label?: string}[]
  edges: unknown[]
}

test.use({hasTouch: true})
test.describe.configure({timeout: 120000})

function loadGraph(path: string): Graph {
  return JSON.parse(readFileSync(join(root, path), 'utf8')) as Graph
}

function asDraft(graph: Graph) {
  const positions: Record<string, [number, number]> = {}
  graph.nodes.forEach((node, index) => {
    positions[node.id] = [40 + (index % 4) * 200, 40 + Math.floor(index / 4) * 130]
  })
  return {
    schemaVersion: 1,
    exerciseId: 'notifications',
    exerciseVersion: 1,
    revision: 1,
    nodes: graph.nodes,
    edges: graph.edges,
    view: {
      positions,
      viewport: {x: 0, y: 0, zoom: 0.8},
      groups: [],
      notes: [],
    },
    assumptions: [],
    decision: '',
  }
}

async function clearStudio(page: Page) {
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase('algo-dojo-studio')
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error ?? new Error('Could not clear studio storage.'))
    request.onblocked = () => reject(new Error('Studio storage is still open.'))
  }))
}

async function openDesign(page: Page) {
  await page.goto('./#/system-design/16-notifications')
  await page.reload()
  await clearStudio(page)
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')
}

async function bytes(page: Page) {
  const raw = await page.locator('.studio-bytes').textContent()
  if (!raw) throw new Error('missing design document')
  return raw
}

async function importGraph(page: Page, graph: Graph) {
  await openDesign(page)
  page.once('dialog', dialog => void dialog.accept())
  await page.getByLabel('Restore backup').setInputFiles({
    name: 'notifications-draft.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(asDraft(graph))),
  })
  await expect(page.locator('.react-flow__node')).toHaveCount(graph.nodes.length)
}

async function checkStructure(page: Page) {
  const review = page.getByRole('region', {name: 'Review'})
  await review.getByRole('button', {name: 'Check structure', exact: true}).click()
  await expect(review).toHaveAttribute('data-review', 'current')
  return review
}

async function activeNode(page: Page) {
  return page.evaluate(() => document.activeElement?.closest('.react-flow__node')?.getAttribute('data-id') ?? '')
}

async function selectFindings(page: Page, review: Locator, mode: 'keyboard' | 'touch', forbidden?: string) {
  const buttons = review.locator('[data-finding]')
  const count = await buttons.count()
  expect(count).toBeGreaterThan(0)
  for (let index = 0; index < count; index += 1) {
    const button = buttons.nth(index)
    if (mode === 'keyboard') {
      await button.focus()
      await page.keyboard.press('Enter')
    } else {
      await button.tap()
    }
    const path = (await button.getAttribute('data-path') ?? '').split(' ').filter(Boolean)
    const present = await page.evaluate(ids => {
      return ids.filter(id => document.querySelector(`.react-flow__node[data-id="${CSS.escape(id)}"]`))
    }, path)
    if (forbidden) {
      expect(path).not.toContain(forbidden)
      await expect(page.locator(`[data-evidence-node="${forbidden}"]`)).toHaveCount(0)
    }
    if (present.length === 0) {
      await expect(button).toBeFocused()
      continue
    }
    const expected = present[present.length - 1]
    expect(expected).not.toBe(forbidden)
    await expect.poll(() => activeNode(page)).toBe(expected)
    await expect(page.locator(`[data-evidence-node="${expected}"]`)).toBeVisible()
    await expect(page.locator(`.react-flow__node[data-id="${expected}"]`)).toContainText('Evidence')
    const edges = (await button.getAttribute('data-evidence-edges') ?? '').split(' ').filter(Boolean)
    for (const edgeId of edges) {
      await expect(page.locator(`.react-flow__edge[data-id="${edgeId}"]`).first()).toContainText('Evidence')
      await expect(page.locator(`[data-evidence-edge="${edgeId}"]`)).toBeVisible()
    }
  }
}

async function expectOrdered(review: Locator) {
  const statuses = await review.locator('[data-finding-status]').evaluateAll(nodes => {
    return nodes.map(node => node.getAttribute('data-finding-status') ?? '')
  })
  expect(statuses.length).toBeGreaterThan(0)
  for (let index = 1; index < statuses.length; index += 1) {
    expect(ranks[statuses[index - 1]]).toBeLessThanOrEqual(ranks[statuses[index]])
  }
  const text = await review.innerText()
  expect(text).not.toMatch(/\d+\s*\/\s*\d+/)
  expect(text.toLowerCase()).not.toContain('score')
  expect(text).not.toContain('%')
  await expect(review.locator('.studio-review-summary')).toHaveText(/\d+ gaps?, \d+ needs detail, \d+ to discuss, \d+ met\./)
  await expect(review.locator('[data-count="Gap"]')).toBeVisible()
  await expect(review.locator('[data-count="Needs detail"]')).toBeVisible()
  await expect(review.locator('[data-count="Discuss"]')).toBeVisible()
  await expect(review.locator('[data-count="Met"]')).toBeVisible()
}

test('valid designs report counts without a score and selection follows the path', async ({page}) => {
  const reference = loadGraph('system-designs/16-notifications/reference-design.json')
  const scheduled = loadGraph('system-designs/16-notifications/fixtures/shared-scheduler.json')
  for (const graph of [reference, scheduled]) {
    await importGraph(page, graph)
    const review = await checkStructure(page)
    await expectOrdered(review)
    await expect(review.locator('[data-count="Gap"]')).toHaveText('Gap 0')
    await expect(review.locator('.studio-hints')).toHaveCount(0)
    await expect(review.locator('[data-count="Needs detail"]')).toHaveText('Needs detail 0')
    await expect(review.getByText('Follow-up:').first()).toBeVisible()
    await expect(page.getByRole('region', {name: 'Capacity'})).toContainText('Capacity is pending until the scenario inputs are supplied.')
    await expect(page.getByRole('group', {name: 'Baseline'})).toHaveCount(0)
    await selectFindings(page, review, 'keyboard')
    await selectFindings(page, review, 'touch')
  }
})

test('a disconnected decoy is not the selected evidence', async ({page}) => {
  const graph = loadGraph('system-designs/16-notifications/fixtures/disconnected-decoy.json')
  await importGraph(page, graph)
  const review = await checkStructure(page)
  await expectOrdered(review)
  await selectFindings(page, review, 'keyboard', 'decoy')
  await selectFindings(page, review, 'touch', 'decoy')
  expect(await bytes(page)).toContain('"id":"decoy"')
})

test('a bypass finding highlights its path and a missing target focuses the last known step', async ({page}) => {
  const graph = loadGraph('system-designs/16-notifications/fixtures/consent-bypass.json')
  await importGraph(page, graph)
  const review = await checkStructure(page)
  await expectOrdered(review)
  await expect(review.locator('[data-finding-status]').first()).toHaveAttribute('data-finding-status', 'Gap')
  await selectFindings(page, review, 'keyboard')
  await selectFindings(page, review, 'touch')

  const gap = review.locator('[data-finding-status="Gap"]').first()
  await gap.focus()
  await page.keyboard.press('Enter')
  const edges = (await gap.getAttribute('data-evidence-edges') ?? '').split(' ').filter(Boolean)
  expect(edges).toContain('skip-provider')
  await expect(page.locator('.react-flow__edge[data-id="skip-provider"]')).toContainText('Evidence')
  const path = (await gap.getAttribute('data-path') ?? '').split(' ').filter(Boolean)
  const target = path[path.length - 1]
  expect(target).not.toBe('')
  const document = JSON.parse(await bytes(page)) as {nodes: {id: string, label: string}[]}
  const node = document.nodes.find(item => item.id === target)
  if (!node) throw new Error('missing path target')
  await expect.poll(() => activeNode(page)).toBe(target)
  await page.getByRole('region', {name: 'Editing'}).getByRole('button', {name: `Delete ${node.label} (${target})`, exact: true}).click()
  await expect(page.locator(`.react-flow__node[data-id="${target}"]`)).toHaveCount(0)
  await expect(review).toHaveAttribute('data-review', 'stale')
  await gap.focus()
  await page.keyboard.press('Enter')
  const remaining = path.filter(id => id !== target)
  await expect.poll(() => activeNode(page)).toBe(remaining[remaining.length - 1])
  await expect(page.locator(`.react-flow__node[data-id="${target}"]`)).toHaveCount(0)
})

test('capacity stays pending, then shows the 1800 second shortfall beside the alternative', async ({page}) => {
  await page.addInitScript(() => {
    const reject = () => Promise.reject(new DOMException('denied', 'NotAllowedError'))
    try {
      Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {writeText: reject}})
    } catch {
      const clipboard = navigator.clipboard
      if (clipboard) clipboard.writeText = reject
    }
  })
  const graph = loadGraph('system-designs/16-notifications/reference-design.json')
  await importGraph(page, graph)
  const review = await checkStructure(page)
  const capacity = page.getByRole('region', {name: 'Capacity'})
  await expect(capacity).toContainText('Capacity is pending until the scenario inputs are supplied.')
  await expect(capacity.getByRole('group', {name: 'Baseline'})).toHaveCount(0)
  const practice = page.getByRole('region', {name: 'Practice'})
  await practice.getByLabel('Assumptions', {exact: true}).fill('Assumption one.')
  await practice.getByRole('button', {name: 'Save assumptions', exact: true}).click()
  await expect(capacity).toHaveAttribute('data-scenario', 'ready')

  await capacity.getByLabel('Recipients', {exact: true}).fill('3000000')
  await capacity.getByLabel('Window seconds', {exact: true}).fill('1800')
  await capacity.getByLabel('Provider requests per second', {exact: true}).fill('2000')
  await capacity.getByLabel('Reserved requests per second', {exact: true}).fill('500')
  await capacity.getByLabel('Requests per recipient', {exact: true}).fill('1')
  await capacity.getByLabel('Alternative window seconds', {exact: true}).fill('2000')
  await capacity.getByRole('button', {name: 'Supply scenario inputs', exact: true}).click()
  const baseline = capacity.getByRole('group', {name: 'Baseline'})
  const alternative = capacity.getByRole('group', {name: 'Alternative'})
  await expect(baseline).toContainText('Shortfall 300000')
  await expect(baseline).toContainText('1800 seconds')
  await expect(alternative).toContainText('Shortfall 0')
  await expect(alternative).toContainText('2000 seconds')
  await expect(review).toHaveAttribute('data-review', 'current')

  const editing = page.getByRole('region', {name: 'Editing'})
  await editing.getByRole('button', {name: 'Edit Urgent lane (urgent-queue)', exact: true}).click()
  const properties = page.getByRole('region', {name: 'Properties'})
  const beforeMove = await bytes(page)
  await properties.getByLabel('Position X').fill('48')
  await properties.getByLabel('Position Y').fill('64')
  await properties.getByRole('button', {name: 'Move component', exact: true}).click()
  await expect.poll(() => bytes(page)).not.toBe(beforeMove)
  await expect(review).toHaveAttribute('data-review', 'current')
  await expect(review.locator('.studio-review-summary')).not.toHaveText('This check is out of date.')

  await properties.getByLabel('Budget per second').fill('100')
  await properties.getByRole('button', {name: 'Apply settings', exact: true}).click()
  await expect(review).toHaveAttribute('data-review', 'stale')
  await expect(review.locator('.studio-review-summary')).toHaveText('This check is out of date.')
  const beforeRetry = await bytes(page)
  await review.getByRole('button', {name: 'Check again', exact: true}).click()
  await expect(review).toHaveAttribute('data-review', 'current')
  expect(await bytes(page)).toBe(beforeRetry)

  await page.getByRole('button', {name: 'Copy Mermaid', exact: true}).click()
  const area = page.getByRole('textbox', {name: 'Mermaid diagram text'})
  await expect(area).toBeVisible()
  await expect(area).toHaveValue(/flowchart LR/)
  expect(await bytes(page)).toBe(beforeRetry)
})

test('a thrown check leaves the graph intact and shows no grade', async ({page}) => {
  const graph = loadGraph('system-designs/16-notifications/reference-design.json')
  await importGraph(page, graph)
  const review = await checkStructure(page)
  await expect(review.locator('[data-finding-status]').first()).toBeVisible()
  const before = await bytes(page)
  await page.evaluate(() => {
    const host = window as Window & {__algoDojoEvaluate?: () => never}
    host.__algoDojoEvaluate = () => {
      throw new Error('simulated failure')
    }
  })
  await review.getByRole('button', {name: 'Check again', exact: true}).click()
  await expect(review).toHaveAttribute('data-review', 'failed')
  await expect(review.getByRole('alert')).toHaveText('The check did not finish. Nothing was graded.')
  await expect(review.locator('[data-finding-status]')).toHaveCount(0)
  await expect(review.locator('.studio-counts')).toHaveCount(0)
  await expect(review.locator('.studio-review-summary')).toHaveText('')
  expect(await bytes(page)).toBe(before)
  await expect(page.locator('.react-flow__node')).toHaveCount(graph.nodes.length)
})
