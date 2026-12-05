#!/bin/sh
# Smoke check. Usage: SHARED_SECRET=... ./smoke.sh [base-url]   (default http://127.0.0.1:8080)
base="${1:-http://127.0.0.1:8080}"
: "${SHARED_SECRET:?Set SHARED_SECRET}"

status() { curl -s -o /dev/null -w '%{http_code}' "$@"; }
auth="Authorization: Bearer $SHARED_SECRET"

echo "no secret (expect 401): $(status "$base/health")"
echo "wrong secret (expect 401): $(status -H 'Authorization: Bearer wrong' "$base/health")"
echo "health (expect 200 and a non-empty models list):"
curl -s -H "$auth" "$base/health"
echo
echo "embedding (expect 200): $(status -H "$auth" -d '{"model":"nomic-embed-text","input":"hello"}' "$base/ollama/api/embed")"
echo "vector store (expect 200): $(status -H "$auth" "$base/qdrant/collections")"
