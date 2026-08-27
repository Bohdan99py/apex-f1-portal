#!/usr/bin/env bash
#
# hot-swap-db.sh — atomically replace a SQLite module .db on a running VPS
# without restarting the Node.js process.
#
# Usage:
#   ./hot-swap-db.sh <source-new.db> <target-mounted.db>
#
# Example:
#   ./hot-swap-db.sh /tmp/niche-coffee-shop.db.new \
#                    /var/www/coffee/src/data/modules/niche-coffee-shop.db
#
# How it works:
#   1. Verifies the new .db opens and has the expected 4 tables.
#   2. mv is atomic on POSIX (rename(2)): readers see either the old file
#      or the new file, never a half-written state.
#   3. The runtime cache (in cache.ts) needs invalidation — either:
#      a) call invalidate() from an admin endpoint, or
#      b) restart the Node process (still no rebuild needed).
#
# Limitations:
#   - The Node process holds open handles to the OLD inode; they keep
#     reading old data until handles are recycled. Either call
#     invalidate() (clears module-level handles map) or restart Node.
#   - Don't use on Windows (rename is not atomic for open files).

set -euo pipefail

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 <source-new.db> <target-mounted.db>" >&2
  exit 1
fi

SRC="$1"
DST="$2"

if [ ! -f "$SRC" ]; then
  echo "ERROR: source file does not exist: $SRC" >&2
  exit 1
fi

if [ ! -d "$(dirname "$DST")" ]; then
  echo "ERROR: target directory does not exist: $(dirname "$DST")" >&2
  exit 1
fi

# Sanity-check the new DB: must have all 4 tables
EXPECTED_TABLES="translations media_metadata seo_metadata products"
for tbl in $EXPECTED_TABLES; do
  if ! sqlite3 "$SRC" "SELECT 1 FROM $tbl LIMIT 0;" > /dev/null 2>&1; then
    echo "ERROR: $SRC missing required table: $tbl" >&2
    exit 1
  fi
done

# Checkpoint any WAL leftover, then drop sidecars (defensive)
sqlite3 "$SRC" "PRAGMA wal_checkpoint(TRUNCATE); PRAGMA journal_mode=DELETE;" > /dev/null
rm -f "${SRC}-shm" "${SRC}-wal" "${SRC}-journal"

# Atomic replace
mv -f "$SRC" "$DST"

echo "swapped: $DST"
echo "next request reads new content; call invalidate() or restart Node to drop cached handles"
