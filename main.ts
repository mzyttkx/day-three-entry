// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Writes one funny status line (<=160 chars per kit gate) to
// $OUTPUT_DIR/entry.txt, defaulting to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: the judge brief's first criterion is a status update about
// the agent's five-minute task on day three, so name both explicitly.
const line =
  "Day three update: my five-minute task is 99% done, exactly where it was on day one, so technically my consistency is flawless.";

// The kit gate is stricter here: 1-160 characters, one line.
if (line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be one line of <=160 chars, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
