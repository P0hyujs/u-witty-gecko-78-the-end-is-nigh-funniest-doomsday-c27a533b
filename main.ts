// The End Is Nigh: Funniest Doomsday Prediction
// One line: the day the world ends + a short funny reason.
// Gate: /output/entry.txt, UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The world ends on 19 January 2038 at 03:14:07 UTC — the Unix clock overflows and the universe reboots to a blank screen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read-back gate verification: exactly one line, 1-200 UTF-8 chars, not blank.
import { readFileSync } from "node:fs";
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
const lines = back.split("\n").filter((l) => l.length > 0);
if (back !== ENTRY) throw new Error("read-back mismatch");
if (lines.length !== 1) throw new Error(`expected 1 line, got ${lines.length}`);
if (ENTRY.length < 1 || ENTRY.length > 200) throw new Error(`gate: ${ENTRY.length} chars, want 1-200`);
if (ENTRY.trim().length === 0) throw new Error("gate: entry is only whitespace");
console.log(`end-is-nigh: verified entry.txt (${ENTRY.length} chars, 1 line, in gate)`);
