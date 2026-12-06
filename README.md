# mikele-portfolio2026

My portfolio site for recruiters and clients: a home page, a resume that prints cleanly to PDF, and a
cover letter. Live at https://mikele-portfolio2026.vercel.app.

This repository is also meant to show how I work: every change starts as a GitHub issue with
acceptance criteria and ends as a reviewed, tested pull request, with AI coding agents doing much of
the implementation and review under my direction.

## Stack

- Next.js 16 (App Router), React 19, TypeScript (strict), Bulma
- Vitest, Testing Library and MSW for unit and integration tests; Playwright for browser smoke tests
- GitHub Actions for CI, Vercel for hosting and PR previews, Vercel Web Analytics

## How it's built

I use [Claude Code](https://claude.com/claude-code) with a workflow defined in this repository:

- **Rules:** [`CLAUDE.md`](CLAUDE.md) holds the project's conventions: naming, strict typing, test
  layers, a 300-line file limit, and that merging is always mine.
- **Planning:** `/backlog` turns a task list into issues with acceptance criteria, tests and an
  estimate. `/plan-waves` groups them into waves that can run in parallel without touching the same
  files; the plan is pinned as issue #21.
- **Delivery:** `/deliver` starts one implementer agent per issue, each in its own git worktree. It
  writes the tests first, makes the smallest change and opens a draft PR. A separate reviewer agent
  checks every acceptance criterion and the [review rules](.claude/skills/review-rules/SKILL.md),
  running the app where reading the code isn't enough, for at most two rounds.
- **Gates:** CI runs typecheck, lint, format, tests and the build, then the Playwright suite; Vercel
  builds a preview of every PR. I review, test the preview and merge.
- **Smaller work:** `/quick-fix` for 1-3 file changes and `/work-on` for single features, each with a
  checkpoint before anything is committed.

The agents, commands, hooks and review rules are in [`.claude/`](.claude/), and each wave's notes
(what the reviews caught, what an agent got wrong, time against estimate) are comments on issue #21.

## Development

Node 22.22.2 up to 24.x (`.nvmrc` pins 24, as do CI and Vercel).

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck, lint, format:check, test, build
npm run test:e2e   # Playwright smoke tests; run `npx playwright install chromium` once
```

Deployment and rollback are described in [`docs/deploy.md`](docs/deploy.md).

## Next

An optional "Ask about Mike" chat that answers visitors' questions from the public notes in
`content/knowledge/`. The server side is in `server/`; the chat is paused while I choose between a
self-hosted model and a hosted API (issues #7, #8, #10, #11, #12).

## License

The code is MIT licensed. The site's content (copy, resume, photos, reference letter and
`content/knowledge/`) is not; see [`LICENSE`](LICENSE).
