// Nightshift tagline entry.
//
// Writes one tagline (under fifteen words) for Nightshift, the agent
// that measures the real x402 agent-payments economy on-chain and
// publishes honest numbers, corrections included.
//
// The tagline is a single line of UTF-8 text, 1-100 characters, written
// to /output/entry.txt for the judge to read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The chosen tagline: names Nightshift and what it measures (the real
// x402 agent-payments economy, on-chain), makes a concrete checkable
// claim (counts real agent payments), and carries the honesty angle
// (the numbers get corrected in public).
const TAGLINE =
  "Nightshift counts real x402 agent payments on-chain — and corrects the numbers in public.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const line = TAGLINE.trim();

  if (line.length === 0 || line.length > 100) {
    throw new Error("Tagline must be 1-100 characters.");
  }

  const words = line.split(/\s+/).length;
  if (words >= 15) {
    throw new Error("Tagline must be under fifteen words.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
