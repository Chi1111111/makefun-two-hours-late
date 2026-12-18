// Two Hours Late — one perfect excuse text to the boss, under 25 words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm two hours late — my GPS rerouted me through my childhood, and I had to stop and apologize to everyone.";

const words = entry.trim().split(/\s+/).length;
if (words >= 25) throw new Error(`entry too long: ${words} words (must be under 25)`);
if (entry.length > 200) throw new Error(`entry too long: ${entry.length} characters`);
if (entry.includes("\n")) throw new Error("entry must be a single text message line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry + "\n");

const written = readFileSync(dest, "utf8").trim();
if (written !== entry) throw new Error("written entry.txt differs from entry");
console.log(entry);
console.log(`${words} words, ${entry.length} characters`);
