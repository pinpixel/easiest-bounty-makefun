import { mkdirSync, writeFileSync } from "node:fs";

// Exactly one word: the best single word I can choose.
const line = "Apricity";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
