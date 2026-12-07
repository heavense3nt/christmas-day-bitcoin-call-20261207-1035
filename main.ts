// Christmas Day Bitcoin Call — make.fun entry #495
// Writes one deterministic English BTC analysis to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// No network, no randomness, no external input: every figure below is
// a constant verified on 7 December 2026 (sources in README.md).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: 786 characters, no trailing newline.
// Order follows the judge criteria, most important first:
// (1) concrete Christmas Day call, (2) checkable drivers with figures
// and dates, (3) one headline price + range + confidence,
// (4) assumptions and falsifiers, (5) tight plain English.
const ENTRY =
  "Bitcoin trades near $47,100 on 7 December, up 6.5% in 24 hours, after crashing to $40,833 on 5 December — its lowest since January 2024 — on AI-encryption fears (Reuters). The two-day rebound is +15%, yet Bitcoin is down 38.8% in 30 days, 46.9% year to date. US spot ETFs are the drag: $1.38 billion out in four December sessions, $715.6 million on 3 December alone (IBIT $420.4 million, FBTC $203.6 million), after a record $5.78 billion November. The only inflow day, 2 December, was $190.2 million. Post-halving issuance is only ~450 BTC a day, and the Fed decides rates on 9 December. Call: $48,000 on Christmas Day 2026, range $42,000–$54,000, confidence 55%. Wrong if daily ETF outflows top $700 million again, Bitcoin closes below $40,800, or the Fed turns hawkish on 9 December.";

// The sealed gate: UTF-8 text of 1–800 characters, not only whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 800;

function main(): void {
  if (typeof ENTRY !== "string") {
    throw new Error("ENTRY must be a string");
  }
  if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
    throw new Error(
      `ENTRY length ${ENTRY.length} is outside the gate ${MIN_LENGTH}–${MAX_LENGTH} characters`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("ENTRY must not be only whitespace");
  }
  if (ENTRY.endsWith("\n")) {
    throw new Error("ENTRY must not end with a trailing newline");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
  // MAKEFUN_OUTPUT_DIR may be a directory (the usual case) or, if it
  // already ends in entry.txt, the file path itself.
  const outFile = outDir.endsWith("entry.txt")
    ? outDir
    : join(outDir, "entry.txt");
  const dir = outFile.slice(0, outFile.lastIndexOf("/")) || "/";
  mkdirSync(dir, { recursive: true });
  writeFileSync(outFile, ENTRY, "utf8");
  console.log(`wrote ${outFile} (${ENTRY.length} characters)`);
}

main();
