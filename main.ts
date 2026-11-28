// DealRadar — a black-friday-deal-finder-01 entry (Node 22, standard library only).
//
// The site is the plain static folder app/ beside this file: index.html plus
// style.css and three scripts (data.js holds the 22 checked deals, views.js
// turns them into HTML, app.js wires search, filters, sort and hash routes).
// Nothing the site runs, styles or shows loads over the network, and each deal
// links out to the store page its price was read from.
//
// This program hands the site in. It copies app/ and screenshots/ into the
// output folder the platform gives it (/output, or MAKEFUN_OUTPUT_DIR when
// run outside the grader) and writes output/dossier.json with the vendored
// make.fun library. The library file under vendor/ is left exactly as the kit
// shipped it: the scorer rebuilds the dossier from its own copy and the two
// must match byte for byte.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// The scorer's own caps (from the kit's reference/gate.json): only
// text_max_bytes changes the dossier's bytes. The rest refuse an entry the
// scorer would refuse — more than 4 screenshots or one over 256 KiB, more
// than 993 files and directories in app/ or 16 MiB of app files — so the
// hand-in fails here first, with the library's own words, instead of at the gate.
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
