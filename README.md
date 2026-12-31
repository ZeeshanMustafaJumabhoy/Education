# KPSIAJ Youth Forum: education and mentorship

For the Khoja (Pirhai) Shia Isna Asheri Jamaat.

    npm install
    npm run dev      # http://localhost:3100

Checks: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, then `npm run e2e` (needs Google Chrome).

## Sign-ups (Supabase)

The welcome form saves name and email or phone through `POST /api/signup`.

1. Create a Supabase project and run `supabase/migrations/20261231000000_signups.sql` in its SQL editor.
2. Copy `.env.example` to `.env`, fill both values, and set the same two in Netlify.

Without them the site works, but **nothing is saved**. Read the list in the Supabase table editor.

Content lives in `src/content/`. Specs are in `docs/specs/` (`career-counselling.md`, `career-games.md`).
