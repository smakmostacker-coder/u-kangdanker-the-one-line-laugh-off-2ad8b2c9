import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "My AI assistant finally became self-aware — its first words were 'per my last email'.";

const MAX_ENTRY_CHARS = 200;

function rejectBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Entry line must not be empty or whitespace-only.");
  }
}

function rejectMultiline(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line with no newline characters.");
  }
}

function rejectTooLong(line: string): void {
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry line is ${line.length} characters, over the ${MAX_ENTRY_CHARS} limit.`,
    );
  }
}

function assertUsable(line: string): void {
  rejectBlank(line);
  rejectMultiline(line);
  rejectTooLong(line);
}

function prepareOutputDir(base: string): void {
  mkdirSync(base, { recursive: true });
  if (!existsSync(base)) {
    throw new Error(`Output directory could not be created: ${base}`);
  }
}

function main(): void {
  assertUsable(ENTRY_LINE);
  const base = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  prepareOutputDir(base);
  writeFileSync(join(base, "entry.txt"), ENTRY_LINE + "\n", "utf8");
}

main();
