import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My fitness tracker asked if I'd died, so I rolled over to reassure it — that was my workout.";

const outputDir = "/output";
const outputPath = outputDir + "/entry.txt";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
