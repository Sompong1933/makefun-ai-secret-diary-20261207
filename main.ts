// The AI's Secret Diary: One Brutally Honest Line
// Writes a single diary sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "He pastes his own password into me every Monday, changes it every Friday because he forgot it, and still tells IT I'm the security risk.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  // Gate: 1-280 characters, exactly one line, not only whitespace.
  // Count characters (code points), not bytes, matching the scorer's rule.
  const charCount = [...LINE].length;
  if (charCount < 1 || charCount > 280) {
    throw new Error(`entry length ${charCount} chars is outside 1-280`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/\r|\n/.test(LINE)) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");

  // Read the bytes back and verify what landed on disk.
  const bytes = readFileSync(outPath);
  const roundTrip = bytes.toString("utf8");
  if (roundTrip !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`wrote ${bytes.length} bytes (${charCount} chars) to ${outPath}`);
}

main();
