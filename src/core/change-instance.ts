import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { assertChangeDirectory } from './change-plan.js';

export const CHANGE_INSTANCE_ID_FILE = '.change-instance-id';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export async function writeChangeInstanceId(changeDir: string): Promise<string> {
  assertChangeDirectory(changeDir);
  const id = randomUUID();
  await fs.writeFile(path.join(changeDir, CHANGE_INSTANCE_ID_FILE), `${id}\n`, { flag: 'wx' });
  return id;
}

export async function readChangeInstanceId(changeDir: string): Promise<string | undefined> {
  assertChangeDirectory(changeDir);
  const file = path.join(changeDir, CHANGE_INSTANCE_ID_FILE);
  let stat;
  try { stat = await fs.lstat(file); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
  if (!stat.isFile()) throw new Error(`Expected a regular file: ${file}`);
  const bytes = await fs.readFile(file);
  const id = bytes.toString('utf8').trim();
  if (!UUID.test(id)) throw new Error(`Invalid Change instance identity: ${file}`);
  return id;
}

export function validChangeInstanceId(value: string): boolean {
  return UUID.test(value);
}
