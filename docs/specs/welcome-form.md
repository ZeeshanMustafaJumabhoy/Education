# Spec: welcome form, hero name and sign-ups

Status: **approved and built** (2026-12-31), not deployed.
Owner decided: name and email or phone are both required; no parent permission box.

## Goal
After the opening animation the student says who they are, is greeted as a hero by
name across the site, and the forum gets a list of who visited.

## Screen
"Every journey begins with a name. What's yours?"

| Field | Proposed rule |
|---|---|
| First name | Required, 2 to 30 letters |
| Email or phone | Required |

Button: "Start my journey". Shown once per device, on any page except About. No skip.

## Greeting
The student picks one of two drawn characters, Trailblazer or Visionary (no gender field): "Hello, Visionary Sara!".
The character is also shown in the header, home banner, quiz result and game finish, and is kept on the
device only. It is not sent to the database. Used on the home heading, quiz result and
game finish screens.
Without a name the site reads as it does today.

## Data (needs approval: database schema)
Supabase table `signups`: `id`, `name`, `contact`, `created_at`.
Row level security on, no public policies: the browser cannot read or write it.

## API (first server code on this site)
`POST /api/signup` with `{ name, contact }`.
Validated with Zod, inserts through Supabase's REST API with `fetch` (no new dependency),
using a secret key that stays on the server. Answers 201, 400, 429 or 503.

## UI states
Empty, sending, saved, invalid input (message under the field), save failed (the student
continues; the greeting still works).

## Security and privacy
- Users are minors: collect only these two fields; no age, school or address.
- The form says what is saved and why, and links to the About page.
- Spam: hidden trap field and a best-effort rate limit.
- No personal data in logs or URLs.
- About page and README state what is kept, why, and how to ask for deletion.
- "Clear my data" removes the device copy, not the database row.

## Needed from the site owner
1. Create the Supabase project and run the SQL file that will be added.
2. Put `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in `.env` and in Netlify. Never in chat.
3. A contact for deletion requests.

## Tests
Unit: validation, greeting. API: success, bad input, too many requests,
database down. Browser: fill, skip, keyboard, widths 360 to 1440, axe.
