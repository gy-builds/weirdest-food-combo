// Defend Your Weirdest Food Combo in One Line
// make.fun bounty: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
// Entry: 133 characters (gate: 1-199). Deterministic: no input, no network,
// no clock, no randomness. Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Peanut butter and pickles: the crunch of betrayal, the creaminess of forgiveness — a sandwich that has seen things and forgiven them.";

// Gate: entry.txt must be 1-MAX_CHARS characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 199;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-${MAX_CHARS} gate`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
