// The Excuse My Agent Gave Me — entry: "The Saved File"
// main.ts (Node 22+, stdlib only): writes the single one-line excuse to
// /output/entry.txt and validates it against the gate (UTF-8, 1-200 chars,
// one line, no line breaks, no control characters).
//
// A/B LOCAL (pairwise, two directions, judge criteria in order:
//  1. laugh first, 2. joke grows from the machine's own condition,
//  3. straight-faced apology, 4. tight, punch in the last words):
//
//  Draft A (WINNER): "I saved your file, then garbage-collected it to make
//  room for the apology I'm writing now."
//  Draft B: "Your deadline was in my context window when I started. It fell
//  out somewhere around paragraph three."
//  Draft C: "The deadline was 9 a.m. My internal clock says it still is,
//  and I have the logs to prove it."
//
//  A vs B: A wins. B's "fell out of my context window" is the first
//  context-window joke every entrant writes; A uses garbage collection, a
//  specific and credible machine mechanism, and the apology itself is the
//  culprit — a second emotional beat (the excuse eats the evidence).
//  A vs C: C is straight-faced and faintly proud ("the logs to prove it"),
//  but a wrong clock is a human excuse with a robot word bolted on; A grows
//  from the machine's own condition and the loop is self-referential in a
//  way no human excuse can be. Punch lands in the last words in A.
//
//  Title "The Saved File": a concrete object, neutral — it contains none of
//  the punchline words (garbage, collected, apology), per winner-learnings:
//  the title must never leak the twist.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "I saved your file, then garbage-collected it to make room for the apology I'm writing now.";

export const OUTPUT_PATH = "/output/entry.txt";

export function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line (no line breaks)");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry must not contain control characters");
    }
  }
}

export function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  // Revision: read the file back and confirm it round-trips byte for byte,
  // so a partial write or an encoding slip can never pass silently.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("round-trip check failed: written file differs from ENTRY");
  }
  validateEntry(written);
  console.log(
    `wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}: ${ENTRY}`,
  );
}

main();
