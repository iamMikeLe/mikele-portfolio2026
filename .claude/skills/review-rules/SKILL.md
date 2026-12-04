---
name: review-rules
description: The project's code review rules. Checks a diff rule by rule and ends with REVIEW_RESULT CLEAN or ISSUES_FOUND. Used by the task-reviewer agent; also use when asked to "review my changes".
---

# Review rules

Check every rule against the changed code only. Report real violations in the diff, with file and
line. No general advice.

## Architecture

- **`arch.server-secrets`** - The LLM server URL, secrets and API keys are read only in server code
  (`src/app/api/`, server-only modules) from env vars. A client component, a `NEXT_PUBLIC_` var or a
  hardcoded secret is a violation.
- **`arch.validate-input`** - Data from outside (request bodies, query params, LLM server responses)
  is validated before use, with length and count limits on chat input. Casting it into shape is a
  violation.
- **`arch.client-boundary`** - `"use client"` is added only to a component that needs state, effects
  or browser APIs, and not to a page or layout that could stay a server component.
- **`arch.content-separate`** - Long copy and resume data go in `src/app/content/`, not inline in
  pages or components.
- **`arch.public-corpus`** - Files under `content/knowledge/` contain only public information: no
  employer or client code, internal names or URLs, private repository details or private personal
  data.

## Code quality

- **`code.no-suppressions`** - No new type-checker or linter suppression without a one-line reason.
- **`code.file-size`** - No changed code file is over 300 lines unless its first line has a
  `large-file: <reason>` comment and the PR repeats the reason. A reason that doesn't hold up (the file
  has separable responsibilities) is a violation.
- **`code.full-names`** - New names are spelled out. Common terms (`id`, `url`) and short-lived
  locals (`e`, `i`) are fine.
- **`code.no-dumping-ground`** - No new `utils` / `helpers` file unless it groups related helpers used
  in two or more places.
- **`code.no-dead-code`** - No commented-out code, unused exports or leftover debug logging.
- **`code.scope`** - Nothing beyond the issue: no extra features, options or unrelated refactors.

## Tests

- **`test.new-code-tested`** - New source files with logic have a test next to them covering the main
  path and one edge or failure case. Barrel files and type-only files are exempt.
- **`test.behaviour`** - Tests go through the public interface, not implementation details.
- **`test.existing-not-broken`** - The change doesn't quietly invalidate existing tests (a removed test
  id, a renamed label an assertion checks, a schema a fixture no longer fits).
- **`test.not-weakened`** - No test is deleted, skipped or loosened to make it pass.

## TypeScript

- **`ts.no-any`** - No `any`. Use `unknown`, a generic or a real type.
- **`ts.no-casts`** - No `as` casts. `as unknown as X` in production code is always a violation.
  Allowed: `as const`; a narrowing the compiler can't follow, with a one-line comment; a partial mock
  cast in a test file. `@ts-ignore` and `@ts-expect-error` need a one-line reason.
- **`ts.unchecked-index`** - With `noUncheckedIndexedAccess`, an indexed read is used only after a
  guard.
- **`ts.named-exports`** - No default exports in new modules, except files Next.js requires them from
  (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`) and config files.

## React

- **`react.no-needless-memo`** - No `useMemo` / `useCallback` around cheap values.
- **`react.presentational`** - Presentational components don't fetch data or hold server state;
  chat requests live in a hook or the component that owns the chat.
- **`react.test-queries`** - Component tests query by role, label or text, not by class names or
  test ids when a role would do.

## Accessibility

- **`a11y.names`** - Icon-only buttons have accessible names; inputs are labelled.
- **`a11y.keyboard`** - Everything clickable works with the keyboard, with a visible focus state.
  A clickable `div` or `span` without a role and key handler is a violation.

## Output

One line per rule, in the order above:

- `[PASS] rule-id`
- `[FAIL] rule-id - path/to/file:42 what is wrong and what to do instead`
- `[SKIP] rule-id - reason` (only when the diff has no code this rule applies to)

Every rule gets a line. Then exactly one final line:

- `REVIEW_RESULT: CLEAN` when there is no `[FAIL]`
- `REVIEW_RESULT: ISSUES_FOUND` otherwise
