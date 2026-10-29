#!/bin/sh
# Tự cài thư viện vào named volume node_modules khi package.json / package-lock.json thay đổi.
set -e

if [ -f package.json ]; then
  stamp=node_modules/.install-stamp
  if [ ! -f "$stamp" ] || [ package.json -nt "$stamp" ] || { [ -f package-lock.json ] && [ package-lock.json -nt "$stamp" ]; }; then
    echo "[vocamaster] Đang cài thư viện (npm install)..."
    npm install
    touch "$stamp"
  fi
fi

exec "$@"
