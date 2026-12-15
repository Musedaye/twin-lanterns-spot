import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTree(from: string, to: string): void {
  if (!existsSync(from)) {
    throw new Error(`missing directory: ${from}`);
  }
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true, force: true });
}

copyTree('game', join(outDir, 'game'));
copyTree('screenshots', join(outDir, 'screenshots'));

const caps = {
  text_max_bytes: 3_800_000,
  screenshots: { max: 8, max_bytes: 4_000_000 },
  game_max_files: 993,
  game_max_bytes: 8_000_000,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`wrote ${join(outDir, 'dossier.json')} (${dossier.length} bytes)`);
