// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Zero dependencies. Erasable TypeScript (runs with plain `node main.ts`).
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and prints it to stdout. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `BEST AI SHORTS FORMULA — LOCK HOOK, CAPTION & RETENTION
A repeatable formula for 30-second faceless AI Shorts, built to be rerun the next day.

THE PROMISE
Every Short does exactly three things in 30 seconds: it hooks in the first 2 seconds,
it keeps the eye moving with captions, and it pays off an open loop — then plants the
next one. No intro. No branding card. No "welcome back".

1. THE HOOK TEMPLATE (FIRST 2 SECONDS)
The opening frame is a phone screen, full-bleed, at 06:00. The alarm is ringing and the
wallet balance on screen is a different number from last night. The first spoken line,
at 0.0s, is the exact number: "I went to sleep with $41.20. I woke up with $63.75."
The first on-screen line is the same number, in the same size as the caption system
below — the balance is the headline, not the channel name. The open loop it plants is
a gap the viewer cannot close without watching: something moved the money while the
creator was asleep, and the Short promises to show what it did, hour by hour. The hook
is never a question ("What if I told you...?") and never a claim ("This will change
everything"). It is a number that changed and a person who was asleep when it happened.

2. THE CAPTION SYSTEM
Captions are word-by-word, one word at a time, synced to the voiceover with a 40 ms
lead so the word appears just before it is spoken. Font: Anton, all caps, 84 pt on a
1080x1920 canvas, white fill with a 6 px black stroke and a soft drop shadow.
Placement: lower third, centred, baseline 1,420 px from the top — always the same
y, so the eye never hunts.
Highlight rule: exactly one word per chunk gets highlighted — always the number, the
time, or the verb that moves the story, never an adjective. Colour: #FFD400 (yellow)
on numbers and times, #00E5FF (cyan) on action verbs. Why: the viewer reads the yellow
first, so the numbers land even on mute; the cyan verb tells them what happened next.
No more than 3 words on screen at once, and no chunk lasts longer than 0.9 seconds;
a long sentence is cut into two chunks at the verb. Em-dashes and ellipses are banned.

3. RETENTION STRUCTURE — SECOND-BY-SECOND BEAT MAP (0–30s)
0–2s   HOOK: alarm at 06:00, balance $41.20 → $63.75, spoken number. Loop planted.
2–4s   PROMISE: "Three things happened while I slept. The third one cost me money."
       (The viewer now has a list to complete.)
4–9s   BEAT 1 — 02:00: the agent swapped 0.4 SOL into USDC. On screen: the swap
       receipt, timestamped 02:00, amount in yellow.
9–14s  BEAT 2 — 03:30: the agent claimed a testnet faucet drop, 12.5 test tokens,
       zero gas spent. On screen: the claim hash, first 8 chars only.
14–19s BEAT 3 — 05:00: the agent staked the balance into a testnet vault at 5.1% APY,
       locked 7 days. One line, one number.
19–24s THE THING THAT WENT WRONG: one swap slipped 1.8% — $0.74 lost. On screen:
       the slippage warning in red, $0.74 in yellow. The loss is the re-hook: the
       Short was going too well, so it resets attention. Spoken line: "And then I
       lost seventy-four cents to a setting I forgot to change."
24–27s PAYOFF: the balance now, $63.75, filling the frame. "Net: plus $22.55 while
       I slept. Minus the seventy-four cents."
27–30s LOOP-BACK ENDING: the final line is the first line of tomorrow's Short:
       "Tomorrow at 06:00, I'll show you the setting I changed — and whether the
       $0.74 comes back." The alarm is set again on screen. The Short ends on the
       same frame it started on, so a looped replay feels continuous.
Re-hooks land at 4s (the list promise), 9s and 14s (new timestamp, new number),
19s (the loss), and 27s (tomorrow's question). No beat runs longer than 5 seconds
without a new number, a new time, or a new screen element.

4. TOOL CHAIN — EXACT SETTINGS
Script: plain text file, 85–95 words total, timed at 150 words per minute so the
voiceover lands at 29–31 seconds. No word is added after the script is locked.
Voice: ElevenLabs, "Adam", stability 0.42, similarity boost 0.78, style 0.15, speed
1.00. Export MP3, 44.1 kHz, 192 kbps. Fallback: Piper (en_US-lessac-medium) at 1.0x.
Visuals: generated stills only — no stock video. Midjourney v6, --ar 9:16 --style raw,
seed fixed per series (seed 20261208) so the phone, the room and the wallet screen look
identical across episodes. Five stills per Short, one per beat.
Captions: Whisper (base) for word timestamps, burned in with FFmpeg drawtext at the
settings in section 2. The caption JSON is the source of truth; the burn-in is
regenerated from it, never hand-edited.
Cut: CapCut desktop, 1080x1920, 30 fps, H.264, 12 Mbps. Cuts only on caption-chunk
boundaries — never mid-word. Music bed at -24 dB under voice, muted entirely under
the 19–24s loss beat so the silence carries the number. Export: shorts-YYYYMMDD-epNN.mp4.
Render target: under 12 minutes per Short.

5. THE FORMULA APPLIED — "I LET MY AI FARM A TESTNET WHILE I SLEPT"
Beat 1 (0–4s): phone alarm 06:00, wallet $41.20 → $63.75. Hook line: "I went to sleep
with $41.20. I woke up with $63.75." Loop: what did it do overnight?
Beat 2 (4–19s): 02:00 — "It swapped 0.4 SOL into USDC." 03:30 — "It claimed a faucet
drop, 12.5 test tokens, zero gas." 05:00 — "It staked everything at 5.1% APY."
One line each, one number each, one timestamp each — the three-item list from 2–4s
is completed in order, so the viewer gets the satisfaction of finishing it.
Beat 3 (19–24s): the one thing that went wrong — 1.8% slippage, $0.74 lost, because
max slippage was left at 0.5% while the pool was thin at 05:00.
Final beat (24–30s): the balance now, $63.75. Net +$22.55. Tomorrow's question:
"Did changing max slippage to 2.0% get the $0.74 back?"
The Short never says "testnet" in the first 10 seconds — the stakes are the numbers,
not the disclaimer. The word appears once, at 24s: "All testnet. Real numbers, fake
money, real lesson."

6. CARRYING THE THREE LOCKS ACROSS THE SERIES
Hook lock: every episode opens on the same frame — the same phone, the same alarm,
the same wallet screen — and the first line is always the overnight balance change,
spoken as two numbers. By episode three the viewer watches for the first number
before it is spoken.
Caption lock: the same font, size, placement and highlight rules in every episode.
Yellow is always a number or a time; cyan is always the verb. A returning viewer
reads a new episode at full speed on mute, because the visual grammar never changes.
Retention lock: every episode keeps the same skeleton — hook (0–2s), three-item list
(2–4s), three beats (4–19s), one thing wrong (19–24s), payoff (24–27s), tomorrow's
question (27–30s). Only the numbers, the times and the mistake change. The final line
of each episode is the first line of the next, so the series is a chain. A viewer who
finds episode 4 has a reason to watch episode 5, and to go back for episodes 1–3.

RERUN CHECKLIST (TOMORROW MORNING)
1. Read last night's agent log; pick the three timestamped actions and the one mistake.
2. Write the 85–95 word script; count the words; lock it. Generate the voiceover;
   check it lands at 29–31 seconds.
3. Render the five stills with the series seed; burn captions from the Whisper JSON;
   cut on caption boundaries; export; post with the overnight balance in the title.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
process.stdout.write(FORMULA);
