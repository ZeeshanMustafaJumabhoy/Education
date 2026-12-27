# Spec: Career counselling website (version 1)

Status: **approved** 2026-12-27. All four phases built, not deployed. Added later on request: comic and anime theme with original heroes, animations.

## Goal
A student who does not know what to do next can explore fields, see what the real
work is like, take a short quiz and leave with a few options to look into.
It guides; it does not decide.

## Users
- Student (classes 8-12, up to university year 2). Main user, often on a phone.
- Parent. Reads field pages and a parents' guide.
- No accounts, no admin panel.

## Assumptions to confirm
| Item | Assumed |
|---|---|
| Name | "KPSIAJ Youth Forum", Education and Career Counselling; kept in one config value |
| Country | Pakistan, for degrees and study paths. **Not confirmed** |
| Language | Simple English |
| Deadline | None given |
| "Work in each field" (cut-off sentence) | Day-to-day work plus a small task to try |

## User stories
1. As a student who knows nothing, I see on the home page what to do first.
2. As a student, I browse major fields, then sub-fields.
3. As a student, I read what a job is really like and try a small task.
4. As a student, I take a quiz and see three matching sub-fields with reasons.
5. As a parent, I learn how to help without forcing a choice.

## Screens
| Route | Content |
|---|---|
| `/` | Two choices: take the quiz, or explore fields |
| `/fields` | Major field cards |
| `/fields/[field]` | Sub-field cards |
| `/fields/[field]/[subfield]` | Sub-field detail |
| `/quiz` | One question per screen, progress, back button |
| `/quiz/result` | Three matches, why each, links, retake |
| `/parents` | Parents' guide |
| `/about` | Who runs it, how to read results, sources |

## Content (version 1)
| Field | Sub-fields |
|---|---|
| Computer Science | AI, Software Engineering, Cyber Security, Data Science |
| Law | Corporate, Family, Criminal |
| Medical | General practice, Surgery, Paediatrics, Psychiatry, Dentistry |
| Psychology | Clinical, Educational, Organisational |
| Education | School teaching, University teaching, Curriculum design |

Psychiatry is a medical specialisation after MBBS. Psychology is a separate degree.
Dentistry is its own degree (BDS), grouped under Medical for browsing.

Each sub-field page has: summary, a day at work, skills, "you may like it if",
"hard parts", study path from the student's class, a try-it task, "did you enjoy
it?" (answer stays on the device), sources and last-updated date.

Claude drafts content; a person working in the field verifies it. A page shows
"Draft, not yet verified" until then. No invented salaries, statistics or quotes.

Computer Science sub-fields also get one interactive mini challenge each.

## Data model
No database. Typed content files, validated at build time.

- `Field`: slug, name, summary, icon
- `SubField`: slug, fieldSlug, name, summary, day[], skills[], likeIf[], hardParts[],
  studyPath[], tryTask, sources[], tags[], updatedOn, verified
- `Question`: id, text, options[{ text, tags[] }]
- Each sub-field lists interest tags. Score = matching tags divided by that
  sub-field's tag count, so long lists get no advantage. Ties keep content order.

## API
None in version 1. Scoring runs in the browser and pages are static, so no
student data reaches a server. A backend comes with accounts or an admin panel.

## Stack (dependencies needing approval)
Next.js, React, TypeScript, Tailwind CSS (shadcn/ui not needed so far), Zod (content validation),
Vitest, Playwright, axe-core. Free static hosting; nothing is deployed without asking.

## UI states
- Empty: field with no published sub-field shows "Coming soon".
- Error: unknown route shows a 404 with a link to `/fields`.
- Quiz: cannot continue without an answer; refresh keeps progress on the device;
  `/quiz/result` without answers sends the user to `/quiz`.
- Storage blocked: quiz still works for the current visit.
- Loading: static pages; no spinners needed.

## Safety and privacy
- No login, name, age, contact details, ads, trackers or analytics.
- Only quiz answers and "enjoyed it" are stored, on the device, with a clear button.
- Result text says it is a suggestion and to talk to family and teachers.
- Security headers and CSP set; external links are marked.

## Acceptance criteria
1. From `/`, a student reaches any sub-field page in three taps.
2. Every listed sub-field has a page with all sections.
3. The quiz has 12 questions and always gives three results with reasons.
4. The same answers always give the same results.
5. No horizontal scroll or overlap at 360, 768, 1024, 1440.
6. No serious axe violations; the quiz works by keyboard only.
7. No network request carries quiz answers.
8. The build fails on invalid content.

## Test cases
- Unit: scoring (normal, tie, all same option), content validation.
- End to end: home to sub-field; full quiz; back button; refresh mid-quiz;
  direct visit to result; storage blocked; 404; keyboard-only quiz.

## Phases
1. Design system, home, fields, Computer Science pages
2. Quiz and results
3. Other fields, parents and about pages
4. Mini challenges, testing, launch

## Out of version 1
Accounts, admin panel, mentors, chat, AI counsellor, Urdu, full games.

## Added 2026-12-27: career list from the forum

Now 10 fields, 38 career pages and 13 games. New fields: Business, Accounts and Finance, Engineering, Emerging Fields, Media and Journalism. New pages were added under Health, IT, Psychology and Society (Sociology), Law and Education. MBBS is covered by the existing doctor pages. Internal slot counts and names are not shown on the site. All content is unverified draft.
