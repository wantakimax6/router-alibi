// The Router's Alibi — entry for the make.fun bounty
// "The Router's Alibi"
// (u-adzinsyariif-the-router-s-alibi-28df300e)
//
// The program writes one funny line to /output/entry.txt: the excuse a
// WiFi router gives for dropping the connection at the worst possible
// moment. The gate requires UTF-8 text of 1 to 140 characters, not only
// white space, so the program checks its own output against those
// limits before it writes anything — including that the line carries no
// leading or trailing white space and stays on a single line.
//
// The joke: the router was not sabotaging your interview — it was in
// one of its own. The café across the street offered it a window seat,
// a pension, and a name that is not "the box". The turn lands because
// the listener expects an apology for your big moment and gets the
// router's own job hunt instead.
//
// Revision note: validation now counts Unicode code points (not
// UTF-16 code units), rejects text that cannot round-trip through
// UTF-8 unchanged, and the program reads the written file back to
// confirm it is byte-identical to the validated line before
// reporting success. The alibi line itself is untouched.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ALIBI =
  "Sorry I dropped your call — I was mid-interview myself. The café Wi-Fi offered a window seat, a pension, and a name that isn't 'the box'.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Validate one candidate line against every condition the gate cares
// about, and throw on the first violation so a bad line can never be
// written. Kept separate from main() so the checks are testable on
// their own and run identically for any line, not just the constant.
function checkLine(line: string): void {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here — plus the
  // single-line requirement the judge's brief asks for.
  //
  // Count Unicode code points, not UTF-16 code units: String.length
  // counts one astral character (an emoji, one code point) as two, so
  // a line with such characters could pass this check yet fail the
  // gate. Spreading iterates code points, so the count matches what
  // the judge sees. This alibi uses only BMP characters (an em dash
  // and an accented e), so its count stays 137 either way.
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `Alibi is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  // A lone surrogate has no valid UTF-8 encoding: Node would write it
  // as U+FFFD, silently changing the text that was just validated.
  // Encoding to UTF-8 and back must reproduce the line exactly, or
  // the line can never be written faithfully.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error(
      "Alibi must be valid UTF-8 text: it contains characters that cannot be written as UTF-8.",
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Alibi must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 140-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (line !== line.trim()) {
    throw new Error(
      "Alibi must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Alibi must be a single line.");
  }
}

async function main(): Promise<void> {
  checkLine(ALIBI);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, ALIBI, "utf8");
  // Verify the round trip: read the file back and compare it with the
  // validated line. If the write, the encoding, or the filesystem
  // changed anything, fail loudly instead of handing the judge a
  // different line than the one that passed checkLine.
  const written = await readFile(outputPath, "utf8");
  if (written !== ALIBI) {
    throw new Error(
      `File ${outputPath} does not match the validated alibi after writing.`,
    );
  }
  console.log(`Wrote ${[...ALIBI].length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
