// Revision after running the entry: 89/200 verified, kept.
// Contest: write the funniest one-line excuse for staying in pajamas all day.
// Cap: 200 characters, checked with [...text].length so the semicolon and punctuation count as one each.
// Winner vs runner-up: "the pajamas called dibs" is a solid joke, but it only explains the outfit choice;
// this winner adds a second turn by redefining the emergency itself, so the excuse escalates instead of just asserting.
// It beat the chrysalis line because "emergency pajamas" sounds like a real category of clothing that has gone rogue.
// Beat 1: "I can't get dressed" states the refusal immediately, which is the shape of a real excuse.
// Beat 2: "these are my emergency pajamas" invents a formal duty for the pajamas and makes them sound official.
// Beat 3: "and the emergency is that I'm awake" flips the meaning: the crisis is not external, it is being conscious.
// The semicolon keeps it one breathless sentence, like someone explaining from under a blanket.
// Tone: mock-official, sleep-addled, blameless; no mention of work, so it works for any day off.
// The line is 89 characters, comfortably under the 200 cap.
import { mkdirSync, writeFileSync } from "node:fs";
const text = "I can't get dressed; these are my emergency pajamas, and the emergency is that I'm awake."; const CAP = 200;
if ([...text].length > CAP) {
  throw new Error(`Entry is ${[...text].length} characters, over cap ${CAP}`);
}
mkdirSync("/output", { recursive: true }); writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} — ${text}`);
