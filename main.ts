import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Word Monday — my Monday, in exactly one word.
//
// The weekend is a pause button. Monday is the moment life presses play
// again: the alarm, the inbox, the standup, all of it resuming at once.
// "unpause" lands that feeling in a single word — fresh, a little witty,
// and instantly recognisable to anyone who has ever wished the weekend
// had one more day. It is not the first obvious word anyone reaches for
// (tired, coffee, ugh), and it needs no explanation around it.
const ENTRY = "unpause";

// Parent verification: the entry must be exactly one lowercase word —
// no capitals, digits, or punctuation the judge could read as a second
// token.
if (!/^[a-z]+$/.test(ENTRY)) {
  throw new Error("entry is not a single lowercase word");
}

// Guard the gate: the entry must be UTF-8 text of 1 to 16 characters,
// not only white space, and exactly one word with nothing else in it.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 16 ||
  !ENTRY.trim() ||
  /\s/.test(ENTRY)
) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 16`);
}

// The grader bind-mounts /output: never remove the directory itself,
// only write the entry file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the write round-trips byte for byte (Buffer-level, so a stray
// newline or encoding shift cannot slip through), and log the digest so
// the two runs can be compared by hash as well as by bytes.
const written = readFileSync("/output/entry.txt");
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("entry.txt does not match ENTRY after writing");
}
console.log(
  `wrote entry.txt: ${ENTRY.length} chars, ${written.length} bytes, sha256 ${createHash("sha256").update(ENTRY, "utf8").digest("hex")}`,
);
