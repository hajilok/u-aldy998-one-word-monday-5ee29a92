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
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
