// Your Houseplant's One-Line Review of You
// Entry: one line, at most 199 characters — the performance review a
// houseplant would write about its caretaker, in the plant's own voice:
// honest about the watering, the light and the neglect. The plant rates
// its human three stars, notes the rumour-grade watering and the sunless
// corner, and lands the punchline dry.
// The program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt) and validates it against the gate:
// UTF-8 text, 1-199 characters, a single line, not only whitespace.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Three stars. He waters me like a rumor, parks me where the sun never visits, then acts shocked when I drop a leaf. I am not dramatic. I am dehydrated.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if (line.length > 199) {
    throw new Error(`entry is ${line.length} chars, over the 199-char cap`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${target}`);
console.log(LINE);
