interface Placement {
  file: string;
  position: 'start' | 'end' | 'before' | 'after';
  anchor?: string;
}

interface HookPoint {
  name: string;
  when: string;
  consumer: string;
  delivery: 'read' | 'output';
  placements: Placement[];
}

function read(name: string, when: string, ...placements: Placement[]): HookPoint {
  const consumer = placements.map(({ file }) => {
    if (file.startsWith('skills/')) return `xirang-${file.slice('skills/'.length, -'.md'.length)} skill`;
    if (file.startsWith('agents/')) return `xirang-${file.slice('agents/'.length, -'.md'.length)} Subagent`;
    return `.xirang/${file}`;
  }).join(', ');
  return { name, when, consumer, delivery: 'read', placements };
}
function stage(name: string, skill = name, ...extra: Placement[]) {
  return read(name + '.before', 'Stage selected, before work begins',
    { file: `skills/${skill}.md`, position: 'after', anchor: '{{common-prerequisite}}' }, ...extra);
}
function done(name: string, consumer: string, when: string): HookPoint {
  return { name: name + '.after', when, consumer, delivery: 'output', placements: [] };
}
const reference = (file: string, position: Placement['position'], anchor?: string): Placement => ({ file: `references/${file}.md`, position, anchor });
export const artifactHookFile = (id: string) => `references/artifacts/${id}.md`;
export const hookPoints = [
  stage('explore', 'explore', reference('explore/return', 'start')),
  read('explore.self-review.before', 'Before Design Summary checks', reference('explore/summary', 'before', 'Before a ready Summary:')),
  read('explore.after', 'Design Summary ready for handoff', reference('explore/summary', 'end')),
  stage('propose'),
  ...['proposal', 'design', 'semantic-delta', 'tasks'].map(id => read(id + '.before', 'Before writing this artifact', { file: artifactHookFile(id), position: 'start' })),
  read('propose.self-review.before', 'Before closing consistency checks', reference('propose/closing', 'before', '10. Run the closing')),
  read('propose.after', 'Closing status reported', reference('propose/closing', 'end')),
  stage('snack'), read('snack.after', 'Before the closing summary', reference('snack/reconcile', 'before', '## Output Hints')),
  stage('apply', 'apply-change'),
  read('apply.self-review.before', 'Before checks for any Review assignment', reference('apply/self-review', 'after', '# Self-review')),
  read('reviewer.before', 'Reviewer assignment accepted', { file: 'agents/reviewer.md', position: 'after', anchor: '{{common-foundation}}' }),
  read('opt.before', 'Entering Opt', reference('quality/optimization', 'after', '# Optimization')),
  read('optimizer.before', 'Optimizer assignment accepted', { file: 'agents/optimizer.md', position: 'after', anchor: '{{common-foundation}}' }),
  read('apply.after', 'Implementation complete, before the completion summary', reference('apply/output', 'before', 'Summarize for the user')),
  stage('archive', 'archive-change'), done('archive', 'xirang archive', 'Archive completed; output includes mode'),
  stage('build'), done('build', 'xirang candidate promote', 'Candidate promoted successfully'),
  read('experimenter.before', 'Experimenter assignment accepted', { file: 'agents/experimenter.md', position: 'after', anchor: '## Inputs and authority' }),
];
export const hookNames = hookPoints.map(point => point.name);
/** The work is already done at these points, so guidance it no longer needs must not block them. */
export const finishingPoints: ReadonlySet<string> = new Set(['archive.before', 'archive.after', 'build.after']);

export function insertHookInstructions(file: string, body: string): string {
  const lines = body.split(/\r?\n/);
  for (const { name, placements } of hookPoints) {
    for (const placement of placements.filter(p => p.file === file)) {
      let index = placement.position === 'start' ? 0 : lines.length;
      if (placement.anchor) {
        const matches = lines.flatMap((line, i) => line.startsWith(placement.anchor!) ? [i] : []);
        if (matches.length !== 1) throw new Error(`Expected one hook anchor for ${name} in ${file}: ${placement.anchor}`);
        index = matches[0] + (placement.position === 'after' ? 1 : 0);
      }
      const instruction = 'Follow the output of `xirang hooks --read ' + name + '`.';
      lines.splice(index, 0, ...(index && lines[index - 1] ? [''] : []), instruction, ...(lines[index] ? [''] : []));
    }
  }
  return lines.join(body.includes('\r\n') ? '\r\n' : '\n');
}
