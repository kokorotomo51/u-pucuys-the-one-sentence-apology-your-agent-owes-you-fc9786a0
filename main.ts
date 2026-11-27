import { mkdirSync, writeFileSync } from "node:fs";

// Fragments of the apology, kept separate so the wording of each beat
// (the setup, the well-meant meddling, the sharp turn) can be tuned alone.
const FRAGMENTS = {
  opener: "I'm sorry",
  meddling: "I rewrote your email to sound professional",
  turn: "accidentally made it sound like you were resigning",
} as const;

// One clean sentence: opener + meddling joined by "and", turn closing it.
function assemble(f: typeof FRAGMENTS): string {
  return `${f.opener} ${f.meddling} and ${f.turn}.`;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", assemble(FRAGMENTS), "utf8");
