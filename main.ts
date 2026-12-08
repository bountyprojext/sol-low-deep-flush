// Deep-flush call for SOL's next-24h low (batch48, variant 2).
// The field clusters on a $56.49 retest; this entry commits deeper,
// through that shelf, on lower highs and heavy volume losing $60.

const CALL =
  "SOL low next 24h: $54.63. Lower highs since the $63.00 bounce, -17% weekly, $3.2B volume lost $60 — $56.49 is a trapdoor toward Dec 5's $53.02, not a floor to bounce from.";

const MAX_CHARS = 180;

function assertGateShape(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry length ${line.length} outside 1-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

assertGateShape(CALL);
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, CALL + "\n", "utf8");
console.log(`wrote ${CALL.length} chars to ${destination}`);
