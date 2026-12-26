import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't die of thirst during your two weeks in Maui; I died of humiliation on day eleven when your brother watered the plastic fern a third time and praised its resilience.";

const outputDir = process.env.OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, EXCUSE, "utf8");
