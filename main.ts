// One egg, upgraded in ninety seconds.
//
// Chili crisp does the heavy lifting — heat, crunch, and red oil in a
// single spoonful — and lime keeps it bright. This entry is just that
// one sentence; the script writes it to entry.txt inside
// MAKEFUN_OUTPUT_DIR and echoes it, using Node alone.

import * as fs from "node:fs";
import * as path from "node:path";

const breakfastLine =
  "Fry the egg in chili crisp, spoon the crunchy red oil over the yolk, and finish with lime — breakfast tastes like a night market in ninety seconds.";

// The contest wants the upgrade described in under 180 characters;
// check before writing anything so an edited line cannot slip past.
if (breakfastLine.length >= 180) {
  throw new Error(`entry line is ${breakfastLine.length} chars, not under 180`);
}

const targetDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || ".";

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(path.join(targetDir, "entry.txt"), breakfastLine + "\n", "utf8");
console.log(breakfastLine);
