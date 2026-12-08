// coding-agents-oneliner
//
// Writes one system-prompt sentence to /output/entry.txt: a single line an
// engineer can paste into a system prompt or CLAUDE.md unchanged. It targets
// the broken verification loop — an agent declaring work done while a
// regression it never ran for is still hiding in the code it touched.
//
// The sentence (kept under the 200-character gate):
//   "Before you say done, run the tests you touched, paste any failing
//    output, and name the one file your change could still break."
//
// Why this line: it closes the loop the agent would otherwise skip. Running
// the touched tests is the check, pasting failing output makes the result
// auditable instead of a bare claim, and naming the one file still at risk
// forces the agent to state its own blast radius instead of silently
// assuming none. Short enough to remember, concrete enough to act on.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const head = "Before you say done, run the tests you touched,";
const tail = "paste any failing output, and name the one file your change could still break.";

const sentence = `${head} ${tail}`;

const outPath = process.argv[2] ?? "/output/entry.txt";

if (sentence.length < 1 || sentence.length > 200) {
  throw new Error(`sentence must be 1-200 characters, got ${sentence.length}`);
}
if (sentence.trim().length === 0) {
  throw new Error("sentence must not be only whitespace");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, sentence, "utf8");

console.log(sentence);
console.log(`(${sentence.length} characters)`);
