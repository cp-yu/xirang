import { expect, test } from '@playwright/test'
import { promises as fs } from 'node:fs'
import path from 'node:path'

test.beforeEach(async ({ page }) => {
  await page.goto('/view/full-model/')
  await expect(page.locator('.react-flow__pane')).toBeVisible({ timeout: 20_000 })
})

test('keeps View source and full/diff mode as history steps', async ({ page }) => {
  const change = page.getByLabel('Model Selection')
  const mode = page.getByLabel('Presentation Mode')

  await change.selectOption('change:browser-change')
  await expect(page).toHaveURL(/model=change(?:%3A|:)browser-change/)

  await mode.selectOption('diff-only')
  await expect(page).toHaveURL(/mode=diff-only/)

  await page.evaluate(() => window.history.back())
  await expect(page).not.toHaveURL(/mode=diff-only/)
  await expect(page).toHaveURL(/model=change(?:%3A|:)browser-change/)
  await page.evaluate(() => window.history.forward())
  await expect(page).toHaveURL(/mode=diff-only/)

  await page.evaluate(() => window.history.back())
  await page.evaluate(() => window.history.back())
  await expect(page).not.toHaveURL(/model=change(?:%3A|:)browser-change/)
  await page.evaluate(() => window.history.forward())
  await expect(page).toHaveURL(/model=change(?:%3A|:)browser-change/)
})

test('browses Full Model deep link and strips Xirang params on Authored Views', async ({ page }) => {
  await page.goto('/view/full-model/?focus=perspective.browser')
  await expect(page.locator('[data-xirang-focus-breadcrumb]')).toContainText('Browser Perspective')
  await expect(page).toHaveURL(/focus=perspective\.browser/)

  await page.getByLabel('View Selection').selectOption('index')
  await expect(page).toHaveURL(/view=index/)
  await expect(page).not.toHaveURL(/focus=/)
})

test('scopes an Authored View projection and keeps its focus breadcrumb', async ({ page }) => {
  // The authored `index` selection excludes perspective.browser; the Full Model shows 4 roots.
  await page.getByLabel('View Selection').selectOption('index')
  await expect(page).toHaveURL(/view=index/)
  await expect(page.locator('.react-flow__node:visible')).toHaveCount(3)
  await expect(page.locator('[data-xirang-identity="perspective.browser"]')).toHaveCount(0)
  for (const identity of ['long', 'none', 'single']) {
    await expect(page.locator(`.react-flow__node[data-xirang-identity="${identity}"]`)).toBeVisible()
  }

  // The breadcrumb starts at the view root and follows focus changes inside the view.
  const breadcrumb = page.locator('[data-xirang-focus-breadcrumb]')
  await expect(breadcrumb).toBeVisible()
  await expect(breadcrumb.getByRole('button', { name: 'Xirang Contract Browser', exact: true })).toBeVisible()
  await expect(breadcrumb.locator('[data-xirang-focus-identity]')).toHaveCount(0)
  await expect(page).not.toHaveURL(/focus=/)
})

test('keeps the focused breadcrumb navigable back to a virtual root without selecting an Element', async ({ page }) => {
  await page.goto('/view/full-model/?view=model-equivalent&focus=perspective.browser')
  const crumb = page.locator('[data-xirang-focus-breadcrumb]')
  const root = crumb.getByRole('button', { name: 'Model Equivalent', exact: true })
  const branch = crumb.getByRole('button', { name: 'Browser Perspective', exact: true })
  const firstChild = page.locator('.react-flow__node[data-xirang-identity="capability.drill"]')
  const peer = page.locator('.react-flow__node[data-xirang-identity="long"]')
  await expect(branch).toBeVisible()
  await expect(firstChild).toBeVisible()
  await expect(peer).toHaveCount(0)
  await root.click()
  await expect(page).not.toHaveURL(/focus=/)
  await expect(peer).toBeVisible()
  await expect(branch).toHaveCount(0)
  await page.evaluate(() => window.history.back())
  await expect(page).toHaveURL(/focus=perspective\.browser/)
  await expect(firstChild).toBeVisible()
  await page.evaluate(() => window.history.forward())
  await expect(page).not.toHaveURL(/focus=/)
  await expect(peer).toBeVisible()
})

