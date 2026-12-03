// SPDX-License-Identifier: MIT
// sunscreen-vampire-20261203: writes one line that sells sunscreen to a
// vampire to /output/entry.txt for make.fun's "Sell Sunscreen to a Vampire"
// bounty. Node 22, standard library only, no dependencies, no network.
//
// The line (145 characters, single line, no trailing newline):
//   You've ghosted every brunch date since 1624. SPF 10,000 vampire
//   sunscreen ends that: finally text 'see you at noon,' hit the beach,
//   survive both.
//
// Why this angle: the vampire's real problem is framed as four centuries
// of ghosting daytime dates, not the usual coffin/mirror/garlic jokes.
// SPF 10,000 is the product promise, and the payoff is concrete — a noon
// text, the beach, and surviving both the date and the sun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You've ghosted every brunch date since 1624. SPF 10,000 vampire sunscreen ends that: finally text 'see you at noon,' hit the beach, survive both.";

// Gate guard: the sealed scorer accepts 1-199 UTF-8 characters on one
// line, not only whitespace. Fail loudly here rather than shipping a
// line the gate would refuse if the copy above is ever edited.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 199 || /[\r\n]/.test(LINE) || LINE.trim() === "") {
  throw new Error(`entry line violates the gate: ${charCount} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
