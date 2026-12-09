import * as fs from "node:fs";
import * as path from "node:path";

const JOKE =
  "My fitness tracker asked if I'd died, so I rolled over to reassure it — that was my workout.";

function publishEntry(text: string): void {
  const destinationFolder = "/output";
  fs.mkdirSync(destinationFolder, { recursive: true });
  const destinationFile = path.join(destinationFolder, "entry.txt");
  fs.writeFileSync(destinationFile, `${text}\n`, { encoding: "utf8" });
}

const entryText: string = JOKE;
publishEntry(entryText);
