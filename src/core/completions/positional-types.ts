import { assignmentRoles } from '../quality/protocol.js';
import type { CommandDefinition } from './types.js';

/**
 * Centralized mapping of command paths to their positional argument types.
 *
 * This map supplements Commander.js introspection with completion semantics
 * that cannot be derived from the command tree structure alone.
 *
 * Format: dot-notation path (e.g., 'check', 'quality.assign')
 */
export const POSITIONAL_TYPE_MAP: Record<string, NonNullable<CommandDefinition['positionalType']>> = {
  // Top-level commands
  'setup': 'path',
  'update': 'path',
  'check': 'change-id',
  'status': 'change-id',
  'show': 'change-id',
  'archive': 'archive-change-id',

  // completion subcommands
  'completion.generate': 'shell',
  'completion.install': 'shell',
  'completion.uninstall': 'shell',

  // new subcommands
  'new.change': 'change-or-contract-id',

  // delta subcommands
  'delta.writeback': 'change-id',

  // record subcommands
  'record.create': 'text',
  'record.show': 'text',
  'record.repair': 'text',
  'record.status': 'text',
  'record.check': 'text',
  'record.update': 'text',
  'record.rename': 'text',
  'record.bind': 'text',
  'record.discard': 'text',

  // config subcommands
  'config.get': 'text',
  'config.set': 'text',
  'config.unset': 'text',

  // model subcommands
  'model.show-outline': 'element-id',
  'model.get-elements': 'element-id',
  'model.search-elements': 'text',
  'model.show-neighborhood': 'element-id',
  'model.plan-remove': 'element-id',
  'model.show-diff': 'text',
  'model.export-snapshot': 'path',

  'extensions.check': 'path',

  // quality subcommands
  'quality.baseline': 'change-id',
  'quality.assign': 'change-id',
  'quality.open': 'change-id',
  'quality.import': 'change-id',
  'quality.skip-opt': 'change-id',
  'quality.changed-files': 'change-id',
  'quality.status': 'change-id',
} as const;

/** Fixed choices following the first dynamic argument of a subcommand. */
export const SECOND_POSITIONAL_CHOICES: Partial<Record<string, readonly string[]>> = {
  'quality.assign': assignmentRoles,
};
