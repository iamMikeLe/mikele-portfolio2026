#!/bin/sh
# Smoke check. Usage: ./smoke.sh [base-url]   (default http://127.0.0.1:8080)
# Reads SHARED_SECRET from the environment, or from .env next to this script.
base="${1:-http://127.0.0.1:8080}"
cd "$(dirname "$0")" || exit 1
if [ -z "${SHARED_SECRET:-}" ] && [ -f .env ]; then
  # Last SHARED_SECRET= line, without a trailing \r or surrounding quotes.
  SHARED_SECRET="$(sed -n 's/^SHARED_SECRET=//p' .env | tail -n 1 | tr -d '\r' | sed "s/^[\"']//; s/[\"']\$//")"
fi
: "${SHARED_SECRET:?Set SHARED_SECRET or fill in .env}"
embedding_model="${EMBEDDING_MODEL:-nomic-embed-text}"
collection="${QDRANT_COLLECTION:-portfolio}" # created by the ingestion script (T10)

# The secret goes to curl on stdin (-H @-), not on the command line.
status() {
  secret="$1"
  shift
  if [ -n "$secret" ]; then
    printf 'Authorization: Bearer %s\n' "$secret" | curl -s -o /dev/null -w '%{http_code}' -H @- "$@"
  else
    curl -s -o /dev/null -w '%{http_code}' "$@"
  fi
}

search="/qdrant/collections/$collection/points/query"
for route in "GET /health" "POST /ollama/api/chat" "POST $search"; do
  method="${route%% *}"
  path="${route#* }"
  echo "no secret, $route (expect 401): $(status '' -X "$method" "$base$path")"
  echo "wrong secret, $route (expect 401): $(status wrong -X "$method" "$base$path")"
done
echo "unknown route with secret (expect 404): $(status "$SHARED_SECRET" "$base/other")"
echo "embedding (expect 200): $(status "$SHARED_SECRET" -d "{\"model\":\"$embedding_model\",\"input\":\"hello\"}" "$base/ollama/api/embed")"

code="$(status "$SHARED_SECRET" -H 'Content-Type: application/json' -d '{"limit":1}' "$base$search")"
if [ "$code" = "404" ]; then
  echo "search with secret: skipped, collection '$collection' not found (the ingestion script, T10, creates it)"
else
  echo "search with secret (expect 200): $code"
fi

echo "health (expect 200 and a non-empty models list):"
printf 'Authorization: Bearer %s\n' "$SHARED_SECRET" | curl -s -H @- "$base/health"
echo
