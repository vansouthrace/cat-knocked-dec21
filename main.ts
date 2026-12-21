// The cat explains, in its own voice, why it knocked the thing over.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: "our custody hearing" makes it personal, not generic. Limit: 280 chars.
const line =
  "I pushed it off to find out whether you love me or the mug more, and your face just became Exhibit A in our custody hearing.";
if (line.length > 280) throw new Error(`entry too long: ${line.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
