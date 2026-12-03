// The Alarm Clock's Funniest Excuse - make.fun entry program.
// Node 22 standard library only; no dependencies.
// Emits one line, spoken by the alarm clock itself, into
// $MAKEFUN_OUTPUT_DIR/entry.txt and checks the competition gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I screamed at 6am. You snoozed me nine times and called ME unreliable.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, excuse, "utf8");

const back = readFileSync(target, "utf8");
if (back.length < 1 || back.length > 100) {
  throw new Error(`gate: length ${back.length} outside 1-100`);
}
if (Buffer.byteLength(back, "utf8") !== back.length) {
  throw new Error("gate: not plain ASCII");
}
for (const ch of back) {
  const code = ch.charCodeAt(0);
  if (code < 0x20 || code > 0x7e) {
    throw new Error(`gate: non-printable ASCII code ${code}`);
  }
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("gate: must be a single line");
}
if (back.trim().length === 0) {
  throw new Error("gate: whitespace only");
}
if (back !== back.trim()) {
  throw new Error("gate: leading or trailing whitespace");
}
if (!Buffer.from(back, "utf8").equals(Buffer.from(excuse, "utf8"))) {
  throw new Error("verify: read-back mismatch");
}
console.log(`ok ${back.length} chars: ${back}`);
