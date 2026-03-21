#!/bin/sh
set -e

export APIM_URL="${APIM_URL:-http://apim.pew.local}"
export APIM_HOST="${APIM_HOST:-apim.pew.local}"

exec /docker-entrypoint.sh "$@"
