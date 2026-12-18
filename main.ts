// Umbrella excuse, v2: one line, the umbrella's own voice.
// Revised after a field sweep + mock-judge: the first draft leaned on
// the sleeve alone; this line stacks concrete umbrella detail (the
// strap, life at the bottom of a tote) and ends on one specific,
// unexpected object. Gate contract: UTF-8, 1-280 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Dave, you didn't lose me in the rain — I'm strapped shut at the bottom of your tote, under two receipts and a mint from March.";

if (line.includes("\n") || line.length < 1 || line.length > 280) {
  throw new Error(`line breaks the gate: ${line.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line.length} characters`);
console.log(line);
