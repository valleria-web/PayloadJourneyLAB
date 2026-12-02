import { mkdir, readFile, readdir, open, rename, unlink } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { DomainError, type Event, type Entry, type Foundation } from './model';

export const defaultRoot = path.join(process.cwd(), 'documents/experiments/milchkonfekt');
export async function foundation(root = defaultRoot): Promise<Foundation> {
  return JSON.parse(await readFile(path.join(root, 'experiment.json'), 'utf8'));
}
export async function history(root = defaultRoot): Promise<Event[]> {
  let names: string[];
  try { names = await readdir(path.join(root, 'events')); } catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []; throw error; }
  return Promise.all(names.filter(n => /^\d{12}-[\w-]+\.json$/.test(n)).sort().map(async n => JSON.parse(await readFile(path.join(root, 'events', n), 'utf8'))));
}
export function project(events: Event[]): Entry[] {
  const entries = new Map<string, Entry>();
  for (const event of events) entries.set(event.after.id, event.after);
  return [...entries.values()];
}
async function atomic(file: string, value: unknown) {
  const temp = `${file}.${randomUUID()}.tmp`;
  const handle = await open(temp, 'wx');
  try { await handle.writeFile(JSON.stringify(value, null, 2) + '\n'); await handle.sync(); } finally { await handle.close(); }
  await rename(temp, file);
}
export async function commit(create: (events: Event[]) => Event, root = defaultRoot) {
  await mkdir(path.join(root, 'events'), { recursive: true });
  await mkdir(path.join(root, 'backups'), { recursive: true });
  const lockPath = path.join(root, '.write-lock');
  let lock;
  try { lock = await open(lockPath, 'wx'); } catch (error) { if ((error as NodeJS.ErrnoException).code === 'EEXIST') throw new DomainError('Outra gravação está em andamento. Tente novamente.', 409); throw error; }
  try {
    const events = await history(root);
    const event = create(events);
    // A complete pre-write recovery point is durable before publishing the new event.
    await atomic(path.join(root, 'backups', `${event.id}.json`), { experiment: await foundation(root), events });
    await atomic(path.join(root, 'events', `${String(events.length + 1).padStart(12, '0')}-${event.id}.json`), event);
    return event.after;
  } finally { await lock.close(); await unlink(lockPath); }
}
