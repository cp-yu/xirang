import { Command, Option } from 'commander';
import type { ElementDeclaration, SemanticModel } from '../../core/model/types.js';
import {
  PROJECT_CONFIG_FUNCTIONAL_DEFAULTS,
  readProjectConfig,
} from '../../core/project-config.js';
import { cliLiteral } from '../../utils/cli-text.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { requireElementIdentities } from './element-lookup.js';
import { numberOption, query } from './reader.js';

export interface OutlineElement {
  identity: string;
  parent: string | null;
  depth: number;
  definition: string;
  hiddenDescendants: number;
}

export interface OutlineSelection {
  root: string | null;
  depth: number;
  shown: number;
  total: number;
  ancestors: string[];
}

function projectBranch(
  model: SemanticModel,
  root: ElementDeclaration | undefined,
  maxDepth: number,
): { elements: OutlineElement[]; depth: number; total: number } {
  const elements: OutlineElement[] = [];
  if (root === undefined) return { elements, depth: 0, total: 0 };

  const childrenOf = new Map<string, ElementDeclaration[]>();
  for (const { declaration } of model.elements) {
    if (declaration.parent === null) continue;
    const siblings = childrenOf.get(declaration.parent);
    if (siblings) siblings.push(declaration);
    else childrenOf.set(declaration.parent, [declaration]);
  }

  let depth = 0;
  let total = 0;
  const stack = [{ declaration: root, depth: 0 }];
  while (stack.length > 0) {
    const { declaration, depth: nodeDepth } = stack.pop()!;
    const { identity, parent, definition } = declaration;
    total += 1;
    if (nodeDepth > maxDepth) {
      // In preorder, a hidden subtree immediately follows its last visible ancestor.
      elements.at(-1)!.hiddenDescendants += 1;
    } else {
      elements.push({ identity, parent, depth: nodeDepth, definition, hiddenDescendants: 0 });
      depth = Math.max(depth, nodeDepth);
    }
    const children = childrenOf.get(identity);
    if (!children) continue;
    // Hidden descendants contribute only to the count, not the displayed order.
    if (nodeDepth < maxDepth) children.sort((left, right) => compareCodePoints(left.identity, right.identity));
    for (let index = children.length - 1; index >= 0; index -= 1) {
      stack.push({ declaration: children[index], depth: nodeDepth + 1 });
    }
  }
  return { elements, depth, total };
}

export function registerOutline(group: Command): void {
  const command = group.command('show-outline [identity]')
    .description('Show a branch with its ancestor chain and Definitions. Include the Contract only when starting at the Project Root.')
    .option('--depth <n>', 'Non-negative descendant depth from the starting Element (default: model.outline.depth, normally 2).')
    .addOption(new Option('--all-descendants', 'Show every descendant instead of limiting depth.').conflicts('depth'))
    .addOption(new Option('--format <format>', 'Outline format.').choices(['text', 'markdown']).default('text'));
  query(command, (model, [identity], options) => {
    const configured = readProjectConfig(process.cwd())?.model?.outline.depth ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.model.outline.depth;
    const max = options.allDescendants ? Infinity : options.depth === undefined ? configured : numberOption('--depth', options.depth);
    if (identity !== undefined) requireElementIdentities([model], [identity]);
    const byId = new Map(model.elements.map(e => [e.declaration.identity, e]));
    const root = identity === undefined ? model.elements.find(e => e.declaration.parent === null) : byId.get(identity);
    const ancestors: string[] = [];
    for (let current = root; current; current = current.declaration.parent === null ? undefined : byId.get(current.declaration.parent)) {
      ancestors.push(current.declaration.identity);
    }
    const { elements, depth, total } = projectBranch(model, root?.declaration, max);
    const selection: OutlineSelection = { root: root?.declaration.identity ?? null, ancestors: ancestors.reverse(), depth, total, shown: elements.length };
    return { selection, elements,
      ...(root?.declaration.parent === null && { rootContract: { sections: root.sections.map(({ name, body }) => ({ title: name, body })) } }),
      counts: { elements: model.elements.length, relationships: model.relationships.length, relationshipKinds: model.relationshipKinds.length } };
  }, ({ selection, elements, counts, rootContract }) => [
    `Outline: ${selection.root === null ? '(none)' : cliLiteral(selection.root)}; ancestors: ${selection.ancestors.join(' > ') || '(none)'}`,
    `depth 0-${selection.depth}, ${selection.shown}/${selection.total} shown; model counts: Elements=${counts.elements}, Relationships=${counts.relationships}, Relationship Kinds=${counts.relationshipKinds}; (+N) = hidden descendants`,
    ...renderTree(elements),
    ...(rootContract ? ['', command.opts().format === 'markdown' ? '## Project Root Contract' : '[root contract]',
      ...rootContract.sections.map(s => `\n### Section: ${s.title}\n\n${s.body}`)] : []),
  ].join('\n'));
}

function renderTree(elements: OutlineElement[]): string[] {
  const lines: string[] = [];
  for (const element of elements) {
    const indentation = '  '.repeat(element.depth);
    const hidden = element.hiddenDescendants > 0 ? ` (+${element.hiddenDescendants})` : '';
    lines.push(`${indentation}- ${element.identity}${hidden}`);
    for (const line of element.definition.split('\n')) {
      lines.push(line === '' ? '' : `${indentation}  ${line}`);
    }
  }
  return lines;
}
