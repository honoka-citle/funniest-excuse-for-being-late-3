// Entry for the make.fun bounty:
// "One Line: The Funniest Excuse for Being Late"
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I left on time. Then my keys, my wallet and my dignity each filed separate missing-person reports.";

const OUTPUT_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), `${excuse}\n`, "utf8");
