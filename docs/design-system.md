# Design system

Comic-book and anime look, built from original artwork. Never add Marvel, DC or anime
characters, names or logos: they belong to their owners.

Tokens live in `src/app/globals.css`.

| Token | Use |
|---|---|
| ink #111827 | 3px outlines and hard offset shadows |
| pop #ffd23f | Main buttons, badges, selected state |
| primary #1e2a5a | Page headings |
| background #fdfaf3 | Page, with a halftone dot pattern |
| accent / night / spark | Per field, set by `data-theme` |

| Field | Accent | Guide |
|---|---|---|
| Computer Science | #1d4ed8 | Byte Blade |
| Law | #9f1239 | Crimson Scale |
| Medical | #0f766e | Aoi Pulse |
| Psychology | #6d28d9 | Mira Mind |
| Education | #b45309 | Sensei Spark |

Type: Bangers for headings, Plus Jakarta Sans for text.
Utilities: `panel`, `lift`, `.banner`. Motion: `.pop`, `.stagger`, `.reveal`, `.float`,
`.blink`, `.cape`, `.twinkle`. Entry animations never fade text, and all motion stops
under `prefers-reduced-motion`. Targets are at least 44px high. Light theme only.

Logos: `public/logos/` (SVG, plus 4000px PNGs for print). KPSIAJ teal #007f73 and gold #c98f3a,
Discover ED blue #00b9fc. The banner on the home page is `fair.tsx`.

Opening animation: `intro.tsx`, 7s, a roadmap with an emoji stop per field, home page, once per device, with Skip (also Escape). Off under
reduced motion, paused animations or no JavaScript. Keyframes start with `intro-` in `globals.css`.

Components: `ui.tsx`, `hero.tsx`, `quiz-player.tsx`, `quiz-result.tsx`,
`challenge.tsx`, `enjoyed.tsx`.

## Games

- Games are data in `src/content/games.ts`; `src/components/missions.tsx` has five mission types: pick, collect, match, train, program. Add a game by adding data.
- Every mission has a two-step hint. Hard words come from `src/content/glossary.ts`; add a word there and it appears wherever it is used.
- Learn-more links go to Wikipedia only and were checked on 2026-12-27.

## More fields and motion

- Extra accents: business #166534, accounts-finance #0e7490, engineering #374151, emerging #be185d, media #b91c1c. Heroes: Captain Venture, Ledger Ninja, Gear Titan, Nova Brush, Echo Kite (all original).
- Decorations: aura, comet, comic burst, sky dragon. The footer "Pause animations" button and reduced motion stop all of them.
