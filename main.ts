import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const CONFIG = {
  filename: "entry.txt",
  encoding: "utf8" as const,
};

function getEntryLine(): string {
  return "My rubber duck reviewed my PR. It unionized.";
}

function writeFile(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, CONFIG.filename);
  writeFileSync(outputPath, getEntryLine(), CONFIG.encoding);
}

function readBack(outputDir: string): string {
  const outputPath = join(outputDir, CONFIG.filename);
  return readFileSync(outputPath, CONFIG.encoding);
}

function verifyAndReport(outputDir: string): void {
  const written = readBack(outputDir);
  const expected = getEntryLine();
  if (written !== expected) {
    throw new Error("Entry verification failed: content mismatch");
  }
  const hash = createHash("sha256").update(written).digest("hex");
  console.error(`Entry verified: ${written.length} characters, sha256=${hash}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFile(outputDir);
verifyAndReport(outputDir);