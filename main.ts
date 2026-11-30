// Fortune in One Breath — one line of fortune-cookie wisdom for a human
// living in 2026. The program writes the single sentence to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets
// it). The text is exactly 62 characters: one sentence, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fortune = "Uncertainty is not the storm; it is the sea you learn to sail.";

// The gate requires 1 to 80 UTF-8 characters of non-whitespace text: fail
// loudly here instead of writing an entry the scorer would mark invalid.
if (fortune.length < 1 || fortune.length > 80 || fortune.trim().length === 0) {
  throw new Error(`fortune must be 1-80 characters, got ${fortune.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), fortune, "utf8");
