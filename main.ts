import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus explains itself, in one sentence.
const line =
  "I swear I saw you, but you were half-hidden behind the noodle cart and I've been burned before by stopping for what turned out to be a waving plastic bag.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf-8");
