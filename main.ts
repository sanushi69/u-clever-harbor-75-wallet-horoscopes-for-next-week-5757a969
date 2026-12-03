// Wallet Horoscopes for Next Week — entry 1.
// Writes one line, at most 20 words, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week, your wallet will open the exchange app 47 times, buy nothing, and call it research.";

// The sealed scorer gates on 1–140 UTF-8 chars; the brief caps the line at
// 20 words. Refuse to write a line that would fail the gate instead of
// silently submitting an invalid entry.
const words = LINE.trim().split(/\s+/).length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (words > 20) throw new Error(`line has ${words} words, over the 20-word cap`);
if (bytes < 1 || bytes > 140)
  throw new Error(`line is ${bytes} bytes, outside the 1–140 gate`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
