// One Emoji for Your Wallet Today — my wallet died today, so I buried it.
// A headstone says what a thousand red candles could not: RIP, wallet.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "🪦";

const bytes = Buffer.byteLength(EMOJI, "utf8");
if (bytes < 1 || bytes > 280) throw new Error("emoji must be 1-280 bytes");
if ([...EMOJI].length !== 1) throw new Error("must be exactly one emoji");
if (EMOJI.includes("\n") || EMOJI.includes("\r")) throw new Error("no newlines");
if (EMOJI.trim().length === 0) throw new Error("must not be blank");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Read back what was written: the file must hold exactly the one emoji,
// byte for byte, with nothing added and nothing missing.
if (readFileSync("/output/entry.txt", "utf8") !== EMOJI) {
  throw new Error("entry.txt does not match the emoji");
}
