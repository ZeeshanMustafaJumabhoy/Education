# Spec: career games and hints

Status: **approved and built** (2026-12-27), not deployed.

As built: word help is a row of tappable words under each mission and quiz question, not underlines inside the text. Games use taps only; nothing needs dragging.

## Goal

Students learn what a career feels like by doing it, in short story games. Quizzes stay only where they fit. No student meets a word they cannot get help with.

## What changes

- The four Computer Science mini quizzes are replaced by games.
- The main career quiz stays (it suggests careers) and gets the same hints and word help.
- Every other field gets one game.

## Games

All original, all simulated in the browser. Nothing connects to a real network or system.

| Where | Game | What the student does |
|-------|------|-----------------------|
| Cyber Security | Network Rescue | Scan a pretend school network, find the unknown IP address, read its log, block it, set a strong password |
| Artificial Intelligence | Train the Robot | Drag or tap pictures to teach a robot, then test it on new pictures and see what it gets wrong |
| Software Engineering | Robot Path | Put command blocks in order to move a robot, then find the bug |
| Data Science | Chart Detective | Read charts, collect clues, catch the misleading one |
| Law | Case File | Collect evidence, choose which clues support your argument |
| Medical | Clinic Day | Ask a story patient questions, pick the next step (learning story, not medical advice) |
| Psychology | Listening Room | Choose replies to a worried student and see how they react |
| Education | Class Captain | Explain a topic to four different learners until each one gets it |

Each game: 3 to 5 short missions, about 5 minutes, replayable.

## Help inside every game and quiz

- **Hint** button: a nudge first, the answer only after a second tap.
- **Word help**: hard words (IP address, model, fair test) are tappable and show one plain sentence, an everyday example and a small original drawing.
- **Learn more**: a link to a trusted page, opened in a new tab, marked as leaving the site. Each link is checked before it is added. No images copied from other sites.

## Acceptance criteria

- Every game can be finished with touch only and with keyboard only.
- Drag actions always have a tap alternative.
- Works at 360, 768, 1024 and 1440 px; 44 px touch targets; no axe violations; respects reduced motion.
- A wrong move explains why and lets the student try again. No timers, no leaderboard.
- Every underlined hard word has an explanation (checked by a test).

## Data and safety

- No accounts, no server, no database. Progress stays on the device and "clear my data" removes it.
- Cyber game teaches defence only, uses documentation-only IP addresses (192.0.2.x) and says that trying this on real systems without permission is illegal.
- No new dependencies.

## Screen states

Intro, playing, hint open, wrong move, mission done, game done, saving unavailable (game still works).

## Tests

Unit: each game's rules and content. End to end: finish every game, hints, word help, keyboard, mobile width, accessibility.

## Order

1. Hint and word-help components, then Network Rescue.
2. The other three Computer Science games.
3. Law, Medical, Psychology, Education.

## Added 2026-12-27: one game per career

Every career page now has its own game (38 in total). Story games are in `src/content/games.ts`, the shorter ones in `src/content/career-games.ts`. New mission type: order (put steps in order). The special education game links to the FESF Pakistan Sign Language dictionary and does not draw signs itself, so that no wrong sign is taught.
