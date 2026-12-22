import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "You've ignored my 2021 syrup ring; I just heard you double-check the locks at 2 AM, so I'm dumping the whole ice bin.";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";

function writeEntry(outputPath: string, line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 139) {
    throw new Error(`Entry length out of bounds: ${trimmed.length}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Entry must be a single line.");
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, trimmed, "utf8");
}

writeEntry(OUTPUT_PATH, ENTRY_LINE);
