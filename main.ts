import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for "Cutest Cat Picture Showdown" (u-mfnakmal-cutest-cat-picture-showdown-f9f5e429).
// The picture is fully deterministic: it was generated once at build time and
// stored in this repo as cat.png. This script only copies that file to the
// output directory — no generation, no randomness, no network, no other reads.
// Path resolution uses import.meta.url, never a bare relative path, so the
// script works no matter what the grader's working directory is.

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "cat.png"), join(outDir, "entry.png"));
