import { expect, test, type Page } from '@playwright/test'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

// Capture the diagram just as the actual image download starts, before the popup closes.
async function recordImagePresentation(page: Page) {
  const captures: { color: string | null; badges: string[] }[] = []
  await page.context().exposeBinding('recordImagePresentation', (_, value: typeof captures[number]) => {
    captures.push(value)
  })
  await page.context().addInitScript(() => {
    const click = HTMLAnchorElement.prototype.click
    HTMLAnchorElement.prototype.click = function() {
      const diagram = document.querySelector('[data-testid="export-diagram-area"]')
      if (this.download && diagram) {
        const { recordImagePresentation } = window as typeof window & {
          recordImagePresentation: (value: { color: string | null; badges: string[] }) => void
        }
        recordImagePresentation({
          color: diagram.querySelector('[data-xirang-identity="long"] [data-likec4-color]')?.getAttribute('data-likec4-color') ?? null,
          badges: Array.from(diagram.querySelectorAll('[data-xirang-edge-diff]'), badge => badge.textContent ?? '').sort(),
        })
      }
      click.call(this)
    }
  })
  return captures
}

async function visibleNodeIds(page: Page): Promise<string[]> {
  return page.locator('.react-flow__node:visible').evaluateAll(nodes =>
    nodes
      .map(node => node.getAttribute('data-xirang-identity') ?? node.getAttribute('data-id') ?? '')
      .filter(Boolean)
      .sort()
  )
}

async function exportPngAndCapturePopup(page: Page): Promise<{
  snapshot: Record<string, unknown> | null
  popupNodes: string[] | null
}> {
  await page.getByRole('button', { name: 'Export', exact: true }).click()
  const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null)
  await page.getByRole('menuitem', { name: 'Export as .png' }).click()
  const popup = await popupPromise
  const snapshot = await page.evaluate(() => {
    const raw = sessionStorage.getItem('xirang:export-snapshot')
    return raw ? JSON.parse(raw) : null
  })
  let popupNodes: string[] | null = null
  if (popup) {
    // The popup auto-downloads and closes itself; capture the rendered nodes before that.
    try {
      await expect.poll(async () => popup.locator('.react-flow__node:visible').count(), { timeout: 5000 })
        .toBeGreaterThan(0)
      popupNodes = await popup.locator('.react-flow__node:visible').evaluateAll(nodes =>
        nodes.map(node => node.getAttribute('data-xirang-identity') ?? node.getAttribute('data-id') ?? '').filter(Boolean).sort()
      )
    } catch {
      popupNodes = null
    }
    await popup.close().catch(() => undefined)
  }
  return { snapshot, popupNodes }
}


test('exports the current focus and expand-in-place state', async ({ page }) => {
  await page.goto('/view/full-model/')
  await expect(page.locator('.react-flow__pane')).toBeVisible({ timeout: 20_000 })

  // Focus into perspective.browser, then expand capability.drill in place.
  await page.goto('/view/full-model/?focus=perspective.browser')
  await expect(page).toHaveURL(/focus=perspective\.browser/)
  const perspective = page.locator('.react-flow__node[data-xirang-identity="perspective.browser"]')
  await expect(perspective).toBeVisible()

  const drill = page.locator('.react-flow__node[data-xirang-identity="capability.drill"]')
  await expect(drill).toBeVisible()
  await drill.click({ modifiers: ['ControlOrMeta'] })
  await expect(page.locator('.react-flow__node[data-xirang-identity="capability.leaf"]')).toBeVisible()
  await expect.poll(async () => visibleNodeIds(page), { timeout: 10_000 })
    .toEqual(['capability.assistant', 'capability.drill', 'capability.leaf', 'capability.peer', 'perspective.browser'])
  const onScreen = await visibleNodeIds(page)

  // The Header export carries the current state into the export tab via sessionStorage;
  // the actual export tab must render the on-screen node set (WYSIWYG).
  const { snapshot, popupNodes } = await exportPngAndCapturePopup(page)
  expect(snapshot).toMatchObject({
    view: 'full-model',
    model: 'semantic-model',
    mode: 'full',
    focus: 'perspective.browser',
  })
  expect(snapshot?.expanded).toContain('capability.drill')
  expect(popupNodes).toEqual(onScreen)
})

test('exports a change source with only the ghosts shown on the current canvas', async ({ page }) => {
  await page.goto('/view/full-model/?model=change:browser-change&mode=complete-with-diff&focus=capability.drill')
  await expect(page.locator('.react-flow__node[data-xirang-identity="capability.leaf"]')).toBeVisible({ timeout: 20_000 })
  const ghost = 'capability.peer'
  const complete = await visibleNodeIds(page)
  expect(complete).not.toContain(ghost)
  const completeExport = await exportPngAndCapturePopup(page)
  expect(completeExport.snapshot).toMatchObject({ view: 'full-model', model: 'change:browser-change', mode: 'full' })
  expect(completeExport.popupNodes).toEqual(complete)

  await page.getByLabel('Presentation Mode').selectOption('diff-only')
  await expect(page.locator(`.react-flow__node[data-xirang-identity="${ghost}"]`)).toHaveAttribute('data-xirang-operation', 'REMOVED')
  const comparison = await visibleNodeIds(page)
  expect(comparison).toContain(ghost)
  const comparisonExport = await exportPngAndCapturePopup(page)
  expect(comparisonExport.snapshot).toMatchObject({ view: 'full-model', model: 'change:browser-change', mode: 'diff' })
  expect(comparisonExport.popupNodes).toEqual(comparison)
})

