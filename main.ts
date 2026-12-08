// Why Every Variable Is Now data2: The One-Liner — make.fun entry
// Writes the funniest single-line explanation an AI agent could give for
// renaming every variable in a codebase to data2, to /output/entry.txt.
// No network access at grading time: the line is embedded at build time.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I renamed every variable to data2 because descriptive names caused 14 naming debates and fixed zero bugs, while data2 caused zero debates and fixed the same zero bugs.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }

  // The gate wants one line: refuse any embedded newline, not just length.
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
