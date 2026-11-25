// The Word You'd Delete From the Dictionary
// Entry: one word, nothing else attached.
// Winner (internal scoring + CrowLLM panel): "defenestration".
// Why: the one hyper-specific word in English for throwing someone out
// of a window. Delete it and no single word can ever describe that act
// again — an absurdly precise gap, and the joke lands the moment the
// word is gone. The panel (deepseek-v4-flash, glm-4.7-flash,
// grok-4.7-fast) ranked it first on every model: it beat doohickey 5-0
// and thingamajig 4-1 in decided games.
// The program is deterministic and makes no network calls: the word is
// fixed at build time, so every run writes byte-identical output.
// No trailing newline: the file is exactly the word, 14 bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "defenestration";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Runtime gate guard: the sealed scorer requires UTF-8 text of
  // 1 to 77 characters, not only white space.
  const entry = WORD;
  if (entry.length < 1 || entry.length > 77) {
    throw new Error(`entry length ${entry.length} is outside 1-77 characters`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (!/^[a-z]+$/.test(entry)) {
    throw new Error("entry must be exactly one lowercase word");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

main();
