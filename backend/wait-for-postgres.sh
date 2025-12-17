#!/bin/sh
host="$1"
shift
cmd="$@"
until pg_isready -h "$host" -p 5432 -U "$DB_USER"; do
  echo "Waiting for Postgres..."
  sleep 2
done
exec $cmd
 