test('restores controls and projection across history after an obsolete deep link', async ({ page, request }) => {
  const file = path.resolve('test/fixtures/contract-browser/.xirang/candidate/views/history-only.md')
  await fs.writeFile(file, `---
entity: authored-view
identity: history.only
include: [perspective.browser]
title: History Boundary
---
`)
  const snapshot = async () => (await request.get('/__xirang/changes')).json()
  try {
    await expect.poll(async () => (await snapshot()).candidate?.authoredViews?.['history.only']?.title).toBe('History Boundary')
    const project = (await snapshot()).nativeModel.projectId
    for (const route of ['/view/full-model/', `/project/${project}/view/full-model/`]) {
      await page.goto(`${route}?view=missing&focus=missing&mode=diff-only`)
      await expect(page).not.toHaveURL(/missing|mode=/)
      const model = page.getByLabel('Model Selection')
      const view = page.getByLabel('View Selection')
      const mode = page.getByLabel('Presentation Mode')
      const historyIndex = () => page.evaluate(() => window.history.state.__TSR_index)
      const initial = await historyIndex()
      const steps = [
        { model: 'semantic-model', view: 'full-model', mode: 'complete' },
        { model: 'candidate', view: 'full-model', mode: 'complete' },
        { model: 'candidate', view: 'history.only', mode: 'complete' },
        { model: 'candidate', view: 'history.only', mode: 'complete-with-diff' },
      ]
      const checkStep = async (index: number, navigate: () => Promise<unknown>) => {
        const expected = steps[index]!
        const projection = page.waitForResponse(response => {
          if (!response.url().endsWith('/__xirang/projection') || !response.ok()) return false
          const payload = response.request().postDataJSON()
          return payload.model === expected.model && payload.viewId === expected.view && payload.mode === expected.mode
        })
        await navigate()
        await expect(model).toHaveValue(expected.model)
        await expect(view).toHaveValue(expected.view)
        await expect(mode).toHaveValue(expected.mode)
        await projection
        expect(await historyIndex()).toBe(initial + index)
      }
      await checkStep(1, () => model.selectOption('candidate'))
      await checkStep(2, () => view.selectOption('history.only'))
      await checkStep(3, () => mode.selectOption('complete-with-diff'))
      for (const index of [2, 1, 0]) await checkStep(index, () => page.evaluate(() => window.history.back()))
      for (const index of [1, 2, 3]) await checkStep(index, () => page.evaluate(() => window.history.forward()))
    }
  } finally {
    await fs.rm(file, { force: true })
    await expect.poll(async () => (await snapshot()).candidate?.authoredViews?.['history.only']).toBeUndefined()
  }
})

test('restores root projection on back after down-drill without inserting another history entry', async ({ page, request }) => {
  for (const route of ['/view/full-model/', `/project/${(await (await request.get('/__xirang/changes')).json()).nativeModel.projectId}/view/full-model/`]) {
    await page.goto(route)
    const parent = page.locator('.react-flow__node[data-xirang-identity="perspective.browser"]')
    const child = page.locator('.react-flow__node[data-xirang-identity="capability.drill"]')
    await parent.dblclick({ position: { x: 12, y: 12 } })
    await expect(page).toHaveURL(/focus=perspective\.browser/)
    await expect(child).toBeVisible()
    await page.evaluate(() => window.history.back())
    await expect(page).not.toHaveURL(/focus=/)
    await expect(child).toHaveCount(0)
    await expect(parent).toBeVisible()
    await page.evaluate(() => window.history.forward())
    await expect(page).toHaveURL(/focus=perspective\.browser/)
    await expect(child).toBeVisible()
  }
})

