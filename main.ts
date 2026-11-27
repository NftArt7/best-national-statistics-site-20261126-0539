// Indonesia in Numbers — make.fun entrypoint (Node 22, standard library only).
// The site itself is plain static files in app/ (index.html, style.css and
// ES modules, no build step) and runs offline from its own files. This
// program is the hand-in: it copies app/ and screenshots/ from beside this
// file into the output directory and writes dossier.json with the vendored
// make.fun library, which is the summary the judge reads. Keep
// vendor/makefun-frontend.ts untouched — the scorer rebuilds the dossier
// with its own copy and requires a byte-for-byte match.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps mirror the gate: at most 4 screenshots of 256 KiB each, app/ at
// most 993 files and 16 MiB, and the dossier text capped at 160 KiB.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// A short build report on stdout (the grader ignores it): how much the
// entry hands in, so a local run can be eyeballed at a glance.
console.log(`Indonesia in Numbers -> ${out} (dossier.json ${dossier.length} bytes)`);
