import { promises as fs } from 'node:fs';
import path from 'node:path';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { loadChangeArtifactsDefinition } from '../artifact-graph/definition.js';
import { artifactRepair, formatArtifactRepair, type ArtifactRepair } from '../artifact-repair.js';
import { IDENTITY_PATTERN } from '../model/types.js';
import { loadArtifactReference } from '../templates/fragments/artifact-references.js';

export interface TaskStructureIssue {
  code: 'unsupported-task-format' | 'missing-goals' | 'malformed-goal' | 'malformed-correction'
    | 'missing-goal-contract' | 'unknown-goal-contract' | 'missing-goal-verification' | 'invalid-disposition';
  message: string;
  line: number;
  identity?: string;
  severity: 'error';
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
  references: ReadonlySet<string>;
}

const GOAL_SECTION = /^##\s+Goals\s*$/;
const CORRECTIONS_SECTION = /^##\s+Required Corrections\s*$/;
const TASK_ITEM = /^\s*-\s+\[([ xX-])\]\s+([GR](?:0|[1-9]\d*)):\s*([\s\S]*)$/;
const RETIRED_CLASSIFICATION = /^\[(?:code_fix|artifact_fix)\]/;
const SUBTASK_ITEM = /^\s+-\s+\[([ xX-])\]\s+([\s\S]*)$/;
const CONTRACT_FIELD = /^\s+-\s+Contract:\s*`([^`]+)`\s*\/\s*Section\s+"([^\r\n]+)"\s*$/;
const VERIFY_FIELD = /^\s+-\s+Verify:\s*([\s\S]*)$/;
const SKIP_FIELD = /^\s+-\s+Skip:\s*([\s\S]*)$/;
const markdown = unified().use(remarkParse);
type MarkdownNode = ReturnType<typeof markdown.parse>['children'][number];
type ListItem = Extract<MarkdownNode, { type: 'list' }>['children'][number];

function hasMarkdownContent(content: string): boolean {
  const visible = (node: MarkdownNode): boolean => {
    if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'code') return node.value.trim() !== '';
    if (node.type === 'image' || node.type === 'imageReference') return !!node.alt?.trim();
    return 'children' in node && node.children.some(visible);
  };
  return markdown.parse(content).children.some(visible);
}

function checkbox(mark: string, line: number): Checkbox {
  return { line, state: mark === ' ' ? 'pending' : mark === '-' ? 'skipped' : 'completed' };
}

export async function readChangeTasks(changeDir: string): Promise<string | undefined> {
  const file = path.join(changeDir, 'tasks.md');
  try {
    if (!(await fs.lstat(changeDir)).isDirectory() || !(await fs.lstat(file)).isFile()) {
      throw new Error('Expected a regular file inside a real Change directory, not a symbolic link.');
    }
    return await fs.readFile(file, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
}

/** Undefined means an omitted source may own this Section. */
export type TaskSectionLookup = (element: string, section: string) => boolean | undefined;

export function validateTaskStructure(content: string, hasSection?: TaskSectionLookup): TaskStructureValidation {
  const lines = content.split(/\r\n?|\n/);
  const issues: TaskStructureIssue[] = [];
  const references = new Set<string>();
  const goals: Task[] = [];
  const requiredCorrections: Task[] = [];
  const ids = new Set<string>();
  let template: string | undefined;

  function invalid(line: number, message: string, code: TaskStructureIssue['code'] = 'unsupported-task-format') {
    const issue: TaskStructureIssue = { severity: 'error', code, message, line };
    if (content.length) {
      template ??= loadArtifactReference(loadChangeArtifactsDefinition().artifacts.find(a => a.id === 'tasks')!).template;
      issue.repair = artifactRepair(lines[line - 1], template);
    }
    issues.push(issue);
  }

  // Only a real list item can introduce a task or field. Preserve wrapped paragraphs,
  // but never read a fenced example or a sibling field as part of that paragraph.
  function paragraph(item: ListItem, parentId?: string): string {
    const first = item.children[0];
    if (first?.type !== 'paragraph') return '';
    const start = item.position!.start.line;
    const end = first.position!.end.line;
    // A lazy continuation can hide a field. Check the dash itself, not other
    // text sharing its line with a multiline code span or HTML comment.
    for (let line = start + 1; line <= end; line++) {
      const marker = /^(\s*)-\s+(?:\[[ xX-]\]|(?:Contract|Verify|Skip):)/.exec(lines[line - 1]);
      if (!marker) continue;
      const column = marker[1].length + 1;
      if (first.children.some(node => {
        if (node.type !== 'text') return false;
        const { start, end } = node.position!;
        return (start.line < line || (start.line === line && start.column <= column))
          && (end.line > line || (end.line === line && end.column > column));
      })) {
        invalid(line, `${parentId ?? `Task on line ${start}`}: Misindented task or field in a paragraph.`);
      }
    }
    return lines.slice(start - 1, end).map((line, index) => index === 0 ? line : line.trimStart()).join('\n');
  }

  function* children(item: ListItem, id: string) {
    for (const block of item.children.slice(1)) {
      if (block.type === 'list') yield* block.children;
      else invalid(block.position!.start.line, `${id}: Unexpected block under a task or field.`);
    }
  }

  function checkReference(id: string, line: number, element: string, section: string) {
    const identity = `${element}#${section}`;
    if (!IDENTITY_PATTERN.test(element) || !section) {
      invalid(line, `${id}: Invalid Contract reference "${identity}".`, 'unknown-goal-contract');
    } else if (hasSection?.(element, section) === false) {
      issues.push({
        severity: 'error', code: 'unknown-goal-contract', line, identity,
        message: `${id}: Section "${identity}" does not exist in the Expected or Formal Contract.`,
      });
    } else if (id.startsWith('G')) references.add(identity);
  }

  function readSkip(owner: Checkbox, reason: string, line: number, id: string) {
    if (owner.state !== 'skipped' || owner.skip || !hasMarkdownContent(reason)) {
      invalid(line, `${id}: Skip requires a skipped checkbox and a single non-empty reason.`, 'invalid-disposition');
    } else owner.skip = reason;
  }

  function parseSubtask(item: ListItem, task: Task, mark: string) {
    const { id } = task;
    const child = checkbox(mark, item.position!.start.line);
    task.subtasks.push(child);
    if (child.state === 'pending' && task.state !== 'pending') {
      invalid(child.line, `${id}: A closed parent cannot have a pending subtask.`, 'invalid-disposition');
    }
    for (const nested of children(item, id)) {
      const reason = paragraph(nested, id).match(SKIP_FIELD);
      const line = nested.position!.start.line;
      if (reason) readSkip(child, reason[1], line, id);
      else invalid(line, `${id}: Only Skip may be nested under a subtask.`);
      if (nested.children.length > 1) invalid(nested.children[1].position!.start.line, `${id}: Unexpected nesting under a subtask field.`);
    }
  }

  function parseTask(item: ListItem, goal: boolean) {
    const line = item.position!.start.line;
    const match = paragraph(item).match(TASK_ITEM);
    const prefix = goal ? 'G' : 'R';
    if (!match || !match[2].startsWith(prefix) || !hasMarkdownContent(match[3])) {
      invalid(line, `Use a checkbox with ${prefix}<n>: (decimal number without leading zeros) and a non-empty description.`, goal ? 'malformed-goal' : 'malformed-correction');
      return;
    }
    const [, mark, id] = match;
    if (!goal && RETIRED_CLASSIFICATION.test(match[3])) {
      invalid(line, `${id}: Correction classifications are not supported.`, 'malformed-correction');
    }
    if (ids.has(id)) invalid(line, `Duplicate task identity ${id}.`, goal ? 'malformed-goal' : 'malformed-correction');
    ids.add(id);
    const task: Task = { ...checkbox(mark, line), id, subtasks: [] };
    (goal ? goals : requiredCorrections).push(task);
    let hasContract = false;
    let hasVerify = false;
    for (const field of children(item, id)) {
      const at = field.position!.start.line;
      const text = paragraph(field, id);
      const subtask = text.match(SUBTASK_ITEM);
      const contract = text.match(CONTRACT_FIELD);
      const verify = text.match(VERIFY_FIELD);
      const skip = text.match(SKIP_FIELD);
      if (subtask && hasMarkdownContent(subtask[2]) && !RETIRED_CLASSIFICATION.test(subtask[2])) {
        parseSubtask(field, task, subtask[1]);
        continue;
      }
      if (contract) {
        hasContract = true;
        checkReference(id, at, contract[1], contract[2].trim());
      } else if (verify && !hasVerify && hasMarkdownContent(verify[1])) {
        hasVerify = true;
      } else if (skip) {
        readSkip(task, skip[1], at, id);
      } else invalid(at, `${id}: Invalid or duplicate field or empty subtask.`);
      if (field.children.length > 1) invalid(field.children[1].position!.start.line, `${id}: Unexpected nesting under a field.`);
    }
    if (goal && !hasContract) invalid(line, `Goal ${id} must reference one or more Contract Sections.`, 'missing-goal-contract');
    if (goal && !hasVerify) invalid(line, `Goal ${id} must state a verification direction.`, 'missing-goal-verification');
    if (task.state === 'skipped' && !task.skip) invalid(line, `${id}: Missing Skip reason.`, 'invalid-disposition');
    for (const child of task.subtasks) {
      if (child.state !== 'skipped') continue;
      child.skip ??= task.skip;
      if (!child.skip) invalid(child.line, `${id}: Missing subtask Skip reason.`, 'invalid-disposition');
    }
  }

  const blocks = markdown.parse(content).children;
  const start = blocks.findIndex(block => block.type === 'heading' && GOAL_SECTION.test(lines[block.position!.start.line - 1]));
  if (start !== 0) {
    invalid(blocks[0]?.position?.start.line ?? 1, 'Expected the goal-level ## Goals section before any task content.');
  }
  if (start >= 0) {
    let corrections = false;
    for (const block of blocks.slice(start + 1)) {
      const line = block.position!.start.line;
      if (block.type === 'heading') {
        if (corrections || !CORRECTIONS_SECTION.test(lines[line - 1])) {
          invalid(line, 'Only one ## Required Corrections section may follow ## Goals.');
          break;
        }
        corrections = true;
      } else if (block.type === 'list') {
        for (const item of block.children) parseTask(item, !corrections);
      } else invalid(line, 'Unexpected content outside a task list.');
    }
    if (!goals.length) invalid(blocks[start].position!.start.line, 'The ## Goals section must contain at least one goal.', 'missing-goals');
  }
  return { valid: !issues.length, issues, goals, requiredCorrections, references };
}

export function formatTaskIssue(issue: TaskStructureIssue): string {
  const message = `tasks.md:${issue.line}: ${issue.message}`;
  return issue.repair ? `${message}\n${formatArtifactRepair(issue.repair)}` : message;
}

export function reviewTaskIssues(content: string, goals?: readonly string[]): string[] {
  const tasks = validateTaskStructure(content);
  if (!tasks.valid) return tasks.issues.map(formatTaskIssue);
  const issues: string[] = [];
  if (goals !== undefined) {
    if (!goals.length) issues.push('tasks.md: --goals must select at least one completed goal.');
    for (const id of goals) {
      const goal = tasks.goals.find(task => task.id === id);
      if (!goal) issues.push(`tasks.md: Selected goal ${id} does not exist.`);
      else if (goal.state !== 'completed') issues.push(`tasks.md:${goal.line}: Selected goal ${id} must be [x].`);
    }
  }
  const required = goals === undefined ? [...tasks.goals, ...tasks.requiredCorrections] : tasks.requiredCorrections;
  for (const task of required) {
    if (task.state === 'pending') issues.push(`tasks.md:${task.line}: ${task.id} is still pending.`);
  }
  return issues;
}
