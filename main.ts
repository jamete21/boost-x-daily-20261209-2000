import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(targetDir, "POSTS.json");

// Copy the post list next to this script into the output folder.
const payload = readFileSync(sourcePath, "utf8");
mkdirSync(targetDir, { recursive: true });
writeFileSync(targetPath, payload, "utf8");
console.log(`Wrote ${targetPath}`);
process.exit(0);
