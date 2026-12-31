# Skills, MCP servers and guardrails

## Skills (`.claude/skills/`)
| Area | Skills | Source |
|---|---|---|
| Workflow | plan-feature, build-feature, quality-gate, student-safety | this project |
| UI/UX | ui-ux-pro-max, ui-styling, design-system | nextlevelbuilder/ui-ux-pro-max-skill (MIT) |
| Frontend, backend | frontend-ui-engineering, api-and-interface-design, performance-optimization | addyosmani/agent-skills@702dac3 (MIT) |
| Security, review, CI | security-and-hardening, code-review-and-quality, ci-cd-and-automation | addyosmani/agent-skills@702dac3 (MIT) |
| Testing, debugging | test-driven-development, systematic-debugging, verification-before-completion | obra/superpowers@522986d (MIT) |
| Browser testing | webapp-testing | anthropics/skills@719bc4d (see its LICENSE.txt) |

Plugins: claude-security, frontend-design.

## MCP servers (`.mcp.json`, versions pinned)
- playwright: end-to-end browser testing
- context7: current library docs (queries go to Upstash; send no project or personal data)
- chrome-devtools: performance and network debugging

## Guardrails
- `.claude/settings.json`: deny reading `.env`, `rm -rf`, force push; ask before push and installs.
- `.claude/hooks/guard.py`: blocks destructive commands and hard-coded secrets.
  Test with `python3 .claude/hooks/test_guard.py`. A safety net, not a sandbox.
- `.claude/rules/`: security, frontend, backend.

## Still to decide
The stack is Next.js (see `specs/career-counselling.md`). Open: React/Next.js-specific skills,
shadcn MCP, CI pipeline, dependency audit command. Database skills wait until there is a database.
