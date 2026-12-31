# Education platform (classes 8-12)

Career counselling website for KPSIAJ Youth Forum. Lightweight but production quality.

Version 1 is built and not deployed. It is a static Next.js site (React, TypeScript, Tailwind, Zod) with no backend, database or accounts; content is typed files in `src/content/`. Add a backend only with an approved spec (accounts or admin panel).

Specs are in `docs/specs/`, open questions in `docs/requirements.md`. Run and check commands are in `README.md`.

## Workflow
plan-feature -> user approval -> build-feature -> quality-gate. Apply student-safety to anything touching users or data.

## Guardrails
- Ask before: adding a dependency, changing the database schema, deleting files, pushing, deploying.
- Never commit secrets. Keep them in .env and keep .env.example updated.
- Never run destructive database commands on real data.
- Mobile first and responsive.
- "Done" means quality-gate passed, with evidence.
- If a requirement is unclear, ask.
