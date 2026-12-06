# mikele-portfolio2026

Mike Le's personal portfolio site (home, resume, hire-me) for recruiters and clients, built with
Next.js 16 (App Router), React 19, TypeScript and Bulma, with Merriweather loaded through `next/font`.
Planned: an "Ask about Mike" AI chat backed by a self-hosted LLM and a RAG index
(see the task list in `README.md`).

## Commands

- Node 22.22.2 up to 24.x (CI and Vercel run on 24)
- `npm install` - install dependencies
- `npm run dev` - run the app locally on http://localhost:3000
- `npm run build` - production build
- `npm test` - run the Vitest suite once
- `npm run typecheck`, `npm run lint`, `npm run format:check` - the individual checks
- `npm run test:e2e` - Playwright smoke suite (Chromium) against a production build; run `npx playwright install chromium` once. Not part of `check`; CI runs it in its own job after `check`
- `npm run check` - typecheck, lint, format:check, test and build, in that order; must pass before a PR
  (the `/check` command runs it)

## Structure

```text
src/app/              App Router routes: page.tsx per route (home, resume, hire-me), layout.tsx,
                      opengraph-image.tsx (share image)
src/app/content/      page copy and resume data (resumeContent.ts, HomepageContent.tsx)
src/app/styles/       site-wide styles on top of Bulma, split by area (base, sections, resume, print)
src/components/       shared components (navbar)
src/assets/images/    images imported by pages
public/               static files served as they are
content/knowledge/    public corpus for the planned RAG index
server/               LLM server setup (compose, Caddyfile, smoke and benchmark scripts)
docs/                 deployment notes (deploy.md)
.github/workflows/    CI: check.yml (`npm run check`), release.yml
vitest.config.*, vitest.setup.ts   test setup (jsdom, Testing Library matchers, MSW server)
```
Planned by the task list: `src/app/api/` (chat route) and the ingestion scripts under `server/`.

## Conventions

- Spell names out (`navigation`, not `nav`); common terms like `id`, `url` and short-lived locals are fine.
- No `utils` / `helpers` dumping grounds. A helper with one caller lives in the file that uses it.
- Use the type system the language offers; don't silence the type checker or linter without a
  one-line reason.
- Pages compose components and read copy from `src/app/content/`; long text and resume data live
  there, not inline in pages.
- Components are server components by default; `"use client"` only where state, effects or browser
  APIs are needed, kept as small as possible (example: `src/app/resume/PrintButton.tsx`).
- The LLM server's URL and secret are read only in server code (route handlers under `src/app/api/`)
  from env vars, never in client components and never as `NEXT_PUBLIC_` vars. The browser talks only
  to `/api/chat`.
- `content/knowledge/` holds only information meant to be public: no employer or client code,
  internal names, private repositories or personal data beyond the published contact details.
- Examples: a page -> `src/app/resume/page.tsx`; a client component -> `src/app/resume/PrintButton.tsx`;
  content data -> `src/app/content/resumeContent.ts`; shared component -> `src/components/navbar/Navbar.tsx`.
- Named exports for new modules, except files Next.js requires a default export from (`page.tsx`,
  `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, config files). Existing components use
  default exports; don't convert them in passing.
- Strict TypeScript (`strict`, `noUncheckedIndexedAccess`): no `any`, no `as` casts except `as const`
  (partial mocks in tests excepted), no `@ts-ignore` / `@ts-expect-error` without a one-line reason.
- `useMemo` / `useCallback` only for measurably expensive work or memoized children.
- Styling: Bulma classes first, then site-wide rules in `src/app/styles/`. No CSS-in-JS.

## Branches and commits

- Never commit or push to `main`. All work goes through PRs against `develop`.
- Branch, commit and PR title formats: `.claude/templates/git/`.
- Never force-push, never skip hooks, never amend a pushed commit.

## Workflow

- One task, one branch in its own worktree, one PR.
- Read the closest existing example of what you're adding before writing it, and match its shape.
- Ask about blocking questions instead of guessing. Only an explicit approval starts the work.
- Merging is always mine. Nothing is ever pushed to `main` or `develop` directly.
- Report real results. Never say a check passed unless you ran it and saw it pass.
- Running the app: point it at temporary data, never the repo's real data files, and stop every
  process you started before you report. Never stop a process you didn't start.
- Single tasks run through `/work-on`: structural changes get a plan from the `architect` agent;
  the `implementer` builds; the `task-reviewer` reviews with `review-rules`, at most 3 rounds.
  Commit, push and PR only after my reply at each checkpoint.
- Small, local changes (1-3 files, nothing structural) run through `/quick-fix`: one `implementer` in a
  worktree, a diff review by the main session with `review-rules`, then the same commit checkpoint.
  Features, structural changes and unclear tasks use `/work-on`; several independent tasks use waves.
- Sprints run through `/backlog`, `/plan-waves` and `/deliver`: one `wave-implementer` per issue,
  reviewed by the `wave-reviewer` with `review-rules`, at most 2 rounds. Wave-implementers commit, push
  their own task branch and open draft PRs without asking; comments on issues and PRs follow
  `/deliver`.

## Tests

- Tests sit next to the file they test, following the project's naming (`foo.ts` -> `foo.test.ts`, `Foo.tsx` -> `Foo.test.tsx`).
- New logic gets a test for the main path and at least one edge or failure case.
- Test behaviour through the public interface, not implementation details.
- Layers (default; setup-claude adapts them to the repo's tools):
  - unit: pure logic only;
  - integration: a module or screen used through its public interface, with external services
    (network, queues, third-party APIs) mocked at the boundary;
  - server: route handlers tested in-process with the LLM server and vector store mocked, never
    against the real server;
  - end-to-end: a small smoke suite against the real app (`e2e/*.spec.ts`, `npm run test:e2e`); extend
    it only for what jsdom can't see (layout, clipping, print), not in every PR.
- Tooling: Vitest with jsdom, Testing Library and MSW, set up in the Vitest config and
  `vitest.setup.ts`. Test files match `src/**/*.test.{ts,tsx}` and `server/**/*.test.{ts,tsx}`. The
  shared MSW server fails any request without a handler.
- Components, hooks and pages are tested with Testing Library through roles, labels and text, against
  MSW for network calls.
- jsdom doesn't apply CSS, so purely visual states (hover, responsive layout, print styles) are
  checked by eye in the running app, not asserted in unit tests.
- Per feature: one test for the main success case and one for failure or an edge case. No snapshots,
  no tests of internal calls, no coverage targets.
- Never weaken, skip or delete a test to make it pass.

## Size

- The smallest change that fully solves the issue. No refactors outside it; list them as follow-ups.
- Aim for files around 100-150 lines.
- No code file (source, tests and styles alike) over 300 lines. Split it by responsibility. If
  there's a good reason to keep it whole (a list, a generated table), put a `large-file: <reason>`
  comment on its first line, in the file's comment syntax, and repeat the reason in the PR.
  A hook blocks commits and PRs that break this.

## Writing

- Docs, comments and PR text are short, plain and written for the team working on this product.
- Write about the product, not about how the work was organised.
