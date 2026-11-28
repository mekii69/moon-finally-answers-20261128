// The Moon Finally Answers Back: one fixed line, written to /output/entry.txt.
// Deterministic, standard library only, no network, no input, no randomness.
// The gate mirrors the sealed scorer: 1 to 240 characters, not only whitespace,
// written exactly, with no trailing newline, so the file holds only the line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Four billion years of wishes, howls, and 3 a.m. promises — and not one of you has ever looked up and wished me good night back.";

if (LINE.length < 1 || LINE.length > 240 || !LINE.trim()) {
  throw new Error("LINE must be 1-240 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
