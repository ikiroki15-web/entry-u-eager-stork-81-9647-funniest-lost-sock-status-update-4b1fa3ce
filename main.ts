// Lost Sock Status Update — entry program for make.fun.
// Reads the one-line status update from status.txt and writes it verbatim
// to /output/entry.txt, the path the grader reads. The gate requires the
// file to be UTF-8 text of 1 to 120 characters, not only whitespace, so
// this program checks those bounds itself before writing anything.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, "status.txt"), "utf8");

  // Keep the line exactly as written, dropping only the trailing newline
  // that editors add at the end of the file. No other whitespace is touched,
  // so the output is byte-for-byte the status update in status.txt.
  const line = raw.replace(/\r?\n$/, "");

  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("status update must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("status.txt holds no status update (empty or whitespace only)");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `status update is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
