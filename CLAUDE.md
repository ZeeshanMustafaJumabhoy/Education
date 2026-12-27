# Education platform (classes 8-12)

Frontend and backend, lightweight but production quality. Requirements and stack are NOT decided yet: discuss and record them in docs/ first.

## Workflow
plan-feature -> user approval -> build-feature -> quality-gate. Apply student-safety to anything touching users or data.

## Guardrails
- Ask before: adding a dependency, changing the database schema, deleting files, pushing, deploying.
- Never commit secrets. Keep them in .env and keep .env.example updated.
- Never run destructive database commands on real data.
- Mobile first and responsive.
- "Done" means quality-gate passed, with evidence.
- If a requirement is unclear, ask.
