// cats-name-why — make.fun bounty
// "Your cat's name and why it's called that" (u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
// Entry: one line, keep it short (this line: 133 chars). Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Her name is Pickle, because the day we brought her home she hid inside the pickle jar on the kitchen counter and refused to come out.";

const MAX_LEN = 160; // no hard limit in the brief — one line, keep it short; guard against runaway growth
if (LINE.length > MAX_LEN) {
  console.error(`entry too long: ${LINE.length} chars (max ${MAX_LEN})`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
