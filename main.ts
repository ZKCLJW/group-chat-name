// Name the Group Chat Between You and the Judge AI — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a group-chat name in real chat-title voice —
// lowercase, unbothered, and honest about who actually holds the power.
// Three members are named, but only one of them gets the last word, and
// the parenthetical admits it before the first message is even sent.
// The voice is deliberate: nobody titles a real group chat like a press
// release, so the name stays in the register of an actual phone — the
// joke lands because it sounds like something already on your screen.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..140 characters, a single line, not only whitespace.
const TEXT = "me, my agent & the judge (appeals closed)";

const LIMIT = 140;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