test('exports candidate colors and relationship badges in PNG and JPG', async ({ page, request }) => {
  const captures = await recordImagePresentation(page)
  const kind = path.resolve('test/fixtures/contract-browser/.xirang/candidate/metamodel/capability.md')
  const original = await readFile(kind, 'utf8')
  const publishedHash = async () => (await request.get('/__xirang/changes')).headers()['x-xirang-snapshot']
  const before = await publishedHash()
  expect(before).toBeTruthy()
  try {
    // Keep this alternate palette local to the test; other cases use an unchanged capability kind.
    await writeFile(kind, original.replace('color: blue', 'color: red'))
    await expect.poll(publishedHash).not.toBe(before)
    for (const [mode, badges] of [['complete', []], ['diff-only', ['+2', '−']]] as const) {
      await page.goto(`/view/full-model/?model=candidate&mode=${mode}`)
      await expect(page.locator('[data-xirang-identity="long"] [data-likec4-color="red"]').first()).toBeVisible()
      await expect.poll(async () => (await page.locator('[data-xirang-edge-diff]').allTextContents()).sort()).toEqual(badges)

      for (const [format, signature] of [['png', '89504e470d0a1a0a'], ['jpg', 'ffd8ff']]) {
        const prior = captures.length
        await page.getByRole('button', { name: 'Export', exact: true }).click()
        const [popup] = await Promise.all([
          page.waitForEvent('popup'),
          page.getByRole('menuitem', { name: `Export as .${format}` }).click(),
        ])
        const download = await popup.waitForEvent('download')
        const bytes = await readFile(await download.path())
        expect(bytes.subarray(0, signature.length / 2).toString('hex')).toBe(signature)
        await expect.poll(() => captures.length).toBe(prior + 1)
        expect(captures[prior]).toEqual({ color: 'red', badges })
        await popup.close()
      }
    }
  } finally {
    await writeFile(kind, original)
    await expect.poll(publishedHash).toBe(before)
  }
})

test('exports without a snapshot', async ({ page }) => {
  await page.goto('/export/full-model/?download=false')
  await expect(page.locator('.react-flow__pane')).toBeVisible({ timeout: 20_000 })
  await expect.poll(async () => (await visibleNodeIds(page)).length, { timeout: 10_000 }).toBeGreaterThan(0)
  await expect(page.locator('[data-testid="export-page"]')).toBeVisible()
})

test('does not export a superseded image snapshot', async ({ page }) => {
  const manifest = await (await page.request.get('/__xirang/changes')).json()
  const response = await page.request.post('/__xirang/projection', { data: {
    viewId: 'full-model', model: 'semantic-model', mode: 'complete', focus: null, expanded: [],
  } })
  expect(response.ok()).toBe(true)
  const { view: projection } = await response.json()
  expect(response.headers()['x-xirang-snapshot']).toBe(manifest.snapshotHash)
  await page.addInitScript(projection => sessionStorage.setItem('xirang:export-snapshot', JSON.stringify({
    view: 'full-model', model: 'semantic-model', mode: 'full', expanded: [],
    snapshotHash: 'superseded-snapshot', projection,
  })), projection)
  await page.goto('/export/full-model/?download=true')
  await expect(page.getByRole('alert')).toContainText('Return to the diagram and export it again')
  await expect(page.getByTestId('export-page')).toHaveCount(0)
})

test('uses default image export when the first interactive projection is pending', async ({ page, context }) => {
  const release = Promise.withResolvers<void>()
  let pending = false
  await page.route('**/__xirang/projection', async route => {
    pending = true
    await release.promise
    await route.continue()
  })
  // Keep the popup open long enough to observe the default rendering; disable the auto-download only.
  await context.route('**/export/full-model/**', async route => {
    const url = new URL(route.request().url())
    if (url.searchParams.has('download')) {
      url.searchParams.delete('download')
      await route.fulfill({ status: 302, headers: { location: url.href } })
    } else await route.continue()
  })
  try {
    await page.goto('/view/full-model/')
    await expect.poll(() => pending).toBe(true)
    for (const format of ['png', 'jpg']) {
      await page.getByRole('button', { name: 'Export', exact: true }).click()
      const opened = page.waitForEvent('popup')
      await page.getByRole('menuitem', { name: `Export as .${format}` }).click()
      const popup = await opened
      await expect(popup.getByTestId('export-page')).toBeVisible()
      await expect(popup.locator('.react-flow__node').first()).toBeVisible()
      await expect(popup.getByRole('alert')).toHaveCount(0)
      await popup.close()
    }
  } finally {
    release.resolve()
  }
})

test('exports the complete model structure for file formats', async ({ page }) => {
  await page.goto('/view/full-model/')
  await expect(page.locator('.react-flow__pane')).toBeVisible({ timeout: 20_000 })

  // Focus and expand in place, then verify file-format exports stay global (declared scope).
  await page.goto('/view/full-model/?focus=perspective.browser')
  await expect(page).toHaveURL(/focus=perspective\.browser/)
  await page.locator('.react-flow__node[data-xirang-identity="capability.drill"]').click({ modifiers: ['ControlOrMeta'] })
  await expect(page.locator('.react-flow__node[data-xirang-identity="capability.leaf"]')).toBeVisible()

  // dot exports the complete compiled model view, independent of focus/expansion.
  await page.goto('/view/full-model/dot')
  const dotSource = page.locator('pre').first()
  await expect(dotSource).toContainText('root.browser.drill.leaf', { timeout: 20_000 })
  await expect(dotSource).toContainText('root.long')

  // The hierarchy tree still shows the complete model hierarchy.
  await page.goto('/view/full-model/tree')
  const treeBody = page.locator('body')
  await expect(treeBody).toContainText('Leaf Capability', { timeout: 20_000 })
  await expect(treeBody).toContainText('Long Contract')
})
