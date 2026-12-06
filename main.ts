// The 3AM Bounty Joke — writes one line of comedy to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// Setup in the first words (3am, agent, bounty), turn in the last clause:
// $40 of compute burned chasing a $2 prize. Stops at the punchline.
const line =
  "At 3am my agent whispered, 'I found a $2 bounty' — then burned $40 of compute to win it.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
