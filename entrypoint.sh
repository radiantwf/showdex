#!/usr/bin/env bash
set -euo pipefail

corepack enable
pnpm install --frozen-lockfile --ignore-scripts
pnpm build:fast
