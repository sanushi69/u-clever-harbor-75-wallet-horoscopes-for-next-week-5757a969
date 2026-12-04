import { mkdirSync, writeFileSync } from "node:fs";

// Entry 3 for "Wallet Horoscopes for Next Week" (u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969).
// One horoscope line for a crypto wallet next week, at most 20 words.
// Angle: the wallet gets audited by its owner's future self — a tax-style
// audit of every trade, ending in a sigh. Totally different from entry 1
// (compulsive app-checking) and entry 2 (early to a dead coin), and from
// every saturated cluster on the board (planets/retrograde, gas, dust,
// seed phrase, moon/hold, 2am chart-checking, airdrop).
const line =
  "Next week your wallet will be audited by your future self, who finds every trade and sighs in three languages.";

const words = line.split(/\s+/).filter(Boolean);
if (words.length > 20) throw new Error(`line has ${words.length} words, over the 20-word cap`);
if (line.length < 1 || line.length > 140)
  throw new Error(`line is ${line.length} chars, outside the 1-140 gate`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
