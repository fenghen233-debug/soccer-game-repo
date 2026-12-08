import { mkdir, readdir, copyFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';
const root = resolve(import.meta.dirname ?? process.cwd());
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const caps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 48 * 1024 * 1024, game_path_max_bytes: 1000 };
async function copyTree(source: string, destination: string): Promise<void> {
  await mkdir(destination, { recursive: true });
  const entries = await readdir(source, { withFileTypes: true });
  entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
  for (const entry of entries) {
    const from = join(source, entry.name), to = join(destination, entry.name);
    if (entry.isDirectory()) await copyTree(from, to);
    else if (entry.isFile()) await copyFile(from, to);
    else throw new Error('Only regular files and directories may be packaged');
  }
}
await mkdir(out, { recursive: true });
await copyTree(join(root, 'game'), join(out, 'game'));
await copyTree(join(root, 'screenshots'), join(out, 'screenshots'));
await writeFile(join(out, 'dossier.json'), await buildDossier(out, caps));
