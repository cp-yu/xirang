import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { compareCodePoints } from '../../utils/stable-order.js';
import {
  atSource,
  DIAGNOSTIC_CONTRACT,
  DIAGNOSTIC_UNIT,
  IDENTITY_PATTERN,
  identityLabel,
  type ModelDiagnostic,
  type SemanticModel,
} from './types.js';

const markdown = unified().use(remarkParse).use(remarkGfm);
const prefix = 'element:';

interface ElementReference {
  source: string;
  target: string;
  section?: string;
}

function collectTargets(body: string, targets: Set<string>): void {
  if (!body.includes('](')) return;
  const tree = markdown.parse(body);
  const visit = (node: typeof tree.children[number]): void => {
    if (node.type === 'heading') return;
    if (node.type === 'link') {
      // Autolinks are also link nodes, but have no authored bracketed label.
      const start = node.position?.start.offset;
      if (start === undefined || body[start] !== '[' || !node.url.startsWith(prefix)) return;
      const identity = node.url.slice(prefix.length);
      if (IDENTITY_PATTERN.test(identity)) targets.add(identity);
    } else if ('children' in node) node.children.forEach(visit);
  };
  tree.children.forEach(visit);
}

/** Keep unresolved targets: deletion planning needs the surviving sources too. */
export function elementReferences(model: SemanticModel): ElementReference[] {
  const references: ElementReference[] = [];
  for (const { declaration, sections } of model.elements) {
    const source = declaration.identity;
    const targets = new Set<string>();
    collectTargets(declaration.definition, targets);
    for (const target of targets) references.push({ source, target });
    for (const section of sections) {
      targets.clear();
      collectTargets(section.body, targets);
      for (const item of section.acceptanceCases) collectTargets(item.body, targets);
      for (const target of targets) references.push({ source, target, section: section.name });
    }
  }
  return references.sort((a, b) => compareCodePoints(a.target, b.target)
    || compareCodePoints(a.source, b.source) || compareCodePoints(a.section ?? '', b.section ?? ''));
}

export function referenceLocation(section?: string): string {
  return section === undefined ? 'Definition' : `Section: ${section}`;
}

export function checkElementReferences(
  model: SemanticModel,
  diagnostics: ModelDiagnostic[],
  omitted: (entity: 'element-declaration', identity: string) => boolean,
): void {
  const identities = new Set(model.elements.map(element => element.declaration.identity));
  for (const { source, target, section } of elementReferences(model)) {
    if (identities.has(target) || omitted('element-declaration', target)) continue;
    const issue: ModelDiagnostic = {
      level: 'ERROR', code: 'UNRESOLVED_ELEMENT_REFERENCE', path: '',
      entity: 'element-declaration', identity: source,
      message: `Element ${identityLabel(source)} (${referenceLocation(section)}) references missing Element ${target}.`,
    };
    if (section === undefined) atSource(issue, 'definition');
    else {
      issue[DIAGNOSTIC_UNIT] = { entity: 'section', identity: `${source}#${section}` };
      issue[DIAGNOSTIC_CONTRACT] = { business: false, section };
    }
    diagnostics.push(issue);
  }
}
