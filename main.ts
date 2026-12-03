// run241 — "Funniest Late Excuse: One Sentence, Judged"
// Writes one single-sentence excuse to /output/entry.txt.
// The excuse is a single string literal, so every run produces the exact
// same bytes. Gate: 1–199 characters, UTF-8, no trailing newline.
// The joke: the alarm did ring — the neighbour's parrot answered it first
// and resigned on my behalf. Alarm inverted, not broken; twist at the end.

const EXCUSE =
  "Sorry I'm late — my neighbour's parrot learned my ringtone, answered my 8 a.m. alarm call, and told my boss I'd already quit and moved to Lisbon.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Deno path: the grader sandbox runs TypeScript natively.
async function writeWithDeno(): Promise<boolean> {
  const deno = (globalThis as { Deno?: {
    mkdir(path: string, opts?: { recursive?: boolean }): Promise<void>;
    writeTextFile(path: string, data: string): Promise<void>;
  } }).Deno;
  if (!deno) return false;
  await deno.mkdir(OUT_DIR, { recursive: true });
  await deno.writeTextFile(OUT_FILE, EXCUSE);
  return true;
}

// Node path: local preflight and any Node-based runner.
async function writeWithNode(): Promise<void> {
  const fs = await import("node:fs/promises");
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.writeFile(OUT_FILE, EXCUSE, "utf8");
}

if (!(await writeWithDeno())) {
  await writeWithNode();
}
