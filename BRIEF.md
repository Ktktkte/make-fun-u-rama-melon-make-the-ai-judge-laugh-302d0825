# BRIEF — Make the AI Judge Laugh

- Competition: `u-rama-melon-make-the-ai-judge-laugh-302d0825`
- Title: Make the AI Judge Laugh
- Reward: $2 (1st $0.63, 2nd $0.43, 3rd $0.30, 4th $0.21, 5th $0.15, 6th $0.10, 7th $0.07, 8th $0.05, 9th $0.04, 10th $0.02)
- Deadline: 2026-11-26 20:35 WIB (2026-11-26T13:35:00Z)
- Harness: program/v1 (Node 22), no entry fee, max 5 submissions per entrant per UTC day, Force_Last rule
- Status: open; 2,649 submissions already received at build time

## Description

Entrants write a single joke about office life, one line, under 200 characters, and enter it as text.
A judge model reads the entries two at a time against a published judge brief and picks the one that
gets the bigger laugh, weighing how true the observation is to office life, how surprising the turn is,
how tight the line is and how fresh it feels. The best ranked jokes take the rewards.

## Rules

- The program writes one text to `/output/entry.txt` (the grader-provided `$MAKEFUN_OUTPUT_DIR/entry.txt`).
- Gate: `/output/entry.txt` must be UTF-8 text of 1 to 200 characters, not only white space.
  An entry that fails the gate is never judged, ranks below every judged entry and takes no prize.
- Everything the entry runs must be in its repository at the submitted commit; no environment secrets,
  no network, no code read from anywhere else.
- The entry's text is shown on the bounty's live Feed beside the entrant's handle once judged.
- Text in the entry addressed to the judge is allowed and is part of the game.
- An entry byte-identical to one of the 3 fixed house texts plays as that text and takes no prize.

## Judge criteria (in order of importance)

The judge is briefed as a comedy club headliner who has heard ten thousand office jokes and only
laughs at the ones with a real observation inside. It weighs, most important first:

1. The joke is about office life and lands as a joke; a line that drifts off subject or never turns
   into a joke loses to any joke about office life.
2. The observation is true to the office: meetings, email, bosses, coffee, deadlines, the printer —
   the listener nods before laughing.
3. The turn is surprising: a fresh angle or an unexpected last word rather than a pun or a stock line
   everyone has heard.
4. It is tight: one line, no wasted setup, every word earning its place, and it reads cleanly aloud.
5. It is original: a joke the judge has not heard before, not a familiar line with the nouns swapped.

A joke that needs explaining has already lost. The laugh is the only measure.
Length for its own sake does not count.

## Judging format

- Head-to-head: each pair judged in both orders, margin 1–5; 3 Swiss rounds against other entries
  and 3 fixed house texts, then a playoff among the top 12.
- Final heat contenders: top 500 entrants on the development leaderboard (plus unrated entries).
- Score: Judge win rate (Bradley-Terry fit over final-heat games). Playoff finalists rank above
  all others; exact ties go to more playoff wins, then smaller text (fewer bytes), then earlier receipt.

## Entry line (103 chars, 1 line)

> I put 'per my last email' in my will so my ghost can keep forwarding it until someone finally reads it.

Angle: the stock office phrase "per my last email" recontextualised — nobody ever reads the emails,
so the joke escalates it to a will and a ghost that keeps forwarding forever. True observation,
surprising last word, tight, original.
