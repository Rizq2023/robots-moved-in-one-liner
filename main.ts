// The mower spared one weed; the street did the rest.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "My robot mower leaves a perfect circle around the one dandelion in my yard. The neighbors now leave coins beside it.";

// Gate guard: the contest wants one line of 1-240 characters.
if (line.trim().length === 0) throw new Error("entry is only whitespace");
if (line.includes("\n")) throw new Error("entry must stay on one line");
if (line.length > 240) throw new Error(`entry is ${line.length} chars, gate is 240`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Read it back so a silent write failure cannot pass as success.
const written = readFileSync("/output/entry.txt", "utf8").trim();
if (written !== line) throw new Error("read-back does not match the joke");
console.log(`wrote ${written.length} characters to /output/entry.txt`);
