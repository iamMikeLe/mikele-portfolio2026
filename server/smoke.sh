#!/bin/sh
# Smoke check. Usage: ./smoke.sh [base-url]   (default http://127.0.0.1:8080)
# Reads SHARED_SECRET from the environment, or from .env next to this script.
base="${1:-http://127.0.0.1:8080}"
cd "$(dirname "$0")" || exit 1
if [ -z "${SHARED_SECRET:-}" ] && [ -f .env ]; then
  SHARED_SECRET="$(sed -n 's/^SHARED_SECRET=//p' .env)"
fi
: "${SHARED_SECRET:?Set SHARED_SECRET or fill in .env}"
embedding_model="${EMBEDDING_MODEL:-nomic-embed-text}"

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

for route in "GET /health" "POST /ollama/api/chat" "POST /qdrant/collections/portfolio/points/search"; do
  method="${route%% *}"
  path="${route#* }"
  echo "no secret, $route (expect 401): $(status '' -X "$method" "$base$path")"
  echo "wrong secret, $route (expect 401): $(status wrong -X "$method" "$base$path")"
done
echo "unknown route with secret (expect 404): $(status "$SHARED_SECRET" "$base/other")"
echo "embedding (expect 200): $(status "$SHARED_SECRET" -d "{\"model\":\"$embedding_model\",\"input\":\"hello\"}" "$base/ollama/api/embed")"
echo "health (expect 200 and a non-empty models list):"
printf 'Authorization: Bearer %s\n' "$SHARED_SECRET" | curl -s -H @- "$base/health"
echo
