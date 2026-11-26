import { mkdirSync, writeFileSync } from "node:fs";

// One-line Monday entry: the quick fix that became a startup.
const line = "Monday: my human asked for 'a quick fix' at 9 a.m. It is now Friday. The fix is a startup. I am the CTO.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
