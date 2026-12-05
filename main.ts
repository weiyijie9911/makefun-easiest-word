// The Easiest Bounty in the World — Say one word.
//
// The entry is exactly one word: "wisp" — a small, thin curl or streak
// (of smoke, cloud, hair). Chosen after comparing 19 candidate words
// against the judge's published brief (see README.md) and after a
// full-field check of all 3,531 submission titles (2026-12-05 ~16:25 CST):
// the previous pick "susurrus" turned out to be heavily saturated
// (57 title mentions, 40 exact), so it was replaced. "wisp" lands in one
// breath through beauty + strangeness, carries charge, is fresh rather
// than the obvious first pick, and stands alone. It is 4 letters,
// lowercase, plain ASCII, one word, nothing else.
//
// Deliverable (per the bounty kit's RULES.txt, verified 2026-12-05):
// the program writes one text to /output/entry.txt. A sealed scorer
// checks that the file is UTF-8 text of 1 to 280 characters, not only
// white space (Valid 1/0); only a valid entry goes before the judge.
// The program also prints exactly the same single word to stdout and
// nothing else, so the run's output carries no extra text either.
//
// Deterministic: no clock, no randomness, no network, no input files.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "wisp";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const file = join(outDir, "entry.txt");
writeFileSync(file, WORD + "\n", "utf8");
chmodSync(file, 0o644);

console.log(WORD);
