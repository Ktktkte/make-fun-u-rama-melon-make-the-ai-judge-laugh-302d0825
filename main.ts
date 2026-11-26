// Make the AI Judge Laugh — program/v1 entry.
// Writes one office-life joke (a single line, under 200 characters)
// to entry.txt inside the grader-provided output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// All paths resolve relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const ENTRY_LINE =
  "I put 'per my last email' in my will so my ghost can keep forwarding it until someone finally reads it.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, a single line, and not only white space.
const MAX_CHARS = 200;

function validateEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(outDir: string, line: string): void {
  validateEntry(line);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, ENTRY_LINE);
