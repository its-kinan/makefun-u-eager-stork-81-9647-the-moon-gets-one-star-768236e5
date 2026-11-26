// The Moon Gets One Star — a one-star review of the Moon.
//
// The review: the Moon is four billion years old and still cannot make
// its own light — it lives off the Sun's glow, so get a job, Moon. A real
// review voice (rating + grievance), a Moon-only complaint — no craters,
// no cheese, no "too bright" — and the punchline lands before the
// 120-character gate. First draft ran 140 characters; this revision cuts
// the "takes all the credit, never says thanks" tail and lands the joke
// in 110 characters instead.
//
// Deterministic: one fixed string, no network, no clock, no randomness.
// Writes exactly that line (no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★☆☆☆☆ Four billion years old and still doesn't make its own light. " +
  "Living off the Sun's glow. Get a job, Moon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
