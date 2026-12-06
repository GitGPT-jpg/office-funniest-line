// SPDX-License-Identifier: MIT
// Entry for "The Funniest Line in the Office".
// Writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "HR said our open-plan office 'fosters collaboration,' which is why I now know Dave's ringtone, his lunch order, and his divorce timeline.";

const MAX_CHARS = 200;

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // A relative override is resolved against this script's directory,
  // never against the process working directory.
  return resolve(scriptDir, raw);
}

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`entry is ${LINE.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read back and verify: the gate rejects anything that is not
  // UTF-8 text of 1-200 characters, so confirm the bytes on disk.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the line");
  }
  console.log(`Wrote ${LINE.length} chars to ${outPath}`);
}

main();
