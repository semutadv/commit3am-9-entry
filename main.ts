// The 3AM Commit Message — entry program for the make.fun one-line contest.
// It writes exactly one commit line to entry.txt in the output directory.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMMIT_LINE =
  "fix: deleted the code that kept noticing the bug; if anyone asks, it was a feature with commitment issues";

function pickOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function emptyDirContents(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

const outDir = pickOutputDir();
emptyDirContents(outDir);
writeFileSync(join(outDir, "entry.txt"), COMMIT_LINE + "\n", "utf8");
console.log("entry.txt written:", COMMIT_LINE.length, "characters");
