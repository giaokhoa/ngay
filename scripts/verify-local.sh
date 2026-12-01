#!/usr/bin/env bash
# Explicit owner policy: GitHub Actions CI is disabled_manually.
# This checks a clean, immutable Git tree locally; it is NOT a GitHub CI check.
set -Eeuo pipefail

usage() {
  echo "Usage: bash scripts/verify-local.sh [--with-docker]" >&2
  echo "Default: frozen install, format, lint, typecheck, tests and builds." >&2
  echo "--with-docker: additionally validate Compose and build both images." >&2
}
with_docker=false
if [[ "${1:-}" == "--with-docker" && "$#" -eq 1 ]]; then
  with_docker=true
elif [[ "$#" -ne 0 ]]; then
  usage
  exit 2
fi

repo="$(git rev-parse --show-toplevel)"
cd "$repo"
if [[ -n "$(git status --porcelain --untracked-files=normal)" ]]; then
  echo "REFUSED: commit or clean all tracked/untracked changes before verification." >&2
  exit 3
fi
sha="$(git rev-parse HEAD)"
tree="$(git rev-parse 'HEAD^{tree}')"
printf 'LOCAL VERIFICATION ONLY (GitHub CI disabled_manually)\n'
printf 'COMMIT=%s\nTREE=%s\n' "$sha" "$tree"
printf 'NODE=%s\nPNPM=%s\n' "$(node --version)" "$(pnpm --version)"

pnpm install --frozen-lockfile
pnpm run ci

if "$with_docker"; then
  command -v docker >/dev/null || {
    echo "FAILED: --with-docker was requested but docker is not installed." >&2
    exit 4
  }
  POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-local-validation-only}" \
    docker compose -f compose.production.yml config >/dev/null
  docker build -f Dockerfile.api -t ngay-api:local-verification .
  docker build -f Dockerfile.web -t ngay-web:local-verification .
  echo "DOCKER=PASS (Compose + API/Web images)"
else
  echo "DOCKER=NOT_RUN (pass --with-docker when Docker is available)"
fi

if [[ "$(git rev-parse HEAD)" != "$sha" || "$(git rev-parse 'HEAD^{tree}')" != "$tree" ||
      -n "$(git status --porcelain --untracked-files=normal)" ]]; then
  echo "REFUSED: worktree changed while checks were running; no valid snapshot." >&2
  exit 5
fi
echo "LOCAL_VERIFICATION=PASS"
printf 'VERIFIED_COMMIT=%s\nVERIFIED_TREE=%s\n' "$sha" "$tree"
echo "GITHUB_ACTIONS=NOT_RUN (do not claim a GitHub check passed)"
