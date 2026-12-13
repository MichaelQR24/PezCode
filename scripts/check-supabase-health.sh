#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${SUPABASE_URL:-}" || -z "${SUPABASE_ANON_KEY:-}" ]]; then
  echo 'Resultado: faltan los secretos de Supabase.'
  exit 1
fi

if [[ ! "${SUPABASE_URL:-}" =~ ^https://[a-zA-Z0-9-]+\.supabase\.co/?$ ]]; then
  echo 'Resultado: origen de Supabase inválido.'
  exit 1
fi

for attempt in 1 2 3; do
  if ! status=$(curl --silent --show-error --max-time 10 \
    --request GET --output /dev/null --write-out '%{http_code}' \
    --header "apikey: ${SUPABASE_ANON_KEY:-}" \
    --header "Authorization: Bearer ${SUPABASE_ANON_KEY:-}" \
    "${SUPABASE_URL%/}/rest/v1/fish?select=id&limit=1" 2>/dev/null); then
    status=000
  fi
  printf 'HTTP %s\n' "$status"
  if [[ "$status" == 200 ]]; then
    echo 'Resultado: correcto.'
    exit 0
  fi
  if [[ "$attempt" != 3 ]]; then
    sleep 5
  fi
done

echo 'Resultado: falló la consulta de salud.'
exit 1
