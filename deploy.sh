#!/usr/bin/env bash
# Production deploy: pull, build, restart, then check the live site.
set -euo pipefail
cd "$(dirname "$0")"

SITE_URL="https://partshubaustralia.com.au"
API_URL="https://app.partsmanager.com.au/api/v1"
PROXY=autopartspro-proxy-nginx-1

git pull --ff-only

# Pages are rendered from the API, so deploy pha-dashboard first.
curl -fsS -m 15 -o /dev/null "$API_URL/health" \
  || { echo "The API isn't healthy: $API_URL. Deploy pha-dashboard first."; exit 1; }

# Kept so a bad release can be undone without a rebuild.
for image in pha-storefront-app pha-storefront-nginx; do
  docker image inspect "$image:latest" >/dev/null 2>&1 && docker tag "$image:latest" "$image:previous"
done || true

# One at a time: parallel builds beside the live stack exhausted host RAM.
time docker compose build app
time docker compose build storefront
time docker compose up -d --remove-orphans --wait --wait-timeout 120

# The shared proxy resolves upstream IPs once at start, so reload it.
docker exec "$PROXY" nginx -t && docker exec "$PROXY" nginx -s reload \
  || echo "WARNING: proxy reload failed, expect 502s until it's fixed"

curl -fsSL -m 15 --retry 8 --retry-delay 3 --retry-all-errors -o /dev/null "$SITE_URL/" || {
  echo "DEPLOY CHECK FAILED: $SITE_URL not reachable"
  echo "Undo with: STOREFRONT_TAG=previous docker compose up -d --no-build && docker exec $PROXY nginx -s reload"
  exit 1
}
echo "Smoke test OK: $SITE_URL"

docker compose ps -a
docker image prune -f
echo "Follow logs with: docker compose logs -f --tail=50"
