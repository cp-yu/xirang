import { cliLiteral } from '../../utils/cli-text.js';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { artifactRepair, formatArtifactRepair, invalidUtf8Line, type ArtifactRepair } from '../artifact-repair.js';
import { IDENTITY_PATTERN } from '../model/types.js';

export interface TaskStructureIssue {
  code: 'TASKS_FORMAT_UNSUPPORTED' | 'TASKS_GOALS_MISSING' | 'GOAL_MALFORMED' | 'CORRECTION_MALFORMED'
    | 'GOAL_REFERENCE_MISSING' | 'TASKS_CONTRACT_UNRESOLVED' | 'GOAL_VERIFICATION_MISSING' | 'TASK_DISPOSITION_INVALID';
  message: string;
  line: number;
  identity?: string;
  level: 'error';
  repair?: ArtifactRepair;
}

interface Checkbox {
  line: number;
  state: 'pending' | 'completed' | 'skipped';
  skip?: string;
}

interface Task extends Checkbox {
  id: string;
  subtasks: Checkbox[];
}

export interface TaskStructureValidation {
  valid: boolean;
  issues: TaskStructureIssue[];
  goals: Task[];
  requiredCorrections: Task[];
  /** Contract Sections covered by non-skipped implementation goals. */
  references: ReadonlySet<string>;
}

