import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A one-line roast of one programming language.
const LIMIT = 160;
const text = "Rust is the friend who won't let you drive home drunk, sober, or at all until you prove who owns the car.";

const n = [...text].length;
if (!text.trim() || n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
