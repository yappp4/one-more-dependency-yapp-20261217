// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? fileURLToPath(new URL(".", import.meta.url));
const line =
  "Just one more: my 3-line is-odd helper installed 41 packages, so now I need a dependency whose only job is finding those 3 lines.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", { encoding: "utf8", mode: 0o644 });
void repoDir;
