import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the voice of the last slice of pizza left in the box.
// The twist: it wasn't skipped for being cold — everyone was too polite
// to take the last one, so the slice is stuck being the polite casualty.
const LINE =
  "I'm the last slice in the box nobody took — not because I'm cold, but because everyone was too polite to admit they wanted me twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
