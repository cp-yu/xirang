import { cliLiteral } from '../../utils/cli-text.js';
export type EntityType =
  | 'element-declaration'
  | 'element-kind'
  | 'relationship-kind';

export type Partition = 'metamodel' | 'elements' | 'relationships';

export const PARTITIONS: readonly Partition[] = ['elements', 'metamodel', 'relationships'];
export const IDENTITY_PATTERN = /^[A-Za-z0-9._-]+$/;

export const ENTITY_TYPES: readonly EntityType[] = [
  'element-declaration',
  'element-kind',
  'relationship-kind',
];

/** Default partition for each entity type; organization convention only. */
export const DEFAULT_PARTITION: Record<EntityType, Partition> = {
  'element-declaration': 'elements',
  'element-kind': 'metamodel',
  'relationship-kind': 'metamodel',
};

export interface ElementDeclaration {
  identity: string;
  kind: string;
  parent: string | null;
  title: string;
  definition: string;
}

export interface Section {
  name: string;
  body: string;
}

/** Element = Declaration + Contract; the Contract is the `## Contract` section alone. */
export interface ModelElement {
  declaration: ElementDeclaration;
  sections: Section[];
}

export interface ElementKind {
  identity: string;
  contract: 'required' | 'optional';
  root?: boolean;
  parents?: string[];
  children?: string[];
  /** Semantics shared by every instance of the kind; empty when absent. */
  body: string;
}

export interface RelationshipKind {
  identity: string;
  sourceKinds?: string[];
  targetKinds?: string[];
  /** Semantics shared by every instance of the kind; empty when absent. */
  body: string;
}

/** identity is the entire content. */
export interface Relationship {
  source: string;
  kind: string;
  target: string;
}

export interface SemanticModel {
  elementKinds: ElementKind[];
  relationshipKinds: RelationshipKind[];
  elements: ModelElement[];
  relationships: Relationship[];
}

export const DIAGNOSTIC_CONTRACT = Symbol('diagnostic-contract');
export const DIAGNOSTIC_UNIT = Symbol('diagnostic-unit');
export const DIAGNOSTIC_SOURCE_OFFSET = Symbol('diagnostic-source-offset');
export const DIAGNOSTIC_SOURCE_PATH = Symbol('diagnostic-source-path');

/** Preserve YAML keys verbatim, including dots, through diagnostic copies. */
export function atSource(issue: ModelDiagnostic, ...path: (string | number)[]): ModelDiagnostic {
  issue[DIAGNOSTIC_SOURCE_PATH] = path;
  return issue;
}

export type DeltaOperation = 'ADDED' | 'MODIFIED' | 'REMOVED';

export function readDeltaOperation(value: unknown): DeltaOperation | undefined {
  return value === 'ADDED' || value === 'MODIFIED' || value === 'REMOVED' ? value : undefined;
}

interface OmittedOwner {
  entity?: DiagnosticEntity;
  identity?: string;
  /** Undefined for a Semantic Model unit or an unreadable header; null for a decoded Delta header without a valid operation. */
  operation?: DeltaOperation | null;
}

export function mayIntroduceIdentity(owner: OmittedOwner): boolean {
  return owner.operation === undefined || owner.operation === 'ADDED';
}

export interface ModelDiagnostic {
  repair?: import('../artifact-repair.js').ArtifactRepair;
  level: 'error' | 'warning';
  code: string;
  path: string;
  message: string;
  suggestion?: string;
  line?: number;
  identity?: string;
  /** Entity scope of `identity`; set where the generating context knows it, so storage lookups are entity-qualified. */
  entity?: DiagnosticEntity;
  /** In this Delta unit the Declaration is navigation context, not an authored operation. */
  declarationContextOnly?: true;
  /** A source was omitted. Only independently established address fields may be present. */
  omittedOwner?: OmittedOwner;
  [DIAGNOSTIC_CONTRACT]?: { section?: string; occurrence?: number };
  [DIAGNOSTIC_SOURCE_OFFSET]?: number;
  [DIAGNOSTIC_SOURCE_PATH]?: readonly (string | number)[];
  /** More precise unit for storage lookup when the diagnostic is grouped under an Element. */
  [DIAGNOSTIC_UNIT]?: { entity: DiagnosticEntity; identity: string };
}

export function identityLabel(value: string): string {
  return cliLiteral(IDENTITY_PATTERN.test(value) ? value : '<invalid identity>');
}

/** Keep the original key for source resolution, then omit invalid owner addresses from output. */
export function publicModelDiagnostic(issue: ModelDiagnostic): ModelDiagnostic {
  if (!issue.identity || issue.entity === 'relationship' || issue.entity === 'section' || IDENTITY_PATTERN.test(issue.identity)) return issue;
  const output = { ...issue };
  delete output.identity;
  delete output[DIAGNOSTIC_UNIT];
  return output;
}

/** Diagnostic identities resolve within their entity type; section entries resolve to their host Element. */
export type DiagnosticEntity = EntityType | 'section' | 'relationship';

export function emptySemanticModel(): SemanticModel {
  return { elementKinds: [], relationshipKinds: [], elements: [], relationships: [] };
}

export function isEmptySemanticModel(model: SemanticModel): boolean {
  return !model.elements.length && !model.elementKinds.length && !model.relationshipKinds.length
    && !model.relationships.length;
}

export function relationshipIdentity(relationship: Relationship): string {
  return `${relationship.source}\u0000${relationship.kind}\u0000${relationship.target}`;
}

/** Turn an internal Relationship key back into its public address. */
export function relationshipFromIdentity(identity: string): Relationship {
  const [source, kind, target] = identity.split('\0');
  return { source, kind, target };
}

export function relationshipLabel({ source, kind, target }: Relationship): string {
  return `${source} --${kind}--> ${target}`;
}
