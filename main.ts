// Revision after running the entry: 145/200 verified, kept.
// Entry: funniest excuse for pajamas all day, cap 200.
// DS generated eight candidates and self-ranked them;
// I picked the neighbor pact over the dog-jeans version.
// Trash run at 7 a.m. is a painfully real starting scene.
// The neighbor saying "same" turns laziness into a treaty.
// A 12-hour pact gives the excuse a binding deadline.
// Too polite to break it is the human, relatable twist.
// Exactly one line, character count guarded in code.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I put them on to take out the trash at 7 a.m. and my neighbor said 'same,' and now we're in a 12-hour pajama pact we're both too polite to break.";
const CAP = 200;
if ([...text].length > CAP) throw new Error(`too long ${[...text].length}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
