import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { promises as fs } from 'fs';
import path from 'path';
import { compileChange } from '../../src/core/change-compiler.js';
import { minimalModel, writeProjectModel } from '../helpers/model-fixture.js';
import { Validator } from '../../src/core/validation/validator.js';

/** Section deltas live in the change's `elements/` partition. */
async function writeDeltaUnit(changeDir: string, body: string, identity = 'test-spec'): Promise<void> {
  const elements = path.join(changeDir, 'elements');
  await fs.mkdir(elements, { recursive: true });
  await fs.writeFile(
    path.join(elements, `${identity}.md`),
    `---\noperation: MODIFIED\nentity: element-declaration\nidentity: ${identity}\nkind: capability\nparent: root\ntitle: T\ndefinition: S\n---\n\n${body}`,
  );
}

describe('Validator', () => {
  const testDir = path.join(process.cwd(), 'test-validation-tmp');
  
  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  describe('validateChangeDeltaSpecs with metadata', () => {
    it('should validate section with metadata before SHALL/MUST text', async () => {
      const changeDir = path.join(testDir, 'test-change');

      const deltaSpec = `## ADDED Sections

### Section: Circuit Breaker State Management SHALL be implemented
**ID**: REQ-CB-001
**Priority**: P1 (High)

The system MUST implement a circuit breaker with three states.

#### Normal operation
**Given** the circuit breaker is in CLOSED state
**When** a request is made
**Then** the request is executed normally`;

      await writeDeltaUnit(changeDir, deltaSpec);

      const validator = new Validator(true);
      const report = await validator.validateChangeDeltaSpecs(changeDir);

      expect(report.valid).toBe(true);
      expect(report.summary.errors).toBe(0);
    });

    it('should validate section with SHALL in text but not in header', async () => {
      const changeDir = path.join(testDir, 'test-change-2');

      const deltaSpec = `## ADDED Sections

### Section: Error Handling
**ID**: REQ-ERR-001
**Priority**: P2

The system SHALL handle all errors gracefully.

#### Error occurs
**Given** an error condition
**When** an error occurs
**Then** the error is logged and user is notified`;

      await writeDeltaUnit(changeDir, deltaSpec);

      const validator = new Validator(true);
      const report = await validator.validateChangeDeltaSpecs(changeDir);

      expect(report.valid).toBe(true);
      expect(report.summary.errors).toBe(0);
    });

    it('should handle sections without metadata fields', async () => {
      const changeDir = path.join(testDir, 'test-change-4');

      const deltaSpec = `## ADDED Sections

### Section: Simple Feature
The system SHALL implement this feature.

#### Basic usage
**Given** a condition
**When** an action occurs
**Then** a result happens`;

      await writeDeltaUnit(changeDir, deltaSpec);

      const validator = new Validator(true);
      const report = await validator.validateChangeDeltaSpecs(changeDir);

      expect(report.valid).toBe(true);
      expect(report.summary.errors).toBe(0);
    });

    it('should treat delta headers case-insensitively', async () => {
      const changeDir = path.join(testDir, 'test-change-mixed-case');

      const deltaSpec = `## Added Sections

### Section: Mixed Case Handling
The system MUST support mixed case delta headers.

#### Case insensitive parsing
**Given** a delta file with mixed case headers
**When** validation runs
**Then** the delta is detected`;

      await writeDeltaUnit(changeDir, deltaSpec);

      const validator = new Validator(true);
      const report = await validator.validateChangeDeltaSpecs(changeDir);

      expect(report.valid).toBe(true);
      expect(report.summary.errors).toBe(0);
      expect(report.summary.warnings).toBe(0);
      expect(report.summary.info).toBe(0);
    });

    it('should accept a MODIFIED Section with example headings without rewriting the unit', async () => {
      const projectRoot = path.join(testDir, 'unlabeled-project');
      const changeDir = path.join(projectRoot, '.xirang', 'changes', 'modified-with-examples');
      const content = `## MODIFIED Sections

### Section: Label Validation
The system SHALL validate labels.

#### 场景
- **WHEN** action
- **THEN** result`;
      await writeDeltaUnit(changeDir, content);
      const unitPath = path.join(changeDir, 'elements', 'test-spec.md');
      const before = await fs.readFile(unitPath, 'utf-8');

      const report = await new Validator(false).validateChangeDeltaSpecs(changeDir);

      expect(report.valid).toBe(true);
      expect(report.issues.filter(i => i.level === 'ERROR')).toHaveLength(0);
      expect(await fs.readFile(unitPath, 'utf-8')).toBe(before);
    });
  });

  describe('section reader fidelity (CRLF, fence)', () => {
    async function compileSectionDelta(name: string, delta: string) {
      await writeProjectModel(testDir, minimalModel({ elements: [{ identity: 'test-spec' }] }));
      await writeDeltaUnit(path.join(testDir, '.xirang', 'changes', name), delta);
      return compileChange(testDir, name);
    }

    it('CRLF multi-line and fence behavior matches LF', async () => {
      const lf = `## ADDED Sections

### Section: CRLF parity
Line one of the body
continues with SHALL on line two.

\`\`\`markdown
#### fenced
- **WHEN** example
- **THEN** ignored
\`\`\`

#### Real
- **WHEN** real
- **THEN** counts`;
      const lfReport = await compileSectionDelta('fidelity-lf', lf);
      expect(lfReport.valid).toBe(true);
      for (const eol of ['\r\n', '\r']) {
        const report = await compileSectionDelta('fidelity-other-eol', lf.replace(/\n/g, eol));
        expect(report.valid).toBe(true);
        expect(report.target).toEqual(lfReport.target);
      }
    });
  });

});
