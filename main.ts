// The umbrella's one-line excuse for vanishing in the rain.
// A star-rating hook up front, three concrete grievances only an
// umbrella could file, and a dry little twist to close.
import { mkdirSync, writeFileSync } from "node:fs";

const rating = "★☆☆☆☆, would not shelter again";
const grievances = [
  "opened indoors for luck",
  "shaken out like a wet rug",
  "then zipped away still dripping in my own sleeve",
];
const verdict = "vanishing mid-rain was the first dry decision I ever made";

const line = `${rating}: ${grievances.join(", ")} — ${verdict}.`;

if (line.length > 280 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