test('keeps the focused breadcrumb and canvas across View changes and history', async ({ page, request }) => {
  const project = (await (await request.get('/__xirang/changes')).json()).nativeModel.projectId
  for (const route of ['/view/full-model/', `/project/${project}/view/full-model/`]) {
    await page.goto(`${route}?view=model-equivalent&focus=capability.drill`)
    const view = page.getByLabel('View Selection')
    const focused = page.locator('[data-xirang-focus-breadcrumb]').getByRole('button', { name: 'Drill-down Capability' })
    const child = page.locator('.react-flow__node[data-xirang-identity="capability.leaf"]')
    const check = async (selection: string) => {
      await expect(view).toHaveValue(selection)
      await expect(page).toHaveURL(/focus=capability\.drill/)
      await expect(focused).toBeVisible()
      await expect(child).toBeVisible()
    }
    await check('model-equivalent')
    await view.selectOption('full-model')
    await check('full-model')
    await page.evaluate(() => window.history.back())
    await check('model-equivalent')
    await page.evaluate(() => window.history.forward())
    await check('full-model')
  }
})

test('restores per-entry expansion without putting it in the URL and folds on reload', async ({ page }) => {
  const pane = page.locator('.react-flow__pane')
  const branch = page.locator('.react-flow__node[data-xirang-identity="capability.drill"]')
  const change = page.getByLabel('Model Selection')
  const initial = page.url()
  await expect(branch).toHaveCount(0)
  await pane.press('Shift+Digit3')
  await expect(branch).toBeVisible()
  expect(page.url()).toBe(initial)
  await change.selectOption('change:browser-change')
  await expect(page).toHaveURL(/model=change/)
  await pane.press('Shift+Digit0')
  await expect(branch).toHaveCount(0)
  await page.evaluate(() => window.history.back())
  await expect(page).toHaveURL(initial)
  await expect(branch).toBeVisible()
  await page.evaluate(() => window.history.forward())
  await expect(page).toHaveURL(/model=change/)
  await expect(branch).toHaveCount(0)
  await page.evaluate(() => window.history.back())
  await expect(branch).toBeVisible()
  await page.reload()
  await expect(page.locator('.react-flow__node[data-xirang-identity="perspective.browser"]')).toBeVisible()
  await expect(branch).toHaveCount(0)
})

for (const removeView of [false, true]) {
  test(`replaces a removed focus with the nearest surviving ancestor${removeView ? ' after the View also disappears' : ''}`, async ({ page, request }) => {
    const element = path.resolve('test/fixtures/contract-browser/.xirang/model/elements/history.removed.md')
    const view = path.resolve('test/fixtures/contract-browser/.xirang/model/views/history.removed.md')
    const snapshot = async () => (await request.get('/__xirang/changes')).json()
    const hasElement = async () => (await snapshot()).model.architecture.elements.some(
      ({ declaration }: { declaration: { identity: string } }) => declaration.identity === 'history.removed',
    )
    const hasView = async () => !!(await snapshot()).authoredViews['history.removed']
    await fs.writeFile(element, `---
entity: element-declaration
identity: history.removed
kind: capability
parent: capability.drill
title: Temporary History Focus
definition: Exercises ancestor recovery on a live Model refresh.
---
`)
    try {
      if (removeView) {
        await fs.writeFile(view, `---
entity: authored-view
identity: history.removed
include: [capability.drill]
title: Temporary History View
---
`)
        await expect.poll(hasView).toBe(true)
      }
      await expect.poll(hasElement).toBe(true)
      await page.goto(`/view/full-model/?focus=history.removed${removeView ? '&view=history.removed' : ''}`)
      const crumb = page.locator('[data-xirang-focus-breadcrumb]')
      await expect(crumb).toContainText('Temporary History Focus')
      const historyIndex = () => page.evaluate(() => window.history.state.__TSR_index)
      const index = await historyIndex()
      await Promise.all([fs.rm(element), ...(removeView ? [fs.rm(view)] : [])])
      await expect.poll(hasElement).toBe(false)
      await expect(page).not.toHaveURL(/view=history\.removed/)
      await expect(page).toHaveURL(/focus=capability\.drill/)
      await expect(crumb).toContainText('Drill-down Capability')
      await expect(crumb).not.toContainText('Temporary History Focus')
      await expect(page.locator('.react-flow__node[data-xirang-identity="capability.leaf"]')).toBeVisible()
      expect(await historyIndex()).toBe(index)
    } finally {
      await Promise.all([fs.rm(element, { force: true }), fs.rm(view, { force: true })])
      await expect.poll(hasElement).toBe(false)
      await expect.poll(hasView).toBe(false)
    }
  })
}
