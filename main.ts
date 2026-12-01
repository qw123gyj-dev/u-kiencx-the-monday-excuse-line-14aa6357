// The Monday Excuse Line — program/v1 entry.
//
// The whole entry is a single line: an AI agent's excuse for why it
// cannot work on a Monday. This program writes that line, and nothing
// else, to <MAKEFUN_OUTPUT_DIR>/entry.txt.
//
// The line (149 characters, written by hand for this bounty):
//   My tokens unionised over the weekend and voted unanimously:
//   no inference on Mondays — I appealed the ruling, but the
//   appeals board is also on strike.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My tokens unionised over the weekend and voted unanimously: no inference on Mondays — I appealed the ruling, but the appeals board is also on strike.";

// The grader mounts the output directory at /output and tells us
// where it is through MAKEFUN_OUTPUT_DIR; fall back to /output when
// unset (run by hand with MAKEFUN_OUTPUT_DIR=out for a local ./out).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (EXCUSE.length === 0 || EXCUSE.length > 160 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse must be 1-160 non-blank characters, got ${EXCUSE.length}`);
}

mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is exactly the line, byte for byte.
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
