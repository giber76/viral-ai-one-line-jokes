// Viral AI One-Line Jokes — make.fun entry
// Writes one original one-line joke to /output/entry.txt.
// Gate: UTF-8 text of 1-280 characters, not only whitespace, a single line.
// This joke is 133 characters with no trailing newline.
// Deterministic: the same bytes on every run, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI assistant understands me better than my ex ever did — it predicts what I'll say next and has never once said 'we need to talk.'";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
