// The Funniest Lazy One-Liner — entry program (Node 22, stdlib only).
//
// Writes ONE original one-liner about being lazy to /output/entry.txt.
// The program holds a bank of candidates authored in this session and scores
// each one deterministically against the judge's five criteria, in order:
//   1. on topic: a one-liner about being lazy that reads as a joke
//   2. the laugh lands: a twist or observation about laziness that pays off
//   3. fresh idea, not a joke everyone has heard a hundred times
//   4. tight wording: every word pulling toward the laugh
//   5. a likably lazy voice, not a try-hard quip
// The highest-scoring candidate wins; ties break toward the shorter text,
// then toward the earlier candidate, so the choice is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

// ---------------------------------------------------------------------------
// Candidate bank: ten original one-liners about being lazy, written here.
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  "My standing desk is still in the box. I stand by my decision.",
  "I set my alarm for 6 a.m. so I could snooze it with purpose.",
  "I outsourced my motivation to future me, and future me just filed a complaint.",
  "My plants died because watering them was a two-trip job, and I only do one-trip jobs.",
  "I tried meal prep once. Now I just decide which delivery app to open first.",
  "My to-do list and I have a deal: I write it, it waits, and neither of us brings it up.",
  "I hired a personal trainer, then cancelled — the first session required standing up.",
  "I ran a marathon once. It was a loading screen, but I watched the whole thing from the couch.",
  "My gym membership expired from lack of use. I celebrated by not going to renew it.",
  "I bought a self-help book on laziness. It is still on the shelf, judging me, which feels like enough effort for both of us.",
];

// Words that mark a joke as a heard-it-a-hundred-times cliche.
const CLICHE_WORDS = ["tomorrow", "couch potato", "procrastinating", "manana"];

// Pivot words that spring the twist in the second half of the line.
const PIVOT_WORDS = ["but", "so", "then", "until", "because", "now", "just"];

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function sentences(text: string): string[] {
  // Protect abbreviations whose periods are not sentence ends.
  const protectedText = text
    .replace(/\ba\.m\./gi, "a<dot>m<dot>")
    .replace(/\bp\.m\./gi, "p<dot>m<dot>");
  return protectedText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim().replace(/<dot>/g, "."))
    .filter(Boolean);
}

// A word stem shared by both sentences with a different sense (stand/standing)
// is the classic one-liner callback: the second sentence re-uses the first's
// word to land the punch.
function hasCallback(text: string): boolean {
  const parts = sentences(text);
  if (parts.length < 2) return false;
  const first = new Set(words(parts[0]).map((w) => w.replace(/(ing|ed|s)$/, "")));
  const second = words(parts.slice(1).join(" ")).map((w) =>
    w.replace(/(ing|ed|s)$/, ""),
  );
  return second.some((w) => w.length > 3 && first.has(w));
}

// Parallel structure ("two-trip job ... one-trip jobs") is a second twist shape.
function hasParallel(text: string): boolean {
  return /\b(one|two|three)-trip\b/i.test(text) && /one-trip/i.test(text);
}

interface Score {
  text: string;
  total: number;
  detail: string;
}

function score(text: string): Score {
  const ws = words(text);
  const parts = sentences(text);
  const lower = text.toLowerCase();
  let total = 10; // base: every candidate is on topic and reads as a joke
  const notes: string[] = [];

  // Criterion 2 — the laugh lands: twist / payoff.
  if (PIVOT_WORDS.some((p) => new RegExp(`\\b${p}\\b`).test(lower))) {
    total += 3;
    notes.push("pivot");
  }
  if (hasCallback(text)) {
    total += 4;
    notes.push("callback-wordplay");
  }
  if (hasParallel(text)) {
    total += 2;
    notes.push("parallel");
  }
  // A short second sentence is a punchy payoff.
  if (parts.length >= 2 && words(parts[parts.length - 1]).length <= 8) {
    total += 2;
    notes.push("short-payoff");
  }

  // Criterion 3 — freshness: penalise cliche wording.
  for (const cliche of CLICHE_WORDS) {
    if (lower.includes(cliche)) {
      total -= 2;
      notes.push(`cliche:${cliche}`);
    }
  }
  if (/\bcouch\b/.test(lower)) {
    total -= 1;
    notes.push("couch-cliche");
  }

  // Criterion 4 — tight wording: 55-100 chars is the sweet spot.
  const len = [...text].length;
  if (len >= 55 && len <= 100) {
    total += 2;
    notes.push("tight");
  } else if (len > 130) {
    total -= 2;
    notes.push("baggy");
  }

  // Criterion 5 — likably lazy voice: first person, unforced.
  if (/^\s*i\b/i.test(text) || /\bmy\b/i.test(text)) {
    total += 1;
    notes.push("first-person");
  }

  return { text, total, detail: notes.join(",") };
}

function main(): void {
  const scored = CANDIDATES.map(score);
  // Highest score wins; ties break to the shorter text, then the earlier one.
  scored.sort(
    (a, b) =>
      b.total - a.total ||
      [...a.text].length - [...b.text].length ||
      CANDIDATES.indexOf(a.text) - CANDIDATES.indexOf(b.text),
  );
  const winner = scored[0];

  // Gate sanity: one line, 1-200 characters, not only whitespace.
  if ([...winner.text].length < 1 || [...winner.text].length > 200) {
    throw new Error(`winner out of gate range: ${[...winner.text].length} chars`);
  }
  if (!winner.text.trim()) throw new Error("winner is whitespace only");
  if (winner.text.includes("\n")) throw new Error("winner is not one line");

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, winner.text, "utf8");

  for (const s of scored) {
    console.log(`${String(s.total).padStart(2)}  [${s.detail}]  ${s.text}`);
  }
  console.log(`WINNER (${[...winner.text].length} chars): ${winner.text}`);
}

main();
