/**
 * Core template types for skills and slash commands.
 */

export interface SkillTemplate {
  name: string;
  description: string;
  instructions: string;
  referenceFiles?: SkillReferenceFile[];
  referenceDependencies?: SkillReferenceFile[];
  license?: string;
  compatibility?: string;
  metadata?: Record<string, string>;
}

export interface SkillReferenceFile {
  path: string;
  content: string;
}
