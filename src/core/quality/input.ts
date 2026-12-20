import { cliLiteral } from '../../utils/cli-text.js';
import { isUtf8 } from 'node:buffer';
import { promises as fs } from 'node:fs';
import type { z } from 'zod';
import { QualityEngineError, type QualityDiagnostic } from './engine.js';

export function invalid(message: string): never {
  throw new QualityEngineError('INPUT_INVALID', message);
}

export function parseJson(bytes: Buffer, source: string): unknown {
  if (!isUtf8(bytes)) invalid(`Input from ${cliLiteral(source)} is not valid UTF-8.`);
  try { return JSON.parse(bytes.toString('utf8')); }
  catch { invalid(`Cannot parse input from ${cliLiteral(source)} as one JSON object.`); }
}

export async function readJson(file: string): Promise<unknown> {
  if (!(await fs.lstat(file)).isFile()) throw new QualityEngineError('ASSIGNMENT_FILE_INVALID', `Assignment input path ${cliLiteral(file)} is not a regular file.`);
  return parseJson(await fs.readFile(file), file);
}

export function parseId(raw: string | undefined): number {
  if (!raw || !/^[1-9]\d*$/.test(raw) || !Number.isSafeInteger(Number(raw))) invalid('Option `--assignment` requires a positive integer.');
  return Number(raw);
}

type DiscriminatorValues = Readonly<Record<string, readonly string[]>>;

export function parse<T extends z.ZodType>(schema: T, value: unknown, discriminators?: DiscriminatorValues): z.output<T> {
  const result = schema.safeParse(value);
  if (result.success) return result.data as z.output<T>;
  const diagnostics = result.error.issues.flatMap(issue => payloadDiagnostics(issue, value, discriminators));
  throw new QualityEngineError('INPUT_INVALID', diagnostics.map(d => `${d.path}: ${d.message}`).join('; '), diagnostics);
}

/** One sentence per schema issue, using the same wording as command payload diagnostics. */
export function describeSchemaIssues(error: z.ZodError, value: unknown, discriminators?: DiscriminatorValues): string {
  return error.issues.flatMap(issue => payloadDiagnostics(issue, value, discriminators)).map(d => d.message).join(' ');
}

function payloadDiagnostics(issue: z.core.$ZodIssue, payload: unknown, discriminators?: DiscriminatorValues): QualityDiagnostic[] {
  const location = issue.path.join('.');
  const source = issue.path.reduce<unknown>((value, key) =>
    value !== null && typeof value === 'object' && Object.hasOwn(value, key) ? Reflect.get(value, key) : undefined, payload);
  const type = source === undefined ? 'missing' : source === null ? 'null' : Array.isArray(source) ? 'array' : typeof source;
  const details = { code: 'INPUT_INVALID', path: location || '$', message: `Invalid value at ${cliLiteral(location || '$')}.`, scope: { kind: 'input', ref: location || '$' } };
  if (issue.code === 'unrecognized_keys') return issue.keys.map(key => ({
    ...details, path: location ? `${location}.${key}` : key, scope: { kind: 'input', ref: location ? `${location}.${key}` : key }, message: `Unknown field ${cliLiteral(key)}.`, expected: 'no unknown field', actual: 'present', suggestion: `Remove the ${cliLiteral(key)} field.`,
  }));
  const allowed = issue.code === 'invalid_value' ? issue.values
    : issue.code === 'invalid_union' && issue.discriminator ? discriminators?.[location] : undefined;
  const expected = issue.code === 'invalid_type' ? issue.expected
    : allowed ? allowed.map(value => JSON.stringify(value)).join(' or ')
    : issue.code === 'too_small' ? `${issue.origin} with at least ${issue.minimum} ${issue.origin === 'array' ? 'entries' : 'characters'}`
    : 'a value matching the command payload schema';
  const actual = allowed && typeof source === 'string' ? JSON.stringify(source.slice(0, 100))
    : issue.code === 'too_small' && (typeof source === 'string' || Array.isArray(source)) ? `${type} of length ${typeof source === 'string' ? source.trim().length : source.length}`
    : type;
  const target = location ? `field ${cliLiteral(location)}` : 'the payload';
  if (allowed) {
    const values = allowed.map(value => cliLiteral(String(value))).join(', ');
    const supplied = typeof source === 'string' ? ` ${cliLiteral(source.slice(0, 100))}` : '';
    return [{ ...details, message: `Invalid value${supplied} for ${target}; expected one of ${values}.`, expected, actual,
      suggestion: `Supply a supported value for ${target}.` }];
  }
  const reason = issue.message.replace(/\.$/, '');
  return [{ ...details, message: `Invalid value for ${target} (${reason}).`, expected, actual, suggestion: `Provide ${expected} for ${target}.` }];
}
