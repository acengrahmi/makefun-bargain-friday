// Bargain Friday — make.fun entry for black-friday-deal-finder-01.
// The site lives in app/ next to this file: plain static files, no build
// step, no network load. This program hands it in: it copies app/ and
// screenshots/ into the output directory and writes dossier.json there,
// using the vendored make.fun library (vendor/makefun-frontend.ts, kept
// exactly as the kit shipped it).
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy the site first, then the screenshots beside it, so the dossier
// builder below sees exactly what the grader will see.
mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), {
    recursive: true,
  });
}

// Write the dossier the judge reads: the screenshots, the first load's
// files and bytes, and the site's source, as buildDossier computes them.
// The caps mirror the gate's own limits, so a dossier written here is one
// the scorer accepts: at most 4 screenshots of 256 KiB each, app/ under
// 993 files and 16 MiB, and the dossier text capped at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
console.log(`Bargain Friday entry written to ${outDir}`);
