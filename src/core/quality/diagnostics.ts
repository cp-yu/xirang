import { cliLiteral } from '../../utils/cli-text.js';
import { QUALITY_SCHEMA_VERSION } from './command-schema.js';

export const qualityStorageDiagnostics = {
  unsafeDirectory: { code: 'CHANGE_DIRECTORY_UNSAFE', message: 'Quality storage requires a `.xirang/changes/<change>` directory.' },
  symlink: { code: 'QUALITY_PATH_UNSAFE', message: 'Quality storage paths must not traverse symlinks.' },
  unsafeRecord: { code: 'QUALITY_RECORD_FILE_INVALID', message: 'Quality record must be a regular file.' },
  malformed: { code: 'QUALITY_RECORD_MALFORMED', message: 'An existing `.quality.json` must contain valid JSON.' },
  version: { code: 'QUALITY_RECORD_VERSION_UNSUPPORTED', message: `An existing Quality record must use \`schemaVersion\` ${cliLiteral(String(QUALITY_SCHEMA_VERSION))}.` },
  invalid: { code: 'QUALITY_RECORD_INVALID', message: `A Quality record must conform to the v${QUALITY_SCHEMA_VERSION} record schema.` },
  mismatch: { code: 'QUALITY_RECORD_CHANGE_MISMATCH', message: 'Quality record Change identity does not match its directory.' },
  locked: { code: 'QUALITY_RECORD_WRITE_BUSY', message: 'Cannot update the Quality record because another write may still be running.' },
} as const;
