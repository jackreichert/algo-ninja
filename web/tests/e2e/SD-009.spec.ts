import {readFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {expect, test, type Page} from '@playwright/test'
import {writeDecision} from '../../src/studio/decision/text'

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..')

test.describe.configure({timeout: 120000})

function referenceCount(): number {
  const file = JSON.parse(readFileSync(join(root, 'system-designs/16-notifications/reference-design.json'), 'utf8')) as {nodes: unknown[]}
  return file.nodes.length
}

function notedDraft() {
  return {
    schemaVersion: 1,
    exerciseId: 'notifications',
    exerciseVersion: 1,
    revision: 1,
    nodes: [{id: 'n1', type: 'api', label: 'Intake', config: {role: 'ingress'}}],
    edges: [],
    view: {
      positions: {n1: [40, 40]},
      viewport: {x: 0, y: 0, zoom: 1},
      groups: [],
      notes: [],
    },
    assumptions: ['Keep a reserved lane.'],
    decision: writeDecision({
      retry: 'Only work with no acceptance record.',
      stop: 'The on-call owner.',
      evidence: 'A missing password reset report.',
    }),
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

async function answerClosed(page: Page) {
  await expect(page.locator('[data-clarifying="open"]')).toHaveCount(0)
  await expect(page.locator('[data-worked-review="open"]')).toHaveCount(0)
  await expect(page.locator('[data-reference="open"]')).toHaveCount(0)
  await expect(page.getByRole('heading', {name: 'Clarifying answers', exact: true})).toHaveCount(0)
  await expect(page.getByRole('heading', {name: 'Decision review', exact: true})).toHaveCount(0)
  await expect(page.getByRole('heading', {name: 'Basic answer', exact: true})).toHaveCount(0)
}

test('a new attempt starts blank and restore leaves the answer closed', async ({page}) => {
  const answers: string[] = []
  page.on('request', request => {
    if (request.url().includes('/system-designs/answers/')) answers.push(request.url())
  })
  await page.addInitScript(() => localStorage.setItem('algo-dojo:v1', '{"sentinel":1}'))
  await openDesign(page)
  const practice = page.getByRole('region', {name: 'Practice'})
  await expect(page.getByRole('timer', {name: 'Practice clock'})).toHaveText('Untimed')
  await expect(page.getByRole('timer', {name: 'Practice clock'})).toHaveAttribute('data-clock', 'untimed')
  await expect(page.getByRole('timer', {name: 'Drill timer', includeHidden: true})).toHaveAttribute('data-active', 'false')
  await expect(page.getByRole('region', {name: 'Decision dimensions', exact: true})).toBeVisible()
  await expect(page.getByRole('region', {name: 'Review'})).not.toContainText('Leadership')
  await expect(page.getByRole('region', {name: 'Capacity'})).toHaveAttribute('data-scenario', 'pending')
  await expect(page.getByLabel('Recipients', {exact: true})).toBeDisabled()
  await answerClosed(page)
  expect(answers).toEqual([])

  await page.getByRole('link', {name: 'clarifying answers', exact: true}).click()
  await page.getByRole('link', {name: 'worked review', exact: true}).click()
  await answerClosed(page)
  expect(answers).toEqual([])

  page.once('dialog', dialog => void dialog.accept())
  await page.getByLabel('Restore backup').setInputFiles({
    name: 'notifications-draft.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(notedDraft())),
  })
  await expect(page.locator('.react-flow__node')).toHaveCount(1)
  await expect(practice.getByRole('textbox', {name: 'Assumptions', exact: true})).toHaveValue('Keep a reserved lane.')
  await expect(practice.getByRole('list', {name: 'Saved assumptions'})).toContainText('Keep a reserved lane.')
  await expect(practice.getByRole('textbox', {name: 'Which sends to retry?', exact: true})).toHaveValue('Only work with no acceptance record.')
  await expect(practice.getByRole('textbox', {name: 'Who can stop the change?', exact: true})).toHaveValue('The on-call owner.')
  await expect(practice.getByRole('textbox', {name: 'What customer evidence matters?', exact: true})).toHaveValue('A missing password reset report.')
  await expect(page.getByRole('region', {name: 'Capacity'})).toHaveAttribute('data-scenario', 'ready')
  await answerClosed(page)
  expect(answers).toEqual([])
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')

  page.once('dialog', dialog => void dialog.accept())
  await practice.getByRole('button', {name: 'New attempt', exact: true}).click()
  await expect(page.locator('.react-flow__node')).toHaveCount(0)
  await expect(page.locator('.studio-bytes')).toContainText('"nodes":[]')
  await expect(practice.getByRole('textbox', {name: 'Assumptions', exact: true})).toHaveValue('')
  await expect(page.getByRole('timer', {name: 'Practice clock'})).toHaveAttribute('data-clock', 'untimed')
  await expect(page.getByRole('region', {name: 'Capacity'})).toHaveAttribute('data-scenario', 'pending')
  await answerClosed(page)
  expect(answers).toEqual([])
})

test('pause and restore keep the notes, and the reference leaves the graph unchanged', async ({page}) => {
  const answers: string[] = []
  page.on('request', request => {
    if (request.url().includes('/system-designs/answers/')) answers.push(request.url())
  })
  await page.addInitScript(() => localStorage.setItem('algo-dojo:v1', '{"sentinel":1}'))
  await openDesign(page)
  const practice = page.getByRole('region', {name: 'Practice'})
  await page.getByRole('button', {name: 'Add API', exact: true}).click()
  await practice.getByRole('textbox', {name: 'Assumptions', exact: true}).fill('Keep a reserved lane.')
  await practice.getByRole('button', {name: 'Save assumptions', exact: true}).click()
  await practice.getByRole('textbox', {name: 'Which sends to retry?', exact: true}).fill('Only work with no acceptance record.')
  await practice.getByRole('textbox', {name: 'Who can stop the change?', exact: true}).fill('The on-call owner.')
  await practice.getByRole('textbox', {name: 'What customer evidence matters?', exact: true}).fill('A missing password reset report.')
  await practice.getByRole('button', {name: 'Save decision', exact: true}).click()
  await expect(page.locator('[data-save="saved"]')).toHaveText('Saved locally')
  const beforeClock = await bytes(page)
  await practice.getByRole('button', {name: 'Use a clock', exact: true}).click()
  await expect(page.getByRole('timer', {name: 'Practice clock'})).toHaveAttribute('data-clock', 'running')
  await practice.getByRole('button', {name: 'Pause clock', exact: true}).click()
  await expect(page.getByRole('timer', {name: 'Practice clock'})).toHaveAttribute('data-clock', 'paused')
  expect(await bytes(page)).toBe(beforeClock)
  await expect(page.getByRole('timer', {name: 'Drill timer', includeHidden: true})).toHaveAttribute('data-active', 'false')
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')

  await page.reload()
  await page.getByRole('button', {name: 'Build design', exact: true}).click()
  await expect(page.locator('.react-flow__node')).toHaveCount(1)
  await expect(practice.getByRole('textbox', {name: 'Assumptions', exact: true})).toHaveValue('Keep a reserved lane.')
  await expect(practice.getByRole('textbox', {name: 'Which sends to retry?', exact: true})).toHaveValue('Only work with no acceptance record.')
  await expect(practice.getByRole('textbox', {name: 'Who can stop the change?', exact: true})).toHaveValue('The on-call owner.')
  await expect(practice.getByRole('textbox', {name: 'What customer evidence matters?', exact: true})).toHaveValue('A missing password reset report.')
  await expect(page.getByRole('timer', {name: 'Practice clock'})).toHaveAttribute('data-clock', 'paused')
  await answerClosed(page)
  expect(answers).toEqual([])
  expect(await page.evaluate(() => localStorage.getItem('algo-dojo:v1'))).toBe('{"sentinel":1}')

  const beforeReference = await bytes(page)
  await practice.getByRole('button', {name: 'Open reference diagram', exact: true}).click()
  const reference = page.getByRole('region', {name: 'Reference diagram'})
  await expect(reference).toBeVisible()
  await expect(reference).toHaveAttribute('data-nodes', String(referenceCount()))
  await expect(page.getByRole('textbox', {name: 'Reference diagram text'})).toHaveAttribute('readonly', '')
  await expect(page.getByRole('textbox', {name: 'Reference diagram text'})).toHaveValue(/^flowchart LR/)
  expect(await bytes(page)).toBe(beforeReference)
  await expect(page.locator('.react-flow__node')).toHaveCount(1)

  await practice.getByRole('button', {name: 'Show clarifying answers', exact: true}).click()
  await expect(page.locator('[data-clarifying="open"]')).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Clarifying answers', exact: true})).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Basic answer', exact: true})).toHaveCount(0)
  await expect(page.getByRole('heading', {name: 'Decision review', exact: true})).toHaveCount(0)
  expect(await bytes(page)).toBe(beforeReference)
  expect(answers.length).toBeGreaterThan(0)
  const fetched = answers.length

  await practice.getByRole('button', {name: 'Open worked review', exact: true}).click()
  await expect(page.locator('[data-worked-review="open"]')).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Decision review', exact: true})).toBeVisible()
  await expect(page.getByRole('heading', {name: 'Basic answer', exact: true})).toHaveCount(0)
  await expect(page.getByRole('heading', {name: 'Advanced answer', exact: true})).toHaveCount(0)
  expect(await bytes(page)).toBe(beforeReference)
  expect(answers.length).toBe(fetched)
})
