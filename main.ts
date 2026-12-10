import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The printer checked my calendar, saw the deadline, and chose this exact morning to have its midlife crisis.";

if (SENTENCE.length < 1 || SENTENCE.length > 160) {
  throw new Error(`Sentence must be 1-160 characters, got ${SENTENCE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
