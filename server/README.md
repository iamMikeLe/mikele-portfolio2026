# LLM server

Runs the chat model, the embedding model and the vector store for the "Ask about Mike" chat. The
Vercel `/api/chat` route is the only client; every request needs the shared secret.

```text
Vercel /api/chat --HTTPS--> Cloudflare Tunnel --> proxy (Caddy, checks secret)
                                                   |-- /ollama/*  -> Ollama (chat + embeddings)
                                                   |-- /qdrant/*  -> Qdrant (vector store)
                                                   `-- /health    -> Ollama's list of loaded models
```

No router ports are opened: the tunnel container dials out to Cloudflare. The proxy is published
only on `127.0.0.1:8080` of the server, for local checks.

## Hardware and OS

- Target: mini PC with an Intel N95 (4 cores, no GPU), 16 GB RAM, 512 GB SSD.
- Needs: 8 GB RAM free for a 3B model at Q4 (about 2 GB for the model, the rest for context, Qdrant and
  the OS), 10 GB disk for images and models.
- OS: run the stack on Linux. Preferred is Ubuntu Server replacing Windows; the fallback is WSL2 with
  Docker Engine inside it (not Docker Desktop, to save memory). Record the choice here once made:
  **OS choice: not decided yet.**

## Model choice

| Role | Model | Why |
|---|---|---|
| Chat | `llama3.2:3b-instruct-q4_K_M` | Small enough for CPU-only inference, good at following a system prompt. |
| Embeddings | `nomic-embed-text` | Small (about 270 MB), runs fast on CPU. |

Alternatives to benchmark if the 3B model is too slow: `llama3.2:1b` or `qwen2.5:1.5b`. Change
`CHAT_MODEL` in `.env`, then run the benchmark again.

## Benchmark

Not measured yet: it has to run on the mini PC. After setup, run `./benchmark.sh <model> 3` and fill in
the table. Keep the model that answers well at a speed that reads fine when streamed (roughly 5
tokens/s or more).

| Model | Tokens/s (eval rate) | Memory (ollama container) | Notes |
|---|---|---|---|
| `llama3.2:3b-instruct-q4_K_M` | to measure | to measure | |
| `llama3.2:1b` | to measure | to measure | |

## Setup

1. Install Docker Engine with the Compose plugin on the server.
2. Create a tunnel in the Cloudflare Zero Trust dashboard (Networks > Tunnels > Create, "Cloudflared").
   Copy its token. Add a public hostname for it pointing to the service `http://proxy:8080`.
3. `cp .env.example .env`, then set `SHARED_SECRET` (`openssl rand -hex 32`) and `TUNNEL_TOKEN`.
4. `docker compose up -d`. The first start downloads the images and models; follow it with
   `docker compose logs -f model-setup`.
5. Run the smoke check against the local proxy, then against the public address:

   ```bash
   SHARED_SECRET=<secret> ./smoke.sh
   SHARED_SECRET=<secret> ./smoke.sh https://<tunnel-hostname>
   ```

   Expected: both unauthenticated checks print `401`, `/health` returns a `models` list that contains
   the chat model, the embedding call and the vector store return `200`.
6. Set `SHARED_SECRET` and the tunnel's URL as server-side env vars on Vercel (used by T8).

## Health

`GET /health` (with the secret) returns Ollama's list of loaded models. The model is loaded when
`models` is not empty; `OLLAMA_KEEP_ALIVE=-1` keeps it in memory. An empty list means the model was
unloaded or is not pulled yet.

## Keeping replies within Vercel's limit

The route (T8) caps the reply length (`num_predict` in the Ollama request) and aborts the upstream
request when the browser disconnects; Ollama stops generating when its connection closes. The proxy
disables response buffering so tokens stream through.

## Update

```bash
docker compose pull && docker compose up -d      # newer images
docker compose run --rm model-setup               # re-pull models after changing .env
docker image prune -f
```

Rotate the secret by changing `SHARED_SECRET` in `.env` and on Vercel, then
`docker compose up -d proxy`.
