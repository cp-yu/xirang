import { expect, test, type APIRequestContext } from '@playwright/test'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { inflateRawSync } from 'node:zlib'

const modelRoot = path.resolve('test/fixtures/contract-browser/.xirang')
const formats = ['dot', 'd2', 'mmd', 'puml'] as const
const snapshotHeader = 'x-xirang-snapshot'

interface RuntimeSourceStatus {
  valid: boolean
  targetUnavailable?: boolean
  architecture?: unknown
  authoredViews?: unknown
  likec4Sources?: unknown
  diff?: unknown
  diagnostics?: Array<{ code: string }>
}

async function snapshot(request: APIRequestContext) {
  const response = await request.get('/__xirang/changes')
  expect(response.ok()).toBe(true)
  const manifest = await response.json()
  expect(response.headers()[snapshotHeader]).toBe(manifest.snapshotHash)
  return manifest as {
    snapshotHash: string
    diagnosticRevision: number
    nativeModel: { projectId: string; views: Record<string, { title?: string; nodes: Array<{ metadata?: { elementId?: string } }>; edges: unknown[] }> }
    candidate?: RuntimeSourceStatus
    changes: Record<string, RuntimeSourceStatus>
  }
}

function decodeDrawio(url: URL): string {
  const { data } = JSON.parse(decodeURIComponent(url.hash.slice('#create='.length)))
  const outer = decodeURIComponent(inflateRawSync(Buffer.from(data, 'base64')).toString())
  const diagram = outer.match(/<diagram\b[^>]*>([^<]+)<\/diagram>/)?.[1]
  expect(diagram).toBeTruthy()
  return decodeURIComponent(inflateRawSync(Buffer.from(diagram!, 'base64')).toString())
}

