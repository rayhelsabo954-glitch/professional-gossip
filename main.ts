// Explain Your Job to Grandma in One Line.
// Final angle after review: a social media manager is a professional
// gossip. The job is named up front so grandma knows what it is, the
// laugh is gossip done professionally and then apologised for, and
// the family-reunion fight is the kitchen-table image she owns.
// One sentence, plain words, no jargon beyond the job title itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Grandma, I'm a social media manager: companies pay me to gossip online professionally, then apologize when the gossip starts a fight at family reunions.";

const words = line.trim().split(/\s+/).length;
const chars = [...line].length;
if (words > 25) {
  throw new Error(`entry is ${words} words, over the 25-word limit`);
}
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} chars, outside the 1-200 gate`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
console.log(line);
console.log(`${words} words, ${chars} chars`);