const GOAL_SECTION = /^##\s+Goals(?::\s+(none))?\s*$/;
const CORRECTIONS_SECTION = /^##\s+Required Corrections\s*$/;
const TASK_ITEM = /^\s*-\s+\[([ xX-])\]\s+([GR](?:0|[1-9]\d*)):\s*([\s\S]*)$/;
const RETIRED_CLASSIFICATION = /^\[(?:code_fix|artifact_fix)\]/;
const SUBTASK_ITEM = /^\s+-\s+\[([ xX-])\]\s+([\s\S]*)$/;
const PLAN_FIELD = /^\s+-\s+(Proposal|Design):/;
const CONTRACT_FIELD = /^\s+-\s+Contract:\s*`([^`]+)`\s*\/\s*Section\s+"([^\r\n]+)"\s*$/;
const VERIFY_FIELD = /^\s+-\s+Verify:\s*([\s\S]*)$/;
const SKIP_FIELD = /^\s+-\s+Skip:\s*([\s\S]*)$/;
const markdown = unified().use(remarkParse);
type MarkdownNode = ReturnType<typeof markdown.parse>['children'][number];
type ListItem = Extract<MarkdownNode, { type: 'list' }>['children'][number];

function* leaves(node: MarkdownNode): Iterable<MarkdownNode> {
  if ('children' in node) {
    for (const child of node.children) yield* leaves(child);
  } else yield node;
}

function checkbox(mark: string, line: number): Checkbox {
  return { line, state: mark === ' ' ? 'pending' : mark === '-' ? 'skipped' : 'completed' };
}

/** Undefined means an omitted source may own this Section. */
export type TaskSectionLookup = (element: string, section: string) => boolean | undefined;

export function validateTaskStructure(input: string | Buffer, hasSection?: TaskSectionLookup): TaskStructureValidation {
  const issues: TaskStructureIssue[] = [];
  const references = new Set<string>();
  const goals: Task[] = [];
  const requiredCorrections: Task[] = [];
  const ids = new Set<string>();

  const damaged = Buffer.isBuffer(input) ? invalidUtf8Line(input) : undefined;
  const content = damaged ? '' : input.toString('utf8');
  const lines = content.split(/\r\n?|\n/);

  function invalid(line: number, message: string, code: TaskStructureIssue['code'] = 'TASKS_FORMAT_UNSUPPORTED') {
    const repair = artifactRepair('tasks.md');
    issues.push({ level: 'error', code, message, line, repair });
  }

  if (damaged) {
    invalid(damaged.line, 'The task checklist is not valid UTF-8.');
    return { valid: false, issues, goals, requiredCorrections, references };
  }

  // Only a real list item can introduce a task or field. Preserve wrapped paragraphs,
  // but never read a fenced example or a sibling field as part of that paragraph.
  function paragraph(item: ListItem, parentId?: string): string {
    const first = item.children[0];
    if (first?.type !== 'paragraph') return '';
    const start = item.position!.start;
    // A lazy continuation can hide a field even inside formatting. Check the
    // marker’s source range, not other text sharing a line with code or HTML.
    for (const node of leaves(first)) {
      if (node.type !== 'text') continue;
      const { start: from, end } = node.position!;
      for (let line = Math.max(start.line + 1, from.line); line <= end.line; line++) {
        const marker = /^(\s*)(?:[-+*]|\d{1,9}[.)])\s+(?:\[[ xX-]\]|(?:Proposal|Design|Contract|Verify|Skip):)/.exec(lines[line - 1]);
        if (!marker) continue;
        const column = marker[1].length + 1;
        if ((line === from.line && column < from.column) || (line === end.line && column >= end.column)) continue;
        invalid(line, `${parentId ?? `Task on line ${start.line}`}: Misindented task or field in a paragraph.`);
      }
    }
    return content.slice(start.offset! - start.column + 1, first.position!.end.offset);
  }

  // Syntax was checked against the source. Strip its literal prefix only
  // from the first leaf, then judge decoded values in the original paragraph:
  // entities and wrapped indentation change lengths, and parsing a standalone
  // suffix can turn an inline comment plus the following text into one block.
  function hasMarkdownContent(item: ListItem, kind: 'task' | 'subtask' | 'field'): boolean {
    const first = item.children[0];
    const prefix = kind === 'subtask' ? /^\[[ xX-]\]/ : /^[^:]*:/;
    for (const node of leaves(first)) {
      if (node.type === 'text') {
        const body = node.position!.start.offset === first.position!.start.offset
          ? node.value.replace(prefix, '') : node.value;
        if (body.trim()) return true;
      }
      if (node.type === 'inlineCode' && node.value.trim()) return true;
      if ((node.type === 'image' || node.type === 'imageReference') && node.alt?.trim()) return true;
    }
    return false;
  }

  function* children(item: ListItem, id: string) {
    for (const block of item.children.slice(1)) {
      if (block.type === 'list') yield* block.children;
      else invalid(block.position!.start.line, `${id}: Unexpected block under a task or field.`);
    }
  }

  function checkReference({ id, state }: Task, line: number, element: string, section: string) {
    const identity = `${element}#${section}`;
    if (!IDENTITY_PATTERN.test(element) || !section) {
      invalid(line, `Task ${cliLiteral(id)} has an invalid Contract reference ${cliLiteral(identity)}.`, 'TASKS_CONTRACT_UNRESOLVED');
    } else if (state === 'skipped') {
      return; // Historical references neither require a live Section nor cover one.
    } else if (hasSection?.(element, section) === false) {
      issues.push({
        level: 'error', code: 'TASKS_CONTRACT_UNRESOLVED', line, identity,
        message: `Task ${cliLiteral(id)} references unknown Section ${cliLiteral(identity)} in the Expected and current Semantic Models.`,
      });
    } else if (id.startsWith('G')) references.add(identity);
  }

  function readSkip(owner: Checkbox, reason: string, item: ListItem, id: string) {
    if (owner.state !== 'skipped' || owner.skip || !hasMarkdownContent(item, 'field')) {
      invalid(item.position!.start.line, `Task ${cliLiteral(id)} needs a skipped checkbox and a single non-empty reason for a \`Skip\` field.`, 'TASK_DISPOSITION_INVALID');
    } else owner.skip = reason;
  }

  function parseSubtask(item: ListItem, task: Task, mark: string) {
    const { id } = task;
    const child = checkbox(mark, item.position!.start.line);
    task.subtasks.push(child);
    if (child.state === 'pending' && task.state !== 'pending') {
      invalid(child.line, `${id}: A closed parent cannot have a pending subtask.`, 'TASK_DISPOSITION_INVALID');
    }
    for (const nested of children(item, id)) {
      const reason = paragraph(nested, id).match(SKIP_FIELD);
      const line = nested.position!.start.line;
      if (reason) readSkip(child, reason[1], nested, id);
      else invalid(line, `${id}: Only Skip may be nested under a subtask.`);
      if (nested.children.length > 1) invalid(nested.children[1].position!.start.line, `${id}: Unexpected nesting under a subtask field.`);
    }
  }

  function parseTask(item: ListItem, goal: boolean) {
    const line = item.position!.start.line;
    const match = paragraph(item).match(TASK_ITEM);
    const prefix = goal ? 'G' : 'R';
    if (!match || !match[2].startsWith(prefix) || !hasMarkdownContent(item, 'task')) {
      invalid(line, `Use a checkbox with ${prefix}<n>: (decimal number without leading zeros) and a non-empty description.`, goal ? 'GOAL_MALFORMED' : 'CORRECTION_MALFORMED');
      return;
    }
    const [, mark, id] = match;
    if (!goal && RETIRED_CLASSIFICATION.test(match[3])) {
      invalid(line, `${id}: Correction classifications are not supported.`, 'CORRECTION_MALFORMED');
    }
    if (ids.has(id)) invalid(line, `Duplicate task identity ${cliLiteral(id)}.`, goal ? 'GOAL_MALFORMED' : 'CORRECTION_MALFORMED');
    ids.add(id);
    const task: Task = { ...checkbox(mark, line), id, subtasks: [] };
    (goal ? goals : requiredCorrections).push(task);
    let hasReference = false;
    let hasVerify = false;
    for (const field of children(item, id)) {
      const at = field.position!.start.line;
      const text = paragraph(field, id);
      const subtask = text.match(SUBTASK_ITEM);
      const plan = text.match(PLAN_FIELD);
      const contract = text.match(CONTRACT_FIELD);
      const verify = text.match(VERIFY_FIELD);
      const skip = text.match(SKIP_FIELD);
      if (subtask && hasMarkdownContent(field, 'subtask') && !RETIRED_CLASSIFICATION.test(subtask[2])) {
        parseSubtask(field, task, subtask[1]);
        continue;
      }
      if (plan) {
        if (hasMarkdownContent(field, 'field')) hasReference = true;
        else invalid(at, `${id}: Expected a non-empty ${plan[1]} reference.`);
      } else if (contract) {
        hasReference = true;
        checkReference(task, at, contract[1], contract[2].trim());
      } else if (verify && !hasVerify && hasMarkdownContent(field, 'field')) {
        hasVerify = true;
      } else if (skip) {
        readSkip(task, skip[1], field, id);
      } else invalid(at, `${id}: Invalid or duplicate field or empty subtask.`);
      if (field.children.length > 1) invalid(field.children[1].position!.start.line, `${id}: Unexpected nesting under a field.`);
    }
    if (goal && !hasReference) invalid(line, `Goal ${id} must include a Proposal, Design or Contract reference.`, 'GOAL_REFERENCE_MISSING');
    if (goal && !hasVerify) invalid(line, `Goal ${id} must state a verification direction.`, 'GOAL_VERIFICATION_MISSING');
    if (task.state === 'skipped' && !task.skip) invalid(line, `${id}: Missing Skip reason.`, 'TASK_DISPOSITION_INVALID');
    for (const child of task.subtasks) {
      if (child.state !== 'skipped') continue;
      child.skip ??= task.skip;
      if (!child.skip) invalid(child.line, `${id}: Missing subtask Skip reason.`, 'TASK_DISPOSITION_INVALID');
    }
  }

  const blocks = markdown.parse(content).children;
  const firstLine = blocks[0]?.position?.start.line ?? 1;
  const declaration = blocks[0]?.type === 'heading' && lines[firstLine - 1].match(GOAL_SECTION);
  if (!declaration) {
    invalid(firstLine, 'Task content appears before a `## Goals` or `## Goals: none` heading.');
  } else {
    const noGoals = declaration[1] === 'none';
    let correctionsLine: number | undefined;
    for (const block of blocks.slice(1)) {
      const line = block.position!.start.line;
      if (block.type === 'heading') {
        if (correctionsLine || !CORRECTIONS_SECTION.test(lines[line - 1])) {
          invalid(line, 'Only one ## Required Corrections section may follow the Goals declaration.');
          break;
        }
        correctionsLine = line;
      } else if (block.type === 'list') {
        if (noGoals && !correctionsLine) {
          invalid(line, 'A task list cannot appear under ## Goals: none.');
          continue;
        }
        for (const item of block.children) parseTask(item, !correctionsLine);
      } else invalid(line, 'Unexpected content outside a task list.');
    }
    if (!noGoals && !goals.length) invalid(firstLine, 'The ## Goals section must contain at least one goal.', 'TASKS_GOALS_MISSING');
    if (correctionsLine && !requiredCorrections.length) invalid(correctionsLine, 'Expected at least one Required Correction.', 'CORRECTION_MALFORMED');
  }
  return { valid: !issues.length, issues, goals, requiredCorrections, references };
}

export function formatTaskIssue(issue: TaskStructureIssue): string {
  const message = `tasks.md:${issue.line}: ${issue.message}`;
  return issue.repair ? `${message}\n${formatArtifactRepair(issue.repair)}` : message;
}

export function reviewTaskIssues(content: string | Buffer, { earlyGoals, hasSection }: {
  earlyGoals?: readonly string[]; hasSection?: TaskSectionLookup;
} = {}): string[] {
  const tasks = validateTaskStructure(content, hasSection);
  if (!tasks.valid) return tasks.issues.map(formatTaskIssue);
  if (!earlyGoals) return [];
  if (!earlyGoals.length) return ['tasks.md: Select at least one goal.'];
  const issues: string[] = [];
  for (const id of earlyGoals) {
    const goal = tasks.goals.find(task => task.id === id);
    if (!goal) issues.push(`tasks.md: Selected goal ${id} does not exist.`);
    else if (goal.state !== 'completed') issues.push(`tasks.md:${goal.line}: Selected goal ${id} must be [x].`);
  }
  return issues;
}
