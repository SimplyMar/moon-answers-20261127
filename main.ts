// Writes a single-line comeback from the Moon (1..240 UTF-8 code points) to /output/entry.txt.
// Offline, deterministic, zero external dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 240;

const MOON_REPLY =
  "I haul your oceans twice a day for four billion years, and you stare up at 2 a.m. asking me to fix your love life—I'm a rock, not a genie, and come get your abandoned golf balls.";

function checkLunarSanity(reply: string): void {
  if (/[\x00-\x1f\x7f]/.test(reply)) {
    throw new Error("Moon reply contains disallowed ASCII control characters");
  }
  const byteTotal = Buffer.byteLength(reply, "utf8");
  if (byteTotal === 0 || byteTotal > 960) {
    throw new Error(`Unexpected UTF-8 byte count for Moon reply: ${byteTotal}`);
  }
}

function formatMoonReply(raw: string): string {
  const line = raw.trim();
  if (line.length === 0 || /[\r\n]/.test(line)) {
    throw new Error("Moon reply must be a single non-empty line");
  }
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(`Moon reply length ${codePoints} exceeds 1..${MAX_CODE_POINTS}`);
  }
  checkLunarSanity(line);
  return line;
}

function writeMoonEntry(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, content, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(path, 0o644);
  } catch {
    // Ignore on non-POSIX filesystems.
  }
}

writeMoonEntry(OUTPUT_PATH, formatMoonReply(MOON_REPLY));
