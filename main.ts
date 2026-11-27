// Price Beacon — Black Friday deal finder entry (Node 22, standard library only).
//
// The site is plain static files under app/: index.html, one stylesheet, one
// module for the finder logic and one module holding the checked deals. It
// loads nothing from another origin, so any static server can host it.
//
// This program hands the entry in. It copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there,
// the summary the judge reads, using the vendored make.fun library exactly
// as the kit ships it. The output directory is /output in the grader and
// MAKEFUN_OUTPUT_DIR anywhere else:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The run is deterministic: it only copies files and writes the dossier the
// library computes from them, so running it twice writes the same bytes.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

// Fail loudly, before writing anything, if the site or its screenshots are
// missing: a half-written /output would be worse than no output at all.
if (!existsSync(join(appDir, "index.html"))) throw new Error("app/index.html is missing");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => statSync(join(shotsDir, f)).isFile())
  : [];
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
}

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });

// The scorer's own caps, as the kit documents them: at most 4 screenshots
// of 256 KiB, app/ at most 993 files and 16 MiB, dossier at most 1.5 MiB.
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
