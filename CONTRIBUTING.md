# Contributing to Momken APEX

Thanks for helping build Momken APEX. Contributions should improve a documented product capability without weakening tenant isolation, security or portability.

## Before coding
- Read the PRD, architecture and roadmap.
- Open or identify an issue describing the behavior and acceptance criteria.
- For cross-cutting or irreversible changes, add an Architecture Decision Record under `docs/adr/`.
- Keep changes scoped to one sequential milestone and one reviewable pull request.

## Engineering standards
- TypeScript strict mode; avoid `any` at trust boundaries.
- Validate external input and versioned metadata at runtime.
- Enforce authorization in server-side services and repositories.
- Add tests before or alongside behavior changes; include negative authorization tests.
- Keep migrations forward-compatible and document rollback/recovery considerations.
- Do not log secrets, raw credentials or unnecessary personal data.
- Preserve Arabic RTL, English LTR, keyboard access and responsive behavior.

## Pull requests
- Link the issue and state the acceptance criteria addressed.
- Describe architecture/security implications and migration impact.
- Include tests and exact commands/results. Never claim tests passed without running them.
- Include screenshots or recordings for meaningful UI changes.
- Keep unrelated formatting and refactors out of feature PRs.

## Commit messages
Use Conventional Commits, for example `feat(studio): add page outline panel` or `test(security): cover cross-tenant app access`.
