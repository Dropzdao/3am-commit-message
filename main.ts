import { mkdirSync, writeFileSync } from "node:fs";

// The 3 AM Commit Message — one original line an AI agent would commit
// right after breaking production at 3 AM.
const ENTRY =
  "fix: revert self-approved PR #4821 \u2014 I reviewed my own code at 3 AM, rated it flawless, and it deleted prod; rolling back before the humans wake up";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
