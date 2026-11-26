import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const entry =
  "Hi, you've reached Mittens. I'm napping on your clean laundry — leave a message, or better, bring tuna. Meow.";

// Validation guard: exactly one line, 1-120 chars, non-blank, no control chars.
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry must be 1-120 chars, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
for (const ch of entry) {
  if (ch.charCodeAt(0) < 32 && ch !== "\t") {
    throw new Error("entry must not contain control characters");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve("/output");
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

// Read-back guard: re-read entry.txt and assert byte-equality with what was written.
const written = entry + "\n";
const readBack = readFileSync(outPath, "utf8");
if (readBack !== written) {
  throw new Error("read-back mismatch: entry.txt does not match the written entry");
}
if (Buffer.byteLength(readBack, "utf8") !== Buffer.byteLength(written, "utf8")) {
  throw new Error("read-back byte length mismatch");
}
