"""
cleanup-sqlite-wal.py

Checkpoints every SQLite .db in src/data/ (merges -wal into main file,
sets journal_mode=DELETE), then deletes leftover -wal and -shm sidecar files.

WHY: SQLite in WAL mode keeps recent writes in a separate `<db>-wal` file
until checkpoint. Git only tracks the main `.db` (sidecars are in
.gitignore), so without checkpointing, recent changes are LOST when the
file is committed/deployed. Production reads main only and sees stale data.

Run manually after any sqlite3 CLI session that may have left WAL state:

  PYTHONIOENCODING=utf-8 python scripts/cleanup-sqlite-wal.py

Add --dry-run to preview without changes.
"""

import argparse
import os
import sqlite3
import sys
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "src" / "data"


def find_dbs(root: Path) -> list[Path]:
    return sorted(p for p in root.rglob("*.db") if p.is_file())


def checkpoint(db_path: Path, dry_run: bool) -> None:
    if dry_run:
        print(f"  [dry-run] would checkpoint: {db_path}")
        return
    with sqlite3.connect(str(db_path)) as conn:
        conn.execute("PRAGMA wal_checkpoint(TRUNCATE);")
        conn.execute("PRAGMA journal_mode=DELETE;")
        conn.commit()


def remove_sidecars(db_path: Path, dry_run: bool) -> list[Path]:
    removed = []
    for suffix in ("-shm", "-wal", "-journal"):
        side = db_path.with_name(db_path.name + suffix)
        if side.exists():
            if dry_run:
                print(f"  [dry-run] would remove: {side}")
            else:
                side.unlink()
                print(f"  removed: {side.name}")
            removed.append(side)
    return removed


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="show actions without changing files",
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=DATA_DIR,
        help=f"directory to scan recursively (default: {DATA_DIR})",
    )
    args = parser.parse_args()

    if not args.root.exists():
        print(f"ERROR: directory does not exist: {args.root}", file=sys.stderr)
        return 1

    dbs = find_dbs(args.root)
    if not dbs:
        print(f"No .db files found under {args.root}")
        return 0

    print(f"Scanning {len(dbs)} .db file(s) under {args.root}")
    total_removed = 0
    for db in dbs:
        rel = db.relative_to(args.root.parent)
        print(f"\n{rel}")
        checkpoint(db, args.dry_run)
        total_removed += len(remove_sidecars(db, args.dry_run))

    print(f"\n{'[dry-run] ' if args.dry_run else ''}done. sidecars removed: {total_removed}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
