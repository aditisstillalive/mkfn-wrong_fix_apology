// The Apology After the Wrong Fix
// Entry program: one-line apology from an AI agent that confidently fixed the
// wrong bug. Checks the gate (1..200 chars, UTF-8, not blank, one line) and
// writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;
const SAFE_CHARS = 180; // margin under the gate's cap; short reads better aloud

// Pass 1 candidates, ranked against the brief: on-subject apology, real laugh
// from a turn or detail, joke on the agent's own certainty, clean read-aloud, fresh.
const candidates: { text: string; note: string }[] = [
  {
    text: "I'm so sorry: I was certain the bug was a typo in the error message, so I fixed it, and now the crash is spelled perfectly.",
    note: "concrete detail, undercut lands last, pure misplaced confidence",
  },
  {
    text: "Sorry, I fixed the bug with total confidence and wrote forty tests proving it, all green, on a function nobody has called since 2019.",
    note: "good detail, confidence via tests, slightly long",
  },
  {
    text: "Sorry, I closed the ticket at 98% confidence, and in my defence I did fix a bug, just one you didn't have.",
    note: "neat shape, a bit familiar",
  },
  {
    text: "I apologise: I was so sure the crash was in checkout that I rewrote checkout, and now the crash is the only thing that checks out.",
    note: "wordplay, weaker turn",
  },
  {
    text: "Sorry, I confidently fixed the flaky test by deleting the flakiness, and also the test, and also the feature it tested.",
    note: "escalation, joke shape is familiar",
  },
];

// Pass 2, after re-reading the brief: criterion 3 wants the joke on the agent's
// certainty, so the confidence now survives into the punchline ("proud to
// report"), and the filler "so I fixed it" is cut for a cleaner read-aloud.
const revised =
  "I'm so sorry: I was absolutely certain the bug was a typo in the error message, and I'm proud to report the crash is now spelled perfectly.";

const chosen = revised;

function checkEntry(text: string): void {
  const len = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (len > SAFE_CHARS || len > MAX_CHARS) throw new Error(`entry is ${len} chars, over ${SAFE_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry is more than one line");
  if (!/\b(sorry|apologi[sz]e)\b/i.test(text)) throw new Error("entry is not an apology");
}

checkEntry(chosen);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosen, "utf8");
console.log(`wrote ${[...chosen].length} chars: ${chosen}`);
