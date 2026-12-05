#!/bin/sh
# Measures generation speed and memory. Usage: ./benchmark.sh <model> [runs]
# Run on the server, from this folder, with the stack up.
model="${1:?Usage: ./benchmark.sh <model> [runs]}"
runs="${2:-3}"
prompt="Describe in about 150 words what a portfolio website is for."

i=1
while [ "$i" -le "$runs" ]; do
  echo "run $i:"
  docker compose exec -T ollama ollama run "$model" --verbose "$prompt" 2>&1 | grep -E 'eval rate|eval count'
  i=$((i + 1))
done
echo "Memory:"
docker stats --no-stream --format '{{.Name}} {{.MemUsage}}' | grep ollama
