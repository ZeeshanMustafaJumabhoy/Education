---
name: student-safety
description: Use for any feature that touches student data, accounts, content, chat, uploads or AI answers. Users are school students (classes 8-12).
---

- Collect the minimum data; no ads, trackers or selling data.
- No public profiles, contact details or private messaging between users unless the user approves a moderated design.
- Check authorization on the server for every request; a student sees only their own records.
- Hash passwords with argon2 or bcrypt; rate-limit login; secure, httpOnly cookies.
- Validate input and escape output; restrict upload type and size.
- Moderate user content and AI output; give a report button.
- Parent or guardian consent flow: raise it with the user before building sign-up.
- Never put personal data in logs, URLs or test fixtures.
