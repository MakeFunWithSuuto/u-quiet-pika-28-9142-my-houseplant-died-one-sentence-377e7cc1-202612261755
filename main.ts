import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was thriving until you checked your doorbell camera from Spain and had the first man who ever watered me arrested for burglary.";

// Same bounds as the gate: 1 to 200 characters, not only white space, on one line.
const length = [...EXCUSE].length;
if (!EXCUSE.trim() || length > 200 || EXCUSE.includes("\n")) {
  throw new Error(`entry must be one line of 1 to 200 characters, got ${length}`);
}

const outputDir = process.env.OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, EXCUSE, "utf8");
