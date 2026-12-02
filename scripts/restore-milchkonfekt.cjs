// Restore into a NEW directory only; never overwrite the original evidence.
const fs = require('node:fs/promises');
const path = require('node:path');
(async () => {
  const [source, destination] = process.argv.slice(2);
  if (!source || !destination) throw new Error('Usage: node scripts/restore-milchkonfekt.cjs BACKUP.json NEW_DIRECTORY');
  const backup = JSON.parse(await fs.readFile(path.resolve(source), 'utf8'));
  if (!backup.experiment || !Array.isArray(backup.events)) throw new Error('Invalid backup');
  const ids = new Set();
  for (const event of backup.events) {
    if (!/^[a-f0-9-]{36}$/.test(event.id) || !event.after?.id || ids.has(event.id)) throw new Error('Invalid event');
    ids.add(event.id);
  }
  const target = path.resolve(destination);
  await fs.mkdir(target); // EEXIST intentionally prevents destructive restore.
  await fs.mkdir(path.join(target, 'events'));
  await fs.writeFile(path.join(target, 'experiment.json'), JSON.stringify(backup.experiment, null, 2) + '\n', { flag: 'wx' });
  for (const [index, event] of backup.events.entries()) {
    await fs.writeFile(path.join(target, 'events', `${String(index + 1).padStart(12, '0')}-${event.id}.json`), JSON.stringify(event, null, 2) + '\n', { flag: 'wx' });
  }
  console.log(`Recovered ${backup.events.length} events into ${target}. Inspect before replacing the live directory with the server stopped.`);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
