---
description: Run the quality gate - every check the project has, in order - stopping at the first failure.
---

# /check

Run each check in this order. Stop at the first non-zero exit and report it.

1. `npm run typecheck` - on failure print `FAILED: type check` and the errors, then stop.
2. `npm run lint` - on failure print `FAILED: lint` and the violations, then stop.
3. `npm run format:check` - on failure print `FAILED: format` and the files, then stop.
4. `npm test` - on failure print `FAILED: tests` with the failing test names and assertions, then stop.
5. `npm run build` - on failure print `FAILED: build` and the errors, then stop.

Until a script exists (T3 adds the first three, the test tooling task adds `npm test`), skip it and say
`SKIPPED: <name> (script not added yet)`; for the type check use `npx tsc --noEmit` instead.

If all pass, print `QUALITY GATE: CLEAN` followed by each check's name with a ✓.
