import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The printer checked my calendar, saw the deadline, and chose this exact morning to have its midlife crisis.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
