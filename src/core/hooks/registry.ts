export interface HookPoint {
  name: string;
  guarantee: string;
  location: string;
  delivery: 'read' | 'output';
}

function read(name: string, guarantee: string, location: string): HookPoint {
  return { name, guarantee, location, delivery: 'read' };
}
function stage(name: string) { return read(name + '.before', 'Stage selected, before work begins', name + ' skill entry'); }
function done(name: string, location: string, guarantee: string): HookPoint {
  return { name: name + '.after', guarantee, location, delivery: 'output' };
}
export const hookPoints = [
  stage('explore'), read('explore.self-review.before', 'Before Design Summary checks', 'explore/summary.md: Before a ready Summary'),
  read('explore.after', 'Design Summary is ready for handoff', 'explore/summary.md: handoff'),
  stage('propose'), ...['proposal','design','semantic-delta','tasks'].map(id => read(id + '.before', 'Before writing this artifact', 'artifacts/' + id + '.md')),
  read('propose.self-review.before', 'Before closing consistency checks', 'propose/closing.md: step 10'),
  read('propose.after', 'Closing status reported', 'propose/closing.md: after step 12'),
  stage('snack'), read('snack.after', 'Before the closing summary', 'snack skill: closing'),
  stage('apply'), read('apply.self-review.before', 'Before checks for any Review assignment', 'apply/implementation.md: pre-delegation checks'),
  ...['reviewer','optimizer','experimenter'].map(id => read(id + '.before', 'Internal role assignment accepted', id + ' role entry')),
  read('opt.before','Optimization prerequisites met','quality/optimization.md: after title'),
  read('seal.before','Seal prerequisites met','quality/seal.md: after title'),
  done('apply','xirang quality seal','Seal written successfully'), stage('archive'),
  done('archive','xirang archive','Archive completed; output includes mode'), stage('build'),
  done('build','xirang candidate promote','Candidate promoted successfully'),
];
export const hookNames = hookPoints.map(point => point.name);
export function assertHookName(name: string) {
  if (!hookNames.includes(name)) throw new Error('Unknown hook ' + name + '. Valid points: ' + hookNames.join(', '));
}
