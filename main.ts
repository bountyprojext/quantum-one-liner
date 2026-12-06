// A quantum computer sits through its annual performance review.
// The three complaints are real operating facts in disguise:
// coherence lasts roughly a hundred microseconds, error correction
// can spend about a thousand physical qubits guarding one logical
// qubit, and superconducting hardware idles near 15 millikelvin.

const review =
  "At my performance review, Dana said I'm brilliant for 100 microseconds, " +
  "then forget the answer, need 1,000 colleagues to hold 1 thought, and " +
  "won't work above 15 millikelvin — colder than deep space. " +
  "Congratulations, Dana: you've hired a fridge that occasionally does maths.";

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Gate guard: exactly one line, between 1 and 280 characters.
if (review.includes("\n") || review.length < 1 || review.length > 280) {
  throw new Error(`entry must be one line of 1-280 chars, got ${review.length}`);
}

function deliver(target: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, review + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

// Prefer the grader's mount; fall back to a local folder when run by hand.
if (!deliver("/output/entry.txt")) {
  deliver("./output/entry.txt");
}

console.log(review);
