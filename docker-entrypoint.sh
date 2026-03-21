#!/bin/sh
set -e

export APIM_URL="${APIM_URL:-http://apim.example.com}"
export APIM_HOST="${APIM_HOST:-apim.example.com}"

exec /docker-entrypoint.sh "$@"
