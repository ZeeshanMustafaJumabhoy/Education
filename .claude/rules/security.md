# Security and privacy rules

Users include minors. Apply the `student-safety` and `security-and-hardening` skills.

- Server decides authorization on every request. Never trust role or user id from the client.
- Validate every input with a schema at the API boundary. Use parameterised queries only.
- Passwords: argon2id or bcrypt. Sessions: httpOnly, Secure, SameSite cookies.
- Rate-limit login, sign-up, password reset, uploads and AI endpoints.
- Set CSP and security headers. CORS is an explicit allow-list, never `*` with credentials.
- Errors shown to users carry no stack traces or internal detail.
- No personal data in logs, URLs, analytics or test fixtures.
- Secrets only in `.env`; list the names (no values) in `.env.example`.
