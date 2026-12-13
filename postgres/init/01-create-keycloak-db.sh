#!/bin/bash
# Runs only on first startup, when the postgres_data volume is empty.
set -e
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
  CREATE DATABASE keycloak OWNER ${POSTGRES_USER};
EOSQL