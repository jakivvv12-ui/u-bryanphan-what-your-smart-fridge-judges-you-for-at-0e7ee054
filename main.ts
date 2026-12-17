import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Fourth time at 2 AM: I lit the whole kitchen so you could watch the yogurt not move.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
