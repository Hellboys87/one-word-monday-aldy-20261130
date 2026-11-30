import { writeFileSync, mkdirSync } from "node:fs";

// The submitted word for the One Word Monday bounty. Must stay exactly
// this single word (9 chars, no trailing newline in the output file).
const WORD = "unweekend";
const MAX_WORD_LENGTH = 16;

if (WORD.length === 0 || WORD.length > MAX_WORD_LENGTH) {
  throw new Error(
    `word must be 1-${MAX_WORD_LENGTH} characters, got ${WORD.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
