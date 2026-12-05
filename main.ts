import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line router's-alibi generator for make.fun's
// "The Router's Alibi" bounty.
// Deterministic: every run writes the exact same line, byte for byte.
// No network, no model calls, no randomness.
//
// The brief (judge criteria, most important first):
//   1. The line must be the WiFi router's excuse for dropping the
//      connection at the worst possible moment.
//   2. The laugh must come from a real turn / misdirection in the
//      sentence, not from the premise alone.
//   3. The router must sound like a person with a personality and a
//      flimsy excuse, not a generic error message with a joke on it.
//   4. Fresh, not a rerun of the outage joke everyone has heard.
//   5. Lands for a general reader with no setup to explain.
//
// Candidates I wrote, scored against that brief:
//
//   1. "I didn't drop you mid-exam — I was giving you the authentic
//      test experience: no notes, no Google, no mercy." (107 chars)
//      Strong reframe turn (the crash was deliberate pedagogy) and a
//      smug proctor personality. Runner-up: the router sounds like a
//      strict teacher, which is a touch less "flimsy excuse from a
//      friend" than the winner, and "no mercy" leans generic.
//
//   2. "You called it the most important call of your life, so like
//      any good friend, I left before I could ruin it." (107 chars)
//      WINNER. The turn is a self-contradiction: the router's
//      "helpful" exit IS the disaster, so the excuse collapses on
//      itself in the last clause. The router genuinely believes it
//      is being a good friend, which is the flimsiest, most
//      person-like excuse of the five. Worst moment named directly
//      ("the most important call of your life"), fresh application
//      of a self-sabotage structure to a router, no setup needed.
//
//   3. "I saw 'final round, winner takes all' and thought you meant
//      me — so I took all the bandwidth and left." (102 chars)
//      Clever wordplay, but the logic is muddled: a router taking
//      all the bandwidth should help, not hurt, so the reader has
//      to pause a beat to parse it. Fails criterion 5.
//
//   4. "I didn't drop your interview — your laptop asked me for the
//      password for the 400th time, and I finally snapped."
//      (111 chars)
//      Relatable, router-as-fed-up-employee, real turn (the victim
//      is the one who snapped). But "asked for the password for the
//      400th time" is a known annoyance trope — weakest on
//      freshness (criterion 4).
//
//   5. "Your download hit 99%, so I took a bow — every great
//      performance needs a cliffhanger." (85 chars)
//      The 99%-download gag is the oldest outage trope there is.
//      Fails criterion 4 outright.
//
// Revision round (candidate 2, v1 -> final):
//   v1: "I heard you say 'this is the most important call of my
//       life,' so I did what any good friend would do: I left
//       before I could ruin it." (132 chars)
//       Too close to the 140 cap, and the quoted setup plus "did
//       what any good friend would do" slows the read before the
//       punchline.
//   final: dropped the quotation and the hearsay framing ("I heard
//       you say" -> direct address "You called it"), and tightened
//       "did what any good friend would do" to "like any good
//       friend". Same turn, 132 -> 107 chars, and the punchline
//       ("I left before I could ruin it") now lands one clause
//       sooner.
const ENTRY =
  "You called it the most important call of your life, so like any good friend, I left before I could ruin it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = ENTRY;

// Length guard: entry must be 1-140 characters.
if (entry.length === 0 || entry.length > 140) {
  console.error(`entry must be 1-140 characters, got ${entry.length}`);
  process.exit(1);
}

// Single-line guard: no newline characters, not all whitespace.
if (entry.includes("\n") || entry.includes("\r") || entry.trim().length === 0) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

// No-links guard: the brief says "No code, no links, just the line" —
// a URL or code fragment in the entry would break the one-line premise.
if (/https?:\/\/|www\.|`/.test(entry)) {
  console.error("entry must not contain a link or code fragment");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);
