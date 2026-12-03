// The Most Honest Warning Label for Humans — a one-line entry for
// make.fun's "The Most Honest Warning Label for Humans".
//
// The whole entry is one warning label, the kind that should come
// printed on the box of a human being: it contains caffeine, spite
// and forty open browser tabs, it says "I'm fine" when it isn't, and
// its memory for what you said in 2019 is far better than its memory
// for its own promises. This program does one
// small job: it writes that label, exactly once and with no
// decoration, to entry.txt in the output directory, then reads the
// file back and complains on stderr if the text ever drifts outside
// the gate's limits (1 to 180 characters, a single line, real text).
//
// The line is a constant on purpose: the grader runs this program
// twice and expects the same bytes both times, and a warning label
// that changes between printings is not a warning, it is a rumour.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Contains caffeine, spite, and forty open browser tabs; says 'I'm fine' when it isn't, and remembers what you said in 2019. No refunds.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const written = readFileSync(target, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 180) {
  console.error(`entry.txt holds ${chars} characters, outside the gate's 1-180`);
} else if (written.includes("\n") || written.trim() !== written) {
  console.error("entry.txt is not one clean line");
} else {
  console.error(`entry.txt handed in: ${chars} characters, one line`);
}
