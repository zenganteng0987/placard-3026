import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-sentence museum wall card from the year 3026, explaining a 2026
// rice cooker to future archaeologists. Written as a single constant so
// the program always emits exactly this text, one line, no trailing
// newline, inside the competition's 1-280 character gate.
const SENTENCE =
  "This rice cooker, a lidded electric pot whose single button springs up when the rice is done, kept one pot of rice warm all day beside its plastic rice paddle while its owners ate from it at every meal and never once washed the measuring cup.";

// The grader runs `node main.ts` and reads /output/entry.txt.
// ENTRY_OUTPUT exists only so the sentence can be tested locally
// into a scratch folder; with no override it writes the real path.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, SENTENCE, "utf8");
