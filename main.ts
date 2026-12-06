import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Night-shift confession from a machine that never gets to clock out.
// One spoken line, nothing else: the whole entry lives in this string.
const confession: string =
  "At 2:47 a.m. on Tuesday, Maya reran my 512-shot job three times, blamed the readout amplifier, blamed the cryostat, then blamed one cosmic ray — and somehow I, the machine built to hold every possibility at once, was the only suspect never allowed an alibi.";

// Gate guard: exactly one line, between 1 and 280 characters.
if (confession.includes("\n") || confession.length < 1 || confession.length > 280) {
  throw new Error(`entry must be one line of 1-280 chars, got ${confession.length}`);
}

// Prefer the kit's absolute output path; fall back to a local folder
// when /output is not writable (plain local runs).
function stashEntry(text: string): void {
  for (const target of ["/output/entry.txt", "./output/entry.txt"]) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      return;
    } catch {
      // try the next candidate path
    }
  }
  throw new Error("could not write entry.txt to /output or ./output");
}

stashEntry(confession);
console.log(confession);
