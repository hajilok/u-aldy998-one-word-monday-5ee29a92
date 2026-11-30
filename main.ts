// SPDX-License-Identifier: MIT
// One Word Monday — the entry writes a single word that sums up Monday.
//
// Champion of the pairwise judge tournament (23 Gen-1 candidates, 3 Gen-2
// mutations, every matchup judged in both slot orders against the sealed
// judge brief in RULES.txt): "Mondread" — Monday + dread. Dread is the
// sharpest, most instantly recognised Monday feeling; the portmanteau keeps
// the Monday anchor audible in the first syllable, stays fresh against the
// obvious herd (tired / ugh / coffee), and works with no explanation attached.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Mondread";

// The gate refuses anything outside 1–16 characters or anything that is
// only whitespace, so fail loudly here instead of shipping a dead entry.
if (WORD.length < 1 || WORD.length > 16 || !/\S/.test(WORD) || /\s/.test(WORD)) {
  throw new Error(`entry word fails the 1-16 char single-token gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
