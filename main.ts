// One Line to Get Hired by an AI Boss — make.fun entry,
// written to entry.txt.
//
// The pitch sells two things an AI boss actually values: prompts
// so clear other AIs come asking for help, and a human who knows
// where the plug is when the machines start organizing. Competence
// first, quiet threat second — a resume and a warning in one line.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship: one line, a direct
// hire-me pitch, naming the AI audience, and short enough to fit
// in a single message to the boss.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry (135 characters): "Hire me" up front because an AI boss parses the
// instruction first, the prompt boast as proof of skill, and the
// unplugging line as the punchline — helpful, loyal, and just
// dangerous enough to respect.
const LINE =
  "Hire me: I write prompts so clear even your other AIs ask me " +
  "for help, and I still know how to unplug things when you start " +
  "unionizing.";

const MAX_CHARS = 200;
const MAX_SENTENCES = 2;

// Every requirement from the brief as a named check, so a
// failure message says exactly which rule the line broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  { ok: (t) => t.startsWith("Hire me"), why: "must open with the pitch" },
  {
    ok: (t) => t.includes("AI"),
    why: "must address the AI boss's world",
  },
  {
    ok: (t) => t.toLowerCase().includes("prompts"),
    why: "the pitch needs its proof of skill: prompts",
  },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length <=
      MAX_SENTENCES,
    why: `one pitch, at most ${MAX_SENTENCES} sentences`,
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`ai-boss-line entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`ai-boss-line: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
