#!/usr/bin/env bash
# free signals: https://194-242-56-10.sslip.io/m/gh
# Package the standalone build: server + .next/static + public, no data, no env files.
set -euo pipefail
cd "$(dirname "$0")/.."
./scripts/assemble.sh
out="$(cd .. && pwd)/everytick-web-release.tgz"
tar czf "$out" -C .next/standalone --exclude='./data' --exclude='.env*' .
echo "$out"
