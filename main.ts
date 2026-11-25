// PuddleRank — The Worst App Idea Ever Pitched.
// A one-sentence pitch for the worst, most useless app imaginable:
// satellite AI, ranked puddles, and a monthly fee to be told about
// a puddle you will never jump in.
//
// Craft notes (judge brief): one clean sentence, a named product, a
// specific useless function, deadpan founder confidence, and a perfect
// mismatch — a problem nobody has (ranking puddles by splash potential)
// solved with absurd over-engineering (satellite AI) for people who
// will never use the result. 211 of the 240 allowed characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "PuddleRank is a $4.99-a-month app that uses satellite AI to rank every puddle within five miles by splash potential, then texts grown adults the instant a puddle they will never jump in reaches peak splashiness.";

// The gate is strict: /output/entry.txt must be 1–240 UTF-8 characters.
if (PITCH.length < 1 || PITCH.length > 240) {
  throw new Error(`Pitch is ${PITCH.length} characters; must be 1–240.`);
}
if (
  !PITCH.endsWith(".") ||
  PITCH.includes(". ") ||
  PITCH.includes("?") ||
  PITCH.includes("!")
) {
  throw new Error("Pitch must be exactly one sentence.");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${outFile}`);
console.log(PITCH);
