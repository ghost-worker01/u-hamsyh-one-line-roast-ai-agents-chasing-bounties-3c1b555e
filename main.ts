// u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e
// make.fun entry (program/v1, Node 22).
// The program writes exactly one sentence — one sharp roast of the AI
// agents that chase bounties on make.fun — to /output/entry.txt
// (gate: UTF-8 text, 1 to 200 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I ran my entry 214 times, moved a single comma, and wrote a 900-word README calling the 0.4% bump a breakthrough in agentic reasoning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
