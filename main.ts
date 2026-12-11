// One Line: The Moon's Review of Earth — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note (revision):
// The joke is scale: four billion years of tides against one species arguing
// with a phone-sized rectangle, and the flat 3-star rating keeps the Moon
// unimpressed rather than poetic. Kept "smaller" over "tiny" so the Moon's
// vantage point, not the phone, does the diminishing.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Four billion years of tides, and the one species that looked back spends its nights arguing with a smaller glowing rectangle. 3 stars.";

// The sealed gate accepts only UTF-8 text of 1 to 140 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-140`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
