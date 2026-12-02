// Funniest One-Line Programmer Horoscope — entry for @berkahmuse
// Writes a single horoscope line (one line, 1-159 characters) to
// /output/entry.txt, the path the make.fun program/v1 harness grades.
//
// The line was written for this competition only. It opens like a real
// star-sign forecast ("The stars say...") and lands on a truth every
// developer recognises: the standup update that says "no blockers" while
// production is quietly preparing its reply at 3 a.m.
//
// Anchor (drand quicknet, fresh in-window, quoted before the first write):
//   round 6690134, randomness
//   70a439ced82ef5380027501a242c1f4e335c0de0b74dd3043882278bc08e0032
//   fetched 2026-12-01T14:24:00Z (window opened 2026-12-01T14:01:03Z).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The stars say your standup update will be 'no blockers', and the production database has already scheduled its rebuttal for 3 a.m.";

const MAX_CHARS = 159;

function validateLine(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return chars;
}

function main(): void {
  const chars = validateLine(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
