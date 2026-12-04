#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd -- "$(dirname -- "$0")" && pwd)"
docker run --rm \
  --mount "type=bind,source=$project_dir,target=/app" \
  --volume /app/node_modules \
  --workdir /app \
  node:24 bash ./entrypoint.sh
