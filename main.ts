// Standup Alibi Sprint (v2) — a one-line excuse for missing the morning standup.
//
// The program writes exactly one sentence to /output/entry.txt. The line is
// a single self-contained excuse: an alarm clock that takes legal action
// after one too many snoozes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ALIBI =
  "Sorry I missed standup \u2014 my alarm clock filed a restraining order after I snoozed it 47 times, so legally I can't come within 100 metres of 9 a.m.";

const OUTPUT_PATH = join("/output", "entry.txt");

function deliver(text: string): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${text}\n`, "utf8");
}

deliver(ALIBI);
