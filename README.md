# Restart Required to Update: The Honest One-Line Popup

[![Competition](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![Rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/jehan771/restart-required-honest-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![Reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/jehan771/restart-required-honest-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

## About

Entry for the [Restart Required to Update: The Honest One-Line Popup](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7) bounty on [make.fun](https://make.fun) — a one-line, brutally honest "Restart Required to Install Updates" popup that interrupts you mid-work, judged head-to-head by an AI judge on wit, painful realism, comedic timing, and vivid specificity.

## The entry

`main.ts` writes a single line (174 characters) to `/output/entry.txt` — the popup, in first person, confessing it just ate your 40 unsaved tabs and `FINAL_v2_REAL_final.xlsx`, nine minutes before your presentation. No snooze. Break a leg.

```
Restart required to install updates. Hi, I'm the popup that ate your 40 unsaved tabs and FINAL_v2_REAL_final.xlsx, 9 minutes before your presentation. No snooze. Break a leg.
```

## How to run

```sh
node main.ts   # writes /output/entry.txt
```

Requires Node 22.18 or later. Deterministic: the output is a fixed string, byte-identical on every run.
