import { DIAGNOSTIC_CONTRACT, DIAGNOSTIC_UNIT, type ModelDiagnostic, type ModelElement, type Section } from './types.js';

export const BUSINESS_SPECIFICATION_SECTIONS = [
  'Scope and Non-goals',
  'Business Logic',
  'Edge Cases and Exception Handling',
  'Key Acceptance Cases',
] as const;

export const BUSINESS_CONTRACT_TEMPLATE = `## Specification\n\n${BUSINESS_SPECIFICATION_SECTIONS
  .map(name => `### Section: ${name}\nThe system SHALL describe the applicable behavior.`).join('\n\n')}\n\n#### Acceptance Case: Observable result\nThe documented result is observed.`;

const STRUCTURE_GUIDANCE = `Use the minimal Contract structure in .xirang/references/model/business-specification.md:\n${BUSINESS_CONTRACT_TEMPLATE}`;

export function validateBusinessSpecification(element: ModelElement, mayOmitSection: (title: string) => boolean = () => false): ModelDiagnostic[] {
  const diagnostics: ModelDiagnostic[] = [];
  const add = (code: string, message: string, target: Section | string, caseIndex?: number): void => {
    const section = typeof target === 'string' ? target : target.name;
    const occurrence = typeof target === 'string' ? undefined : element.sections
      .slice(0, element.sections.indexOf(target)).filter(item => item.name === section).length;
    diagnostics.push({
      level: 'ERROR', code, path: '', message,
      identity: element.declaration.identity, entity: 'element-declaration',
      [DIAGNOSTIC_CONTRACT]: { business: true, section, occurrence, caseIndex },
      [DIAGNOSTIC_UNIT]: { entity: 'section', identity: `${element.declaration.identity}#${section}` },
    });
  };
  const sections = new Map(element.sections.map(section => [section.name, section]));
  for (const name of BUSINESS_SPECIFICATION_SECTIONS) {
    const section = sections.get(name);
    if (!section) {
      if (mayOmitSection(name)) continue;
      add('MISSING_BUSINESS_SECTION', `Business Contract ${element.declaration.identity} requires Section "${name}". ${STRUCTURE_GUIDANCE}`, name);
    } else if (!section.body.trim()) {
      add('EMPTY_BUSINESS_SECTION', `Business Section "${name}" must have a non-empty body`, section);
    }
  }
  for (const section of element.sections) {
    if (section.name !== 'Key Acceptance Cases') {
      if (section.acceptanceCases.length) {
        add('MISPLACED_ACCEPTANCE_CASE', `Section "${section.name}" must place Acceptance Cases in "Key Acceptance Cases"`, section, 0);
      }
      continue;
    }
    if (!section.acceptanceCases.length) {
      add('MISSING_KEY_ACCEPTANCE_CASE', 'Section "Key Acceptance Cases" requires at least one Acceptance Case', section);
    }
    for (const [index, acceptanceCase] of section.acceptanceCases.entries()) {
      if (!acceptanceCase.body.trim()) {
        add('EMPTY_KEY_ACCEPTANCE_CASE', `Acceptance Case "${acceptanceCase.name}" must have a non-empty body`, section, index);
      }
    }
  }
  return diagnostics;
}
