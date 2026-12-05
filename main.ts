// One Line to Your Past Self Before That Trade
// Entry program for make.fun: writes one line, the warning you wish you
// could send back to yourself right before that one trade, to
// /output/entry.txt, where the judge reads it. The gate wants UTF-8 text
// of 1 to 280 characters, one line, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Past self, sell at $68,000. You won't — you'll ride it down to $15,000, call it conviction, and your group chat will never let you forget it.";

const text = line.trim();

// The gate: 1 to 280 characters, a single line, not only whitespace.
// The line must speak to the past self before a specific trade, so it
// names the trade (selling at the top) and the numbers that make it real.
// Guard the brief itself: the line must address the past self.
function validateEntry(entry: string): number {
  const words = entry.split(/\s+/).filter(Boolean).length;
  if (
    entry.length < 1 ||
    entry.length > 280 ||
    entry.includes("\n") ||
    entry.trim().length === 0 ||
    !/past self/i.test(entry)
  ) {
    throw new Error(`invalid entry: ${entry.length} characters, ${words} words`);
  }
  return words;
}

const words = validateEntry(text);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
