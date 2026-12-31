# Spec: opening animation and mentor wording

Status: **approved and built** (2026-12-31), not deployed. Word chosen: journey. New characters, once per device.

## Goal
The site should feel like a mentor helping a student explore new fields, not a place
that talks about jobs and money. A short opening animation shows this.

## User stories
1. As a confused student, on opening the site I see someone like me get guidance, then the site.
2. As a returning visitor, I am not made to wait again.
3. As a student or parent, I never read the word "career".

## Opening animation (7 seconds)
Later change (2026-12-31): slower, with a winding roadmap that has one icon stop per field, a trophy and confetti.
| Time | Scene |
|---|---|
| 0.0 - 1.8 s | Confused student; mentor arrives |
| 1.8 - 5.2 s | Road draws, a field icon pops at each stop |
| 5.2 - 7.0 s | Trophy, confetti, "Let's explore", the site opens |

- Original characters, drawn in SVG and CSS like the current heroes. No new dependency, no video.
- Proposed: home page only, once per device, with a "Skip" button.
- Not shown with reduced motion, "Pause animations", or without JavaScript.
- The page loads underneath; the animation never holds up content.

## Wording
Replace "career" in everything a visitor can read (pages, content, metadata, README).
Internal code names change too, so the word does not come back.

| Now | Proposed |
|---|---|
| Education and Career Counselling | Education and Mentorship |
| Explore careers | Explore new fields |
| Read about this career | Explore this journey |
| Early career pay can be low | Remove the money remark |

"Income is uncertain" and "Income can be irregular" become remarks about unsteady work.
Money inside game puzzles (lemonade stall, budgets) stays: it is the activity, not a promise of pay.

## Data model, API
No change. Saved key for "intro seen": `game:intro`, so "clear my data" removes it.

## UI states
Playing, skipped, finished, not shown. Storage blocked: plays once per visit.

## Security and privacy
Nothing leaves the device. No personal data.

## Acceptance criteria and tests
- The animation ends by itself in about 7 seconds; Skip works by touch and keyboard.
- Second visit, reduced motion and paused animations: no animation.
- No sideways scroll at 360, 768, 1024, 1440; no axe violations.
- A test fails if "career" appears in visible content.
- Existing unit and browser tests still pass.

## Answers
Journey; once per device; new original characters.
