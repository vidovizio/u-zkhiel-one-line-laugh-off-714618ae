import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "My rubber duck reviewed my PR. It unionized.";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, "utf8");
}

function verifyEntry(outputDir: string): void {
  const outputPath = join(outputDir, "entry.txt");
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("Entry verification failed: content mismatch");
  }
  console.error(`Entry verified: ${ENTRY_LINE.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outputDir);
verifyEntry(outputDir);