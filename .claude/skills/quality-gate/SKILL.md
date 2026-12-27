---
name: quality-gate
description: Use before calling any feature done, committing or deploying.
---

Run all, fix failures, rerun. Report actual output; never claim a pass for a check not run.
- Lint, type check, unit and API tests, production build
- Playwright end-to-end for every acceptance criterion, including failure paths
- Widths 360, 768, 1024, 1440: no horizontal scroll or overlap
- Accessibility (WCAG 2.1 AA): keyboard, labels, contrast
- No console errors or failed requests
- Dependency audit: no high or critical issues
- student-safety checklist; security scan with claude-security for auth or data changes
Never skip, delete or weaken a test to make it pass.
