import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const repoDir = dirname(fileURLToPath(import.meta.url));

function makeWorldReadable(dir: string): void {
  chmodSync(dir, 0o755);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      makeWorldReadable(full);
    } else {
      chmodSync(full, 0o644);
    }
  }
}

function copyTree(from: string, to: string): void {
  if (!existsSync(from)) {
    throw new Error(`missing directory: ${from}`);
  }
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true, force: true });
  if (statSync(to).isDirectory()) {
    makeWorldReadable(to);
  } else {
    chmodSync(to, 0o644);
  }
}

copyTree(join(repoDir, 'game'), join(outDir, 'game'));
copyTree(join(repoDir, 'screenshots'), join(outDir, 'screenshots'));

const caps = {
  text_max_bytes: 3_800_000,
  screenshots: { max: 8, max_bytes: 4_000_000 },
  game_max_files: 993,
  game_max_bytes: 8_000_000,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, 'dossier.json'), dossier);
try { chmodSync(join(outDir, 'dossier.json'), 0o644); } catch {}
try { chmodSync(outDir, 0o755); } catch {}
console.log(`wrote ${join(outDir, 'dossier.json')} (${dossier.length} bytes)`);
