// Late to Work: Mum Rang at 7:58 Before My 8:00 Start.
// make.fun entry: one line, 1-140 characters, the funniest excuse
// for being late to work.
// Writes entry.txt to $MAKEFUN_OUTPUT_DIR (fallback /output).
// A read-only output directory exits 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Mum rang at 7:58, before my 8:00 start, to warn 'don't be late again,' talked 22 minutes, then said, 'Well, now you are.'";

// Gate guards: 1-140 characters (kit gate), one line, and every
// scene beat the joke needs: the exact call time, the start time
// it precedes, Mum's warning quoted verbatim, the 22-minute talk
// that causes the lateness, and Mum's verdict last. Also rejects
// the stock late-excuse clusters (traffic, alarm snooze, cat on
// the keyboard, generic train delay, generic overslept) and
// enforces warning -> talk -> verdict ordering.
function guard(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate: length ${text.length} outside 1-140`);
  }
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: more than one line");
  // Form guard: the required-beat checks below only look for
  // substrings, so sloppy form between beats used to slip through
  // (a double space after "start,", a leading space, a tab, curly
  // quotes pasted from a word processor). The line is read aloud
  // and counted character by character, so pin the surface form:
  // trimmed, single spaces only, no space before punctuation,
  // printable ASCII only (straight quotes, no emoji or smart
  // punctuation), and no double-quote marks — Mum's two quoted
  // lines use single quotes, with the one apostrophe in "don't".
  if (text !== text.trim()) {
    throw new Error("form: leading or trailing whitespace");
  }
  if (text.includes("  ") || text.includes("\t")) {
    throw new Error("form: double space or tab");
  }
  if (/ [,.]/.test(text)) {
    throw new Error("form: space before punctuation");
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("form: non-ASCII or control character present");
  }
  if (text.includes('"')) {
    throw new Error("form: double quotes; Mum's lines use single quotes");
  }
  const apostrophes = text.match(/'/g)?.length ?? 0;
  if (apostrophes !== 5) {
    // Opening + closing quote for each of Mum's two lines, plus
    // the apostrophe in "don't". Any other count means a quote
    // was dropped, doubled, or a contraction crept in.
    throw new Error(`form: want 5 single-quote marks, got ${apostrophes}`);
  }
  const required = [
    "Mum rang at 7:58", // exact coordinate, witnessed act
    "before my 8:00 start", // the deadline the call precedes
    "to warn 'don't be late again,'", // Mum acts; her own words
    "talked 22 minutes", // the cause of the lateness, timed
    "then said, 'Well, now you are.'", // Mum pronounces the verdict
  ];
  for (const part of required) {
    if (!text.includes(part)) throw new Error(`missing part: ${part}`);
  }
  // Stock-cluster guard: the brief punishes the tired late-excuse
  // clichés. Any of these phrases means a rewrite has slipped back
  // into the cluster the judge penalises.
  const stockClusters = [
    "traffic",
    "snooze",
    "alarm",
    "cat on",
    "keyboard",
    "train was delayed",
    "train delay",
    "overslept",
    "slept in",
    "my dog ate",
    "car wouldn't start",
    "flat tyre",
    "flat tire",
    // Second pass: stock clusters the first list missed. A rewrite
    // that swaps Mum's call for any of these is the same tired
    // excuse in a new coat, however the timing is dressed up.
    "missed the bus",
    "missed the train",
    "bus was late",
    "roadworks",
    "road closed",
    "rush hour",
    "gridlock",
    "lost my keys",
    "locked out",
    "phone died",
    "battery died",
    "power cut",
    "burst pipe",
    "forgot my badge",
    "school run",
    "hangover",
  ];
  const lower = text.toLowerCase();
  for (const phrase of stockClusters) {
    if (lower.includes(phrase)) {
      throw new Error(`stock late-excuse cluster present: ${phrase}`);
    }
  }
  // Ordering guard: call first, warning second, the long talk
  // third, verdict last. If a rewrite reorders these, the causal
  // loop (the warning about lateness causes the lateness, and the
  // warner delivers the verdict) collapses even though every
  // required phrase is still present.
  const beats = [
    "Mum rang at 7:58",
    "don't be late again",
    "talked 22 minutes",
    "Well, now you are.",
  ];
  const positions = beats.map((beat) => text.indexOf(beat));
  for (let i = 1; i < positions.length; i++) {
    if (positions[i] <= positions[i - 1]) {
      throw new Error(
        `beat order broken: "${beats[i]}" must come after "${beats[i - 1]}"`,
      );
    }
  }
  if (!text.endsWith("'Well, now you are.'")) {
    throw new Error("verdict must end the line: 'Well, now you are.'");
  }
  // Arithmetic guard, parsed from the text itself (not constants):
  // the call must start before the work start, and the talk must
  // run past it, so the speaker is late by exactly the overrun.
  // 7:58 + 22 minutes = 8:20, twenty minutes past the 8:00 start.
  const callMatch = text.match(/rang at (\d{1,2}):(\d{2})/);
  const startMatch = text.match(/before my (\d{1,2}):(\d{2}) start/);
  const talkMatch = text.match(/talked (\d+) minutes/);
  if (!callMatch || !startMatch || !talkMatch) {
    throw new Error("call/start/talk times not parseable from text");
  }
  const callAt = Number(callMatch[1]) * 60 + Number(callMatch[2]);
  const startAt = Number(startMatch[1]) * 60 + Number(startMatch[2]);
  const talk = Number(talkMatch[1]);
  if (callAt >= startAt) {
    throw new Error(
      `call at ${callAt} must precede the ${startAt} start, else Mum warned too late to cause anything`,
    );
  }
  const endsAt = callAt + talk;
  if (endsAt <= startAt) {
    throw new Error(
      `talk ends at ${endsAt}, not past the ${startAt} start: nobody is late`,
    );
  }
  const lateBy = endsAt - startAt;
  if (lateBy !== 20) {
    throw new Error(`want exactly 20 minutes late, got ${lateBy}`);
  }
}

function main(): void {
  guard(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, ENTRY + "\n", "utf8");
    // Verify-after-write: read back and compare byte for byte.
    const back = readFileSync(file, "utf8");
    if (back !== ENTRY + "\n") throw new Error("verify-after-write mismatch");
    guard(back.trim());
  } catch (err) {
    // Read-only output directory: nothing to write, still exit 0.
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") return;
    throw err;
  }
}

main();
