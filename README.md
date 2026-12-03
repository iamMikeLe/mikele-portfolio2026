# mikele-portfolio2026

My personal portfolio: home, resume, hire-me and blog pages, built with Next.js, React and Bulma.
It is moving out of the `mikele-mono` monorepo (git history kept). Next it gets an AI chat that answers
visitors' questions about me, using a small LLM and a RAG index running on my own server.

## Tasks

### Phase 1: Standalone and up to date

- **T1: Run outside the monorepo.** Inline the TypeScript config (strict, `noUncheckedIndexedAccess`)
  and the ESLint config, remove the `@mikele/*` dev dependencies, and add an npm
  lockfile. `npm install`, `npm run dev` and `npm run build` work from a fresh clone.
- **T2: Upgrade the framework.** Move to the current Next.js and React versions and fix any breaking
  changes. Replace `images.domains` with `images.remotePatterns`, and remove remote hosts the app
  doesn't use.
- **T3: Quality gate.** Add `typecheck`, `lint`, `format:check` and a `check` script that runs them in
  order. Add Prettier.
- **T4: Tidy the blog page.** `/blog` is a commented-out template. Either hide it from the navigation
  until there are posts, or turn it into a simple post list.
- **T5: Deploy.** Deploy the site (Vercel or my server), connect the domain, and write the steps
  in `docs/deploy.md`.

### Phase 2: AI chat ("Ask about Mike")

- **T6: Public knowledge corpus.** Markdown files in `content/knowledge/` describing my experience,
  projects, skills and how to contact me. Only content I'm happy to make public: no employer code,
  client details or private repositories.
- **T7: Chat UI.** A chat panel on the site that streams replies, shows a loading state, and has a
  clear offline message pointing to the resume when the backend isn't available. Built against a mock
  endpoint first.
- **T8: Chat API route.** `/api/chat` validates the input (length, message count), applies a rate
  limit per IP, and forwards requests to the LLM server using a shared secret kept in an env var. The
  LLM server is never called directly from the browser.
- **T9: LLM server setup.** Document and script the server side in `server/`: LLM runtime (e.g.
  Ollama or llama.cpp) with a small quantized model, an embedding model, and a vector store (e.g.
  pgvector or Qdrant), behind HTTPS and the shared secret.
- **T10: Ingestion.** A script that chunks the corpus from T6, embeds it, and loads it into the vector
  store. Re-running it replaces the old index.
- **T11: Retrieval-augmented answers.** The chat retrieves the most relevant chunks for each question,
  answers only from them, and links to the page or source a fact came from.
- **T12: Guardrails and evaluation.** A system prompt that keeps the assistant on topic and refuses
  off-topic or prompt-injection requests politely, plus a small set of test questions with expected
  answers to check quality after changes.

## Development

```bash
npm install
npm run dev
```
