import { lstatSync, readdirSync, watch, type FSWatcher } from 'node:fs';
import path from 'node:path';

function isMissingDirectory(error: unknown): boolean {
  const { code } = error as NodeJS.ErrnoException;
  return code === 'ENOENT' || code === 'ENOTDIR';
}

function directoryIdentity(filename: string): string | undefined {
  try {
    const stat = lstatSync(filename, { bigint: true, throwIfNoEntry: false });
    return stat?.isDirectory() ? `${stat.dev}:${stat.ino}` : undefined;
  } catch (error) {
    if (!isMissingDirectory(error)) throw error;
    return undefined;
  }
}

/** Arm each parent before scanning it; a churned child cannot abort registration of its siblings. */
export function createViewSourceWatcher(
  root: string,
  includes: (directory: string) => boolean,
  onEvent: (filename: string | null, rescan: boolean) => void,
) {
  const installed = new Map<string, { identity: string; watcher: FSWatcher }>();
  let closed = false;
  const closeOne = (directory: string) => {
    installed.get(directory)?.watcher.close();
    installed.delete(directory);
  };
  return {
    rescan(): boolean {
      if (closed) return false;
      const seen = new Set<string>();
      let changedDuringScan = false;
      const visit = (directory: string, relative: string) => {
        try {
          const identity = directoryIdentity(directory);
          if (!identity) {
            changedDuringScan = true;
            return;
          }
          if (installed.get(directory)?.identity !== identity) {
            closeOne(directory);
            const watcher = watch(directory, (event, filename) => {
              onEvent(filename ? path.resolve(directory, filename) : null, !filename || event === 'rename');
            });
            watcher.on('error', (error: NodeJS.ErrnoException) => {
              // Windows can report EPERM on deletion. Check the watched directory, not just the code.
              if (isMissingDirectory(error) || (error.code === 'EPERM' && directoryIdentity(directory) !== identity)) {
                onEvent(null, true);
                return;
              }
              throw error;
            });
            installed.set(directory, { identity, watcher });
          }
          const entries = readdirSync(directory, { withFileTypes: true });
          seen.add(directory);
          for (const entry of entries) {
            const child = relative ? `${relative}/${entry.name}` : entry.name;
            if (entry.isDirectory() && includes(child)) visit(path.join(directory, entry.name), child);
          }
        } catch (error) {
          if (!isMissingDirectory(error)) throw error;
          changedDuringScan = true;
        }
      };
      try {
        visit(root, '');
      } finally {
        for (const directory of installed.keys()) if (!seen.has(directory)) closeOne(directory);
      }
      return changedDuringScan;
    },
    close() {
      closed = true;
      for (const directory of installed.keys()) closeOne(directory);
    },
  };
}
