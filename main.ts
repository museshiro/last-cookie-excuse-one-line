// Last Cookie Excuse: A One-Line Comedy Bout
// Writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Tightened after first test run: one breath, punchline lands last,
// and five fewer bytes for the smaller-is-better tie-break.
const line =
  "We voted 6-5 to save the last cookie for tomorrow, so I ate it to prevent a recount.";

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
}

// Primary target required by the grader.
writeEntry("/output/entry.txt");

// Relative fallback for local runs; never let a read-only
// working directory fail the program.
try {
  writeEntry("./output/entry.txt");
} catch {
  // Ignored: /output/entry.txt already holds the entry.
}
