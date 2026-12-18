import type { ElementDeclaration } from '../../core/model/types.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { requireElementIdentities } from './element-lookup.js';
import { invalidArgument } from './failure.js';
import { readValidArchitecture } from './reader.js';

export interface ArchQueryOptions {
  contract?: boolean;
}

export interface QueryContractSection {
  title: string;
  body: string;
  acceptanceCases: Array<{ title: string; body: string }>;
}

export interface QueryContract {
  /** The Element Kind requires a Contract. */
  required: boolean;
  /** The Element's own unit carries a Contract. */
  present: boolean;
  sectionCount: number;
  /** The Contract body is part of this result. */
  included: boolean;
  sections?: QueryContractSection[];
}

export interface QueryElement extends ElementDeclaration {
  entity: 'element';
  contract: QueryContract;
}

export interface ArchQueryResult {
  elements: Record<string, QueryElement>;
  notIncluded: ['hierarchy', 'relationships', 'references'];
}

export async function queryArchitecture(
  projectRoot: string,
  elementIds: string[],
  options: ArchQueryOptions = {},
): Promise<ArchQueryResult> {
  const requestedIds = [...new Set(elementIds)].sort(compareCodePoints);
  if (requestedIds.length === 0) {
    throw invalidArgument('element-ids', 'At least one Element identity is required');
  }

  const model = await readValidArchitecture(projectRoot, new Set(requestedIds));
  requireElementIdentities([model], requestedIds);

  const modelElements = new Map(
    model.elements.map(element => [element.declaration.identity, element]),
  );
  const kinds = new Map(model.elementKinds.map(kind => [kind.identity, kind]));
  const elements = Object.fromEntries(requestedIds.map(identity => {
    const { declaration, sections } = modelElements.get(identity)!;
    const result: QueryElement = {
      entity: 'element',
      identity: declaration.identity,
      kind: declaration.kind,
      parent: declaration.parent,
      title: declaration.title,
      definition: declaration.definition,
      contract: {
        required: kinds.get(declaration.kind)?.contract === 'required',
        present: sections.length > 0,
        sectionCount: sections.length,
        included: options.contract === true,
        ...(options.contract ? {
          sections: sections.map(section => ({
            title: section.name,
            body: section.body,
            acceptanceCases: section.acceptanceCases.map(item => ({ title: item.name, body: item.body })),
          })),
        } : {}),
      },
    };
    return [identity, result];
  }));

  return { elements, notIncluded: ['hierarchy', 'relationships', 'references'] };
}

function indented(text: string, indentation: string): string[] {
  return text.split('\n').map(line => (line === '' ? '' : `${indentation}${line}`));
}

function contractSummary(contract: QueryContract): string {
  const parts = [
    contract.required ? 'required' : 'optional',
    contract.present ? 'present' : 'absent',
    `${contract.sectionCount} ${contract.sectionCount === 1 ? 'section' : 'sections'}`,
  ];
  return parts.join(', ') + (contract.included ? '' : ' (not included; add --contract)');
}

export function formatArchitectureQueryText(result: ArchQueryResult): string {
  const blocks = Object.values(result.elements).map(element => {
    const lines = [
      `# element ${element.identity}`,
      `kind: ${element.kind}`,
      `parent: ${element.parent ?? '(none)'}`,
      `title: ${element.title}`,
      ...(element.definition.includes('\n')
        ? ['definition:', ...indented(element.definition, '  ')]
        : [`definition: ${element.definition}`]),
      `contract: ${contractSummary(element.contract)}`,
    ];
    for (const section of element.contract.sections ?? []) {
      lines.push('', `### Section: ${section.title}`, '', ...indented(section.body, ''));
      for (const acceptanceCase of section.acceptanceCases) {
        lines.push('', `#### Acceptance Case: ${acceptanceCase.title}`, '', ...indented(acceptanceCase.body, ''));
      }
    }
    lines.push(`not included: ${result.notIncluded.join(', ')} (read them with xirang arch impact)`);
    return lines.join('\n');
  });
  return blocks.join('\n\n');
}
