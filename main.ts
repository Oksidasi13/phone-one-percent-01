// SPDX-License-Identifier: MIT
// The phone gets one line to plead its case, so the blame, the hour and
// the unplugged wall end all have to arrive before the character cap.
import * as fs from "node:fs";
import * as path from "node:path";

const excuse =
  "Blame the flashlight: you spent 37% of me at 2 a.m. hunting for a charger whose cable was already in me, just not in the wall.";

if (excuse.trim().length === 0 || excuse.length > 140) {
  throw new Error(`excuse runs ${excuse.length} characters; 140 is the ceiling`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "entry.txt"), excuse, "utf8");
console.log(`entry.txt ready: ${excuse.length} characters`);
