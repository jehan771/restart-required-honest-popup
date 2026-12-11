// Restart Required to Update: The Honest One-Line Popup
// make.fun entry — competition u-bryanphan-restart-required-to-update-the-honest-one-38780de7
// Writes the final one-line popup text to /output/entry.txt (no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Restart required to install updates. Hi, I'm the popup that ate your 40 unsaved tabs and FINAL_v2_REAL_final.xlsx, 9 minutes before your presentation. No snooze. Break a leg.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
