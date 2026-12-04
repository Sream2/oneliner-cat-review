import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Review, Written by the Cat — make.fun entry. Writes the entry text deterministically.
const text = "★☆☆☆☆ He bought a $400 chair, then sat in mine. My keyboard bed is warm, but he keeps typing on it.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