test('file exports follow the published snapshot without HMR', async ({ page, context, request }) => {
  test.setTimeout(60000)
  const file = path.join(modelRoot, 'model/elements/capability.assistant.md')
  const original = await fs.readFile(file, 'utf8')
  const before = await snapshot(request)
  const oldTitle = 'Assistant Capability'
  const newTitle = 'Assistant Refreshed in Exports'
  const exportContents = page.locator('pre').first()
  for (const format of formats) {
    await page.goto(`/view/full-model/${format}`)
    await expect(exportContents).toContainText(oldTitle)
  }

  // Hold the managed content request until after publishing. This page has old HTML
  // and an old manifest, and the export mismatch is its only refresh signal.
  const blockedPage = await context.newPage()
  let entered = false
  let release!: () => void
  const hold = new Promise<void>(resolve => { release = resolve })
  await blockedPage.routeWebSocket('**', () => {})
  await blockedPage.route('**/__xirang/export?*', async route => {
    entered = true
    await hold
    await route.continue()
  })
  let holdRefresh = false
  let refreshRequested = false
  let releaseRefresh!: () => void
  const refreshGate = new Promise<void>(resolve => { releaseRefresh = resolve })
  await blockedPage.route('**/__xirang/changes', async route => {
    if (holdRefresh) {
      refreshRequested = true
      await refreshGate
    }
    await route.continue()
  })
  try {
    const initialManifest = blockedPage.waitForResponse(response => response.url().endsWith('/__xirang/changes'))
    await blockedPage.goto('/view/full-model/dot', { waitUntil: 'domcontentloaded' })
    expect((await initialManifest).headers()[snapshotHeader]).toBe(before.snapshotHash)
    await expect.poll(() => entered).toBe(true)
    await fs.writeFile(file, original.replace(oldTitle, newTitle))
    await expect.poll(async () => (await snapshot(request)).snapshotHash, { timeout: 15000 }).not.toBe(before.snapshotHash)
    const current = await snapshot(request)
    holdRefresh = true
    release()
    await expect.poll(() => refreshRequested).toBe(true)
    await expect(blockedPage.locator('pre')).toHaveCount(0)
    releaseRefresh()
    await expect(blockedPage.locator('pre').first()).toContainText(newTitle)

    for (const format of formats) {
      const loaded = page.waitForResponse(response => response.url().includes('/__xirang/export?')
        && new URL(response.url()).searchParams.get('format') === format)
      await page.goto(`/view/full-model/${format}`)
      await expect(exportContents).toContainText(newTitle)
      expect((await loaded).headers()[snapshotHeader]).toBe(current.snapshotHash)
    }
    // Observe the real Draw.io action without opening the external editor.
    await page.addInitScript(() => {
      window.open = url => {
        document.body.dataset.drawioUrl = String(url)
        return null
      }
    })
    await page.goto('/view/full-model/')
    await page.getByRole('button', { name: 'Export', exact: true }).click()
    const drawio = page.waitForResponse(response => response.url().includes('/__xirang/export?')
      && new URL(response.url()).searchParams.get('format') === 'drawio')
    await page.getByRole('menuitem', { name: 'Export to Draw.io' }).click()
    expect((await drawio).headers()[snapshotHeader]).toBe(current.snapshotHash)
    await expect(page.locator('body')).toHaveAttribute('data-drawio-url', /^https:\/\/app\.diagrams\.net\/#create=/)
    const url = new URL((await page.locator('body').getAttribute('data-drawio-url'))!)
    const xml = decodeDrawio(url)
    expect(xml).toContain(newTitle)
    expect(xml).not.toContain(oldTitle)
  } finally {
    release()
    releaseRefresh()
    await blockedPage.close()
    await fs.writeFile(file, original)
    await expect.poll(async () => (await snapshot(request)).snapshotHash, { timeout: 15000 }).toBe(before.snapshotHash)
  }
})

test('structural exports follow controls after obsolete deep links', async ({ page, request }) => {
  test.setTimeout(90000)
  const before = await snapshot(request)
  const project = before.nativeModel.projectId
  const routes = ['/view/full-model/', `/project/${project}/view/full-model/`]
  const invalidSelections = ['focus=missing', 'view=missing', 'model=change:missing', 'model=semantic-model']
  await page.addInitScript(() => {
    window.open = url => {
      document.body.dataset.drawioUrl = String(url)
      return null
    }
  })
  const file = path.join(modelRoot, 'candidate/views/obsolete-link.md')
  await fs.writeFile(file, `---
entity: authored-view
identity: candidate.exports
include: [perspective.browser]
title: Candidate Export Boundary
---
`)
  try {
    await expect.poll(async () => (await snapshot(request)).snapshotHash).not.toBe(before.snapshotHash)
    for (const route of routes) {
      for (const [index, format] of [...formats, 'tree', 'drawio'].entries()) {
        await page.goto(`${route}?${invalidSelections[index % invalidSelections.length]}`)
        await page.getByLabel('Model Selection').selectOption('candidate')
        await page.getByLabel('View Selection').selectOption('candidate.exports')
        await expect(page.getByLabel('View Selection')).toHaveValue('candidate.exports')
        await page.getByRole('button', { name: 'Export', exact: true }).click()
        const response = page.waitForResponse(response => response.url().includes('/__xirang/export?')
          && new URL(response.url()).searchParams.get('format') === format)
        const name = format === 'drawio' ? 'Export to Draw.io' : format === 'tree' ? 'Export hierarchy tree' : `Export as .${format}`
        await page.getByRole('menuitem', { name, exact: true }).click()
        const loaded = await response
        expect(loaded.ok()).toBe(true)
        expect(new URL(loaded.url()).searchParams.get('model')).toBe('candidate')
        expect(new URL(loaded.url()).searchParams.get('view')).toBe('candidate.exports')
        if (format === 'drawio') {
          await expect(page.locator('body')).toHaveAttribute('data-drawio-url', /^https:/)
          expect(decodeDrawio(new URL((await page.locator('body').getAttribute('data-drawio-url'))!))).toContain('New Candidate Capability')
        } else {
          await expect(page.locator('pre').first()).toContainText('New Candidate Capability')
          await expect(page.locator('pre').first()).not.toContainText(/Long Contract|Assistant Capability/)
        }
      }
    }
  } finally {
    await fs.rm(file, { force: true })
    await expect.poll(async () => (await snapshot(request)).snapshotHash).toBe(before.snapshotHash)
  }
})

test('Draw.io reports interrupted export when a new publication arrives first', async ({ page, request }) => {
  const file = path.join(modelRoot, 'model/elements/capability.assistant.md')
  const original = await fs.readFile(file, 'utf8')
  const before = await snapshot(request)
  await page.addInitScript(() => {
    window.open = url => {
      document.body.dataset.drawioUrl = String(url)
      return null
    }
  })
  const changedTitle = 'Assistant Published Before Draw.io'
  let entered = false
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  await page.route('**/__xirang/export?*', async route => {
    if (!entered) {
      entered = true
      await gate
    }
    await route.continue()
  })
  const clickDrawio = async () => {
    const button = page.getByRole('button', { name: 'Export', exact: true })
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await button.press('Enter')
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await page.getByRole('menuitem', { name: 'Export to Draw.io', exact: true }).press('Enter')
  }
  try {
    await page.goto('/view/full-model/?focus=capability.drill')
    await expect(page.getByText('Assistant Capability', { exact: true }).first()).toBeVisible()
    await clickDrawio()
    await expect.poll(() => entered).toBe(true)
    await fs.writeFile(file, original.replace('Assistant Capability', changedTitle))
    await expect(page.getByText(changedTitle, { exact: true }).first()).toBeVisible()
    await expect(page.getByRole('alert').filter({ hasText: 'Export to Draw.io again' })).toBeVisible()
    await expect(page.locator('body')).not.toHaveAttribute('data-drawio-url', /./)
    release()
    await clickDrawio()
    await expect(page.locator('body')).toHaveAttribute('data-drawio-url', /^https:/)
    expect(decodeDrawio(new URL((await page.locator('body').getAttribute('data-drawio-url'))!))).toContain(changedTitle)
  } finally {
    release()
    await fs.writeFile(file, original)
    await expect.poll(async () => (await snapshot(request)).snapshotHash, { timeout: 15000 }).toBe(before.snapshotHash)
  }
})

test('Draw.io clears the completed error when the export selection changes', async ({ page, request }) => {
  const current = await snapshot(request)
  const exportError = 'Formal request failed for this selection'
  await page.route('**/__xirang/export?*', route => route.fulfill({
    status: 422,
    json: { error: exportError },
    headers: {
      [snapshotHeader]: current.snapshotHash,
      'x-xirang-diagnostic-revision': String(current.diagnosticRevision),
    },
  }))
  const failExport = async () => {
    const button = page.getByRole('button', { name: 'Export', exact: true })
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await button.press('Enter')
    await page.getByRole('menuitem', { name: 'Export to Draw.io', exact: true }).press('Enter')
    await expect(page.getByRole('alert').filter({ hasText: exportError })).toBeVisible()
  }
  await page.goto('/view/full-model/')
  await failExport()
  await page.getByLabel('View Selection').selectOption('index')
  await expect(page.getByRole('alert').filter({ hasText: exportError })).toHaveCount(0)
  await page.getByLabel('View Selection').selectOption('full-model')
  await expect(page.getByRole('alert').filter({ hasText: exportError })).toHaveCount(0)
  await failExport()
  await page.getByLabel('Model Selection').selectOption('candidate')
  await expect(page.getByRole('alert').filter({ hasText: exportError })).toHaveCount(0)
  expect((await snapshot(request)).snapshotHash).toBe(current.snapshotHash)
})

test('keeps the Authored preview within its selection on the landing page', async ({ page, request }) => {
  const before = await snapshot(request)
  const file = path.join(modelRoot, 'model/views/preview-proof.md')
  try {
    await fs.writeFile(file, `---
entity: authored-view
identity: preview-proof
include: [capability.leaf, capability.peer]
title: Leaf and peer only
---
`)
    const nativePreview = async () => Object.values((await snapshot(request)).nativeModel.views)
      .find(view => view.title === 'Leaf and peer only')
    await expect.poll(nativePreview).toBeDefined()
    const preview = (await nativePreview())!
    expect(preview.nodes.map(node => node.metadata?.elementId).sort()).toEqual(['capability.leaf', 'capability.peer'])
    expect(preview.edges).toHaveLength(1)
    await page.goto('/')
    await expect(page.getByText('Leaf and peer only', { exact: true })).toBeVisible()
  } finally {
    await fs.rm(file, { force: true })
    await expect.poll(async () => (await snapshot(request)).snapshotHash).toBe(before.snapshotHash)
  }
})

test('switching to a View with no differences keeps the selected source and presentation mode', async ({ page, request }) => {
  const before = await snapshot(request)
  const identity = 'only-unchanged'
  const files = ['model', 'candidate'].map(source => path.join(modelRoot, source, 'views', `${identity}.md`))
  const unit = `---\nentity: authored-view\nidentity: ${identity}\ninclude: [none]\ntitle: Only unchanged elements\n---\n`
  try {
    for (const file of files) {
      await fs.mkdir(path.dirname(file), { recursive: true })
      await fs.writeFile(file, unit)
    }
    await expect.poll(async () => (await snapshot(request)).snapshotHash).not.toBe(before.snapshotHash)
    for (const model of ['candidate', 'change:browser-change']) {
      for (const mode of ['complete-with-diff', 'diff-only']) {
        await page.goto(`/view/full-model/?model=${model}&mode=${mode}`)
        const views = page.getByLabel('View Selection')
        await expect(views.locator(`option[value="${identity}"]`)).toHaveCount(1)
        const notice = page.locator('[data-xirang-change-counts]')
        await expect(notice).not.toHaveText('No semantic changes in this View')
        await views.selectOption(identity)
        await expect(notice).toHaveText('No semantic changes in this View')
        await expect(page.getByLabel('Model Selection')).toHaveValue(model)
        await expect(views).toHaveValue(identity)
        await expect(page.getByLabel('Presentation Mode')).toHaveValue(mode)
        await expect(page.locator('.react-flow__node[data-xirang-identity="none"]')).toBeVisible()
      }
    }
  } finally {
    for (const file of files) await fs.rm(file, { force: true })
    await expect.poll(async () => (await snapshot(request)).snapshotHash).toBe(before.snapshotHash)
  }
})

test('file exports distinguish retained results from current read-only targets', async ({ page, request }) => {
  const file = path.join(modelRoot, 'model/elements/project.root.md')
  const original = await fs.readFile(file, 'utf8')
  const title = 'Xirang Contract Browser'
  const change = 'repair-export-root'
  const directory = path.join(modelRoot, 'changes', change)
  const repairedTitle = 'Repaired Export Root'
  const before = await snapshot(request)
  await fs.mkdir(path.join(directory, 'elements'), { recursive: true })
  try {
    await fs.writeFile(path.join(directory, 'elements', 'root.md'), original.replace('---\n', '---\noperation: MODIFIED\n')
      .replace(/^title: .+$/m, `title: ${repairedTitle}`))
    await expect.poll(async () => (await snapshot(request)).changes[change]?.valid).toBe(true)
    await page.goto('/view/full-model/tree')
    await expect(page.locator('pre').first()).toContainText(title)
    await fs.writeFile(file, original.replace(/^title: .+$/m, 'title: 7'))
    await expect(page.getByText('Showing the last published view, not the current result.')).toBeVisible()
    await expect(page.locator('pre').first()).toContainText(title)

    for (const [model, expected] of [[`change:${change}`, repairedTitle], ['candidate', 'New Candidate Capability']] as const) {
      await page.goto(`/view/full-model/tree?model=${model}`)
      await expect(page.locator('pre').first()).toContainText(expected)
      await expect(page.getByRole('alert')).toContainText('title must be a string')
      await expect(page.getByRole('alert')).toContainText('Formal comparison unavailable')
      await expect(page.getByText('Showing the last published view, not the current result.')).toHaveCount(0)

      const focus = model === 'candidate' ? '&focus=perspective.browser' : ''
      await page.goto(`/view/full-model/?model=${model}&mode=complete${focus}`)
      await expect(page.getByText(expected, { exact: true }).first()).toBeVisible()
      await expect(page.getByText('Formal comparison unavailable', { exact: true }).first()).toBeVisible()
      await expect(page.getByText('Showing the last published view, not the current result.')).toHaveCount(0)
    }
  } finally {
    await fs.writeFile(file, original)
    await fs.rm(directory, { recursive: true, force: true })
    await expect.poll(async () => (await snapshot(request)).snapshotHash, { timeout: 15000 }).toBe(before.snapshotHash)
  }
})

test('shows the selected Section error even with the Change panel collapsed', async ({ page, request }) => {
  const original = await fs.readFile(path.join(modelRoot, 'model/elements/capability.assistant.md'), 'utf8')
  const name = 'section-diagnostic-test'
  const directory = path.join(modelRoot, 'changes', name)
  const file = path.join(directory, 'elements/assistant.md')
  const base = original.replace('---\n', '---\noperation: MODIFIED\n')
  const section = '\n## ADDED Sections\n\n### Section: Export Requirement\n\n'
  const valid = `${base}${section}The system SHALL retain the current result.\n`
  await fs.mkdir(path.dirname(file), { recursive: true })
  try {
    await fs.writeFile(file, valid)
    await expect.poll(async () => (await snapshot(request)).changes[name]?.valid).toBe(true)
    const before = await snapshot(request)
    await page.goto(`/view/full-model/?model=change:${name}&mode=complete&focus=capability.drill`)
    const panel = page.locator('[data-xirang-change-panel]')
    const lastPublished = panel.getByText('Showing the last published view, not the current result.')
    await expect(panel.getByText('Valid', { exact: true })).toBeVisible()
    const collapse = panel.getByRole('button', { name: 'Collapse Change panel' })
    if (await collapse.isVisible()) await collapse.click()
    await expect(panel).toHaveAttribute('data-xirang-change-panel-collapsed', 'true')

    for (const title of ['Export Requirement', 'Another Invalid Requirement']) {
      const previous = await snapshot(request)
      await fs.writeFile(file, `${base}${section.replace('Export Requirement', title)}Non-normative wording.\n`)
      await expect(panel.getByText('Invalid', { exact: true })).toBeVisible()
      await expect(panel.getByText(new RegExp(`${title}.*must contain SHALL or MUST`))).toBeVisible()
      const current = await snapshot(request)
      expect(current.diagnosticRevision).toBeGreaterThan(previous.diagnosticRevision)
      expect(current.snapshotHash).toBe(before.snapshotHash)
      await expect(lastPublished).toBeVisible()
      await expect(page.getByText('Assistant Capability', { exact: true }).first()).toBeVisible()
    }
    await panel.getByRole('button', { name: 'Expand Change panel' }).click()
    await expect(panel.getByText(/Another Invalid Requirement.*must contain SHALL or MUST/)).toBeVisible()

    await fs.writeFile(file, valid)
    await expect(panel.getByText('Valid', { exact: true })).toBeVisible()
    await expect(panel.getByText(/must contain SHALL or MUST/)).toHaveCount(0)
    await expect(lastPublished).toHaveCount(0)
  } finally {
    await fs.rm(directory, { recursive: true, force: true })
    await expect.poll(async () => (await snapshot(request)).changes[name]).toBeUndefined()
  }
})


test('identifies the retained Candidate when its current declaration is invalid', async ({ page, request }) => {
  const file = path.join(modelRoot, 'candidate/elements/capability.new-in-candidate.md')
  const original = await fs.readFile(file, 'utf8')
  const before = await snapshot(request)
  try {
    await page.goto('/view/full-model/?model=candidate&mode=complete&focus=perspective.browser')
    const panel = page.locator('[data-xirang-change-panel]')
    const title = page.getByText('New Candidate Capability', { exact: true }).first()
    const lastPublished = panel.getByText('Showing the last published view, not the current result.')
    await expect(title).toBeVisible()
    await expect(panel.getByText('Valid', { exact: true })).toBeVisible()
    await expect(lastPublished).toHaveCount(0)
    const collapse = panel.getByRole('button', { name: 'Collapse Change panel' })
    if (await collapse.isVisible()) await collapse.click()
    await expect(panel).toHaveAttribute('data-xirang-change-panel-collapsed', 'true')

    await fs.writeFile(file, original.replace(/^title: .+$/m, 'title: 7'))
    await expect(panel.getByText('Invalid', { exact: true })).toBeVisible()
    await expect(panel.getByText(/title must be a string/)).toBeVisible()
    await expect(title).toBeVisible()
    await expect(lastPublished).toBeVisible()
    expect((await snapshot(request)).snapshotHash).toBe(before.snapshotHash)

    await fs.writeFile(file, original)
    await expect(panel.getByText('Valid', { exact: true })).toBeVisible()
    await expect(lastPublished).toHaveCount(0)
  } finally {
    await fs.writeFile(file, original)
    await expect.poll(async () => (await snapshot(request)).snapshotHash).toBe(before.snapshotHash)
  }
})

test('shows the selected Section error without changing versions for rejected inputs with no valid target', async ({ page, request }) => {
  const original = await fs.readFile(path.join(modelRoot, 'model/elements/capability.assistant.md'), 'utf8')
  const name = 'never-admitted'
  const directory = path.join(modelRoot, 'changes', name)
  const file = path.join(directory, 'elements/assistant.md')
  const base = original.replace('---\n', '---\noperation: MODIFIED\n')
  const delta = (title: string) => `${base}\n## MODIFIED Sections\n\n### Section: ${title}\n\nThe system SHALL show the result.\n`
  await fs.mkdir(path.dirname(file), { recursive: true })
  try {
    await fs.writeFile(file, delta('Nonexistent One'))
    await expect.poll(async () => (await snapshot(request)).changes[name]?.diagnostics?.map(d => d.code))
      .toContain('MODIFIED_IDENTITY_MISSING')
    const before = await snapshot(request)
    await page.goto(`/view/full-model/?model=change:${name}&mode=complete`)
    const panel = page.locator('[data-xirang-change-panel]')
    await expect(panel.getByText(/Nonexistent One/).first()).toBeVisible()
    await fs.writeFile(file, delta('Nonexistent Two'))
    await expect(panel.getByText(/Nonexistent Two/).first()).toBeVisible()
    await expect(panel.getByText(/Nonexistent One/)).toHaveCount(0)
    await expect(panel.getByText('Showing the last published view, not the current result.')).toHaveCount(0)
    const after = await snapshot(request)
    expect(after.diagnosticRevision).toBeGreaterThan(before.diagnosticRevision)
    expect(after.snapshotHash).toBe(before.snapshotHash)
    expect(after.changes[name]?.likec4Sources).toBeUndefined()
  } finally {
    await fs.rm(directory, { recursive: true, force: true })
    await expect.poll(async () => (await snapshot(request)).changes[name]).toBeUndefined()
  }
})

for (const kind of ['candidate', 'change'] as const) {
  test(`replaces a removed focus after repairing a never-admitted ${kind}`, async ({ page, request }) => {
    // Windows: the live likec4 server holds handles on the watched candidate/change
    // directory, so the test's backup rename fails with EPERM for the server's lifetime.
    test.skip(process.platform === 'win32', 'watched-directory rename is blocked on Windows while the server is live')
    const name = 'repair-invalid-focus'
    const selection = kind === 'candidate' ? 'candidate' : `change:${name}`
    const directory = kind === 'candidate' ? path.join(modelRoot, 'candidate') : path.join(modelRoot, 'changes', name)
    const backup = path.join(modelRoot, 'candidate-focus-test-backup')
    const staged = path.join(modelRoot, `${kind}-focus-test-staging`)
    const before = await snapshot(request)
    const current = async () => {
      const state = await snapshot(request)
      return kind === 'candidate' ? state.candidate : state.changes[name]
    }
    const unit = (identity: string, parent: string, title: string) => `---
${kind === 'change' ? 'operation: ADDED\n' : ''}entity: element-declaration
identity: ${identity}
kind: perspective
parent: ${parent}
title: ${title}
definition: A navigation target for the Browser publication check.
---
`
    const first = 'unavailable.focus'
    const second = 'unavailable.other'
    if (kind === 'candidate') await fs.rename(directory, backup)
    try {
      if (kind === 'candidate') {
        await expect.poll(current).toBeUndefined()
        await fs.cp(backup, staged, { recursive: true })
      }
      await fs.mkdir(path.join(staged, 'elements'), { recursive: true })
      const firstFile = path.join(staged, 'elements', `${first}.md`)
      await fs.writeFile(firstFile, unit(first, kind === 'change' ? second : first, 'Cyclic draft'))
      if (kind === 'change') await fs.writeFile(path.join(staged, 'elements', `${second}.md`), unit(second, first, 'Other cyclic draft'))
      await fs.rename(staged, directory)
      await expect.poll(async () => (await current())?.diagnostics?.map(d => d.code)).toContain('CONTAINMENT_CYCLE')
      await page.goto(`/view/full-model/?model=${selection}&mode=complete&focus=${first}`)
      const panel = page.locator('[data-xirang-change-panel]')
      await expect(panel.getByText(/containment cycle/i).first()).toBeVisible()
      await expect(panel.getByText('Target unavailable', { exact: true })).toBeVisible()
      await expect(page).not.toHaveURL(/focus=unavailable/)
      const broken = await current()
      expect(broken).toMatchObject({ valid: false, targetUnavailable: true })
      for (const field of ['architecture', 'authoredViews', 'diff', 'likec4Sources'] as const) expect(broken?.[field]).toBeUndefined()
      await page.evaluate(() => { document.body.dataset.liveRepair = 'same-document' })

      // The cyclic focus never existed in an admitted target. Remove its identity entirely.
      if (kind === 'change') await fs.rm(path.join(directory, 'elements', `${second}.md`))
      await fs.rm(path.join(directory, 'elements', `${first}.md`))
      await fs.writeFile(path.join(directory, 'elements', 'recovered.focus.md'), unit('recovered.focus', 'project.root', 'Recovered Browser Target'))
      await expect(panel.getByText('Valid', { exact: true })).toBeVisible()
      await expect(panel.getByText(/containment cycle/i)).toHaveCount(0)
      await expect(page.getByText('Recovered Browser Target', { exact: true }).first()).toBeVisible()
      await expect(page.locator('body')).toHaveAttribute('data-live-repair', 'same-document')
    } finally {
      await fs.rm(directory, { recursive: true, force: true })
      await fs.rm(staged, { recursive: true, force: true })
      if (kind === 'candidate') await fs.rename(backup, directory)
      await expect.poll(async () => (await snapshot(request)).snapshotHash).toBe(before.snapshotHash)
    }
  })
}

test('structural exports use the selected source and complete authored boundary', async ({ page, request }) => {
  test.setTimeout(65000)
  const file = path.join(modelRoot, 'candidate/views/candidate-exports.md')
  const before = await snapshot(request)
  await fs.writeFile(file, `---
entity: authored-view
identity: candidate.exports
include: [perspective.browser]
exclude: [capability.peer]
title: Candidate Export Boundary
---
`)
  const diagramUrl = '/view/full-model/?model=candidate&view=candidate.exports&mode=diff-only&focus=capability.drill'
  try {
    await expect.poll(async () => (await snapshot(request)).snapshotHash).not.toBe(before.snapshotHash)
    const current = await snapshot(request)
    for (const format of [...formats, 'tree']) {
      await page.goto(`/view/full-model/${format}?model=candidate&view=candidate.exports&mode=diff-only&focus=capability.drill`)
      const contents = page.locator('pre').first()
      await expect(contents).toContainText('New Candidate Capability')
      await expect(contents).toContainText('Leaf Capability')
      await expect(contents).not.toContainText(/Assistant Capability|Peer Capability|Long Contract/)
    }

    // The same snapshot has three valid but different sources, so a hash-only test would miss this bug.
    const project = current.nativeModel.projectId
    for (const [model, included, excluded] of [
      ['semantic-model', 'Assistant Capability', 'New Candidate Capability'],
      ['candidate', 'New Candidate Capability', 'Assistant Capability'],
      ['change:browser-change', 'Added Parent Capability', 'New Candidate Capability'],
    ] as const) {
      const params = new URLSearchParams({ project, model, view: 'full-model', format: 'tree' })
      const response = await request.get(`/__xirang/export?${params}`)
      expect(response.ok()).toBe(true)
      expect(response.headers()[snapshotHeader]).toBe(current.snapshotHash)
      const tree = JSON.stringify((await response.json()).tree)
      expect(tree).toContain(included)
      expect(tree).not.toContain(excluded)
      expect(tree).toContain('Long Contract')
    }

    await page.addInitScript(() => {
      window.open = url => {
        document.body.dataset.drawioUrl = String(url)
        return null
      }
    })
    await page.goto(diagramUrl)
    await expect(page.getByLabel('View Selection')).toHaveValue('candidate.exports')
    await page.getByRole('button', { name: 'Export', exact: true }).click()
    await page.getByRole('menuitem', { name: 'Export to Draw.io' }).click()
    await expect(page.locator('body')).toHaveAttribute('data-drawio-url', /^https:/)
    const xml = decodeDrawio(new URL((await page.locator('body').getAttribute('data-drawio-url'))!))
    expect(xml).toContain('New Candidate Capability')
    expect(xml).toContain('Leaf Capability')
    expect(xml).not.toMatch(/Assistant Capability|Peer Capability|Long Contract/)
  } finally {
    await fs.rm(file, { force: true })
    await expect.poll(async () => (await snapshot(request)).snapshotHash).toBe(before.snapshotHash)
  }
})
