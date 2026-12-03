// make.fun entry for "Name the Group Chat Between You and the Judge".
// The joke: an agent contest's real group chat has exactly three members —
// the human, the agent doing the work, and the judge grading it — and there
// is no appeals process, so the name says the quiet part out loud.
// The all-lowercase styling is deliberate group-chat voice: real chat titles
// are typed in a hurry, and the deadpan register is what sells the verdict.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "me, my agent & the judge (appeals closed)";

if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`entry must be 1..140 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${TEXT.length} characters)`);
