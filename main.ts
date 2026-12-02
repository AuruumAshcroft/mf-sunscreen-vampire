// mf-sunscreen-vampire — make.fun entry: Sell Sunscreen to a Vampire.
// Writes one line to /output/entry.txt.
// Gate: UTF-8 text, 1-199 characters, a single line, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Vampire, this SPF 100 is your passport to daylight — one dab and you can finally watch your kid's soccer game without bursting into flames.";

function main(): void {
  const text = ENTRY;
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  // Read back and confirm the file holds exactly the entry (no trailing
  // newline, no encoding surprise) before reporting success.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== text) {
    throw new Error("verification failed: /output/entry.txt differs from entry");
  }
}

main();
