// One Line, One Whole Story — make.fun program/v1 entry.
//
// Writes one line holding a complete tiny story to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader mounts that as /output;
// locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–240 characters,
// so the program refuses to write anything that would fail it: it counts
// the text first (by Unicode code point, as the gate does) and aborts if
// it is empty, whitespace-only, or over 240 characters.
// The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story: Mara, a widow, buries her husband's violin and tells the
// children for thirty years that the oak above it is only a tree — then
// one morning the buried violin plays. It is a whole tiny story in one
// line: a named character, a thirty-year secret, a turn (violin becomes
// tree becomes music again), and an ending that lands by making the
// earlier words mean more than they seemed. 135 characters, inside the
// 1–240 gate, every word earning its place.
const STORY =
  "Mara buried her husband's violin under the oak and told the children for thirty years it was only a tree — until the morning it played.";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...STORY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry is ${chars} characters, outside the 1–240 gate`);
}
if (STORY.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry. Byte-for-byte compare,
// not just length, so a truncated or altered write cannot slip through.
const written = readFileSync(outPath, "utf8");
if (written !== STORY) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(STORY, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}
console.log(
  `wrote ${outPath} (${chars} characters, ${Buffer.byteLength(STORY, "utf8")} bytes)`,
);
