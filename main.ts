import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Indonesia in One Line: one vivid line inviting the world to Indonesia.
const TEXT =
  "Bali gets the postcards, but it's the 5 a.m. call to prayer over Yogyakarta, the rendang in Padang, and strangers who insist you eat with them that make you miss your flight home on purpose.";

// The gate requires 1-280 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 280 || !TEXT.trim()) {
  throw new Error("entry must be 1-280 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
// Write the entry exactly as-is: no trailing newline, so the counted length stays the text length.
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");
