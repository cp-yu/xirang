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
    rescan(): void {
      if (closed) return;
      const seen = new Set<string>();
      const visit = (directory: string, relative: string) => {
        try {
          const identity = directoryIdentity(directory);
          if (!identity) return;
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
          // Registration depends on this directory's own identity, not on its children.
          seen.add(directory);
          // Node resolves unknown Dirent types with lstat inside readdirSync; one
          // missing child can discard the whole listing. Resolve names one at a time.
          for (const name of readdirSync(directory)) {
            const child = relative ? `${relative}/${name}` : name;
            if (includes(child)) visit(path.join(directory, name), child);
          }
        } catch (error) {
          if (!isMissingDirectory(error)) throw error;
          // A directory can also disappear or change type after we arm it.
          if (directoryIdentity(directory) !== installed.get(directory)?.identity) seen.delete(directory);
        }
      };
      try {
        visit(root, '');
      } finally {
        for (const directory of installed.keys()) if (!seen.has(directory)) closeOne(directory);
      }
    },
    close() {
      closed = true;
      for (const directory of installed.keys()) closeOne(directory);
    },
  };
}
