#!/usr/bin/env python3
"""
rebrand.py — Swap the demo brand name and contact email across built .db files.

The bundled SQL ships with a demo brand ("EpicMindArt") and contact email
baked into translation / SEO / product text. When you build a .db set for your
own project, run this once to replace them everywhere at once — so another
person gets a database carrying THEIR brand and THEIR email.

Usage:
  python rebrand.py --db src/data --brand "Coffee Bros" --email "hi@coffeebros.com"
  python rebrand.py --db src/data/modules/niche-coffee-shop.db --brand "Acme"
  python rebrand.py --db src/data --brand "Acme" --dry-run

Flags:
  --db         .db file OR directory scanned recursively for *.db (default: src/data)
  --brand      New brand name (replaces --old-brand)
  --email      New contact email (replaces --old-email)
  --old-brand  String to replace (default: EpicMindArt)
  --old-email  Email to replace (default: EpicMindArt@gmail.com)
  --dry-run    Report how many cells would change, without writing

Only display/text columns are rewritten (names, descriptions, titles, alt text,
footer email, general.value). Identifiers — product slugs, media_key, ids,
translation keys — are intentionally left alone so product<->media links and
key lookups stay intact.

After a real run, run scripts/cleanup-sqlite-wal.py before committing the .db.
"""

import argparse
import sqlite3
import sys
from pathlib import Path

# table -> text/display columns that may carry brand/email copy
TARGET_COLUMNS = {
    "translations": ["value"],
    "seo_metadata": ["title", "description", "og_title", "og_description"],
    "media_metadata": ["alt", "title", "caption", "description"],
    "products": ["name", "description"],
    "general": ["value"],
}


def db_files(target: Path) -> list[Path]:
    if target.is_dir():
        return sorted(target.rglob("*.db"))
    if target.is_file():
        return [target]
    return []


def existing_columns(conn: sqlite3.Connection, table: str) -> set[str]:
    try:
        rows = conn.execute(f"PRAGMA table_info([{table}])").fetchall()
    except sqlite3.Error:
        return set()
    return {r[1] for r in rows}


def count_hits(conn: sqlite3.Connection, table: str, col: str, needle: str) -> int:
    q = f"SELECT COUNT(*) FROM [{table}] WHERE [{col}] LIKE ?"
    return conn.execute(q, (f"%{needle}%",)).fetchone()[0]


def process(db_path: Path, subs: list[tuple[str, str]], dry_run: bool) -> int:
    total = 0
    conn = sqlite3.connect(str(db_path))
    try:
        for table, cols in TARGET_COLUMNS.items():
            present = existing_columns(conn, table)
            if not present:
                continue
            for col in cols:
                if col not in present:
                    continue
                # email must run before brand: the email contains the brand
                # substring, so replacing the bare brand first would orphan it.
                for old, new in subs:
                    hits = count_hits(conn, table, col, old)
                    if not hits:
                        continue
                    total += hits
                    if dry_run:
                        print(
                            f"  [dry-run] {db_path.name}: {table}.{col} — "
                            f"{hits} cell(s) contain '{old}'"
                        )
                    else:
                        conn.execute(
                            f"UPDATE [{table}] SET [{col}] = REPLACE([{col}], ?, ?) "
                            f"WHERE [{col}] LIKE ?",
                            (old, new, f"%{old}%"),
                        )
                        print(
                            f"  {db_path.name}: {table}.{col} — "
                            f"{hits} cell(s): '{old}' -> '{new}'"
                        )
        if not dry_run:
            conn.commit()
    finally:
        conn.close()
    return total


def main() -> int:
    ap = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    ap.add_argument("--db", type=Path, default=Path("src/data"))
    ap.add_argument("--brand")
    ap.add_argument("--email")
    ap.add_argument("--old-brand", default="EpicMindArt")
    ap.add_argument("--old-email", default="EpicMindArt@gmail.com")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    if not args.brand and not args.email:
        ap.error("provide --brand and/or --email (nothing to replace otherwise)")

    # Order matters: replace the full email before the bare brand string.
    subs: list[tuple[str, str]] = []
    if args.email:
        subs.append((args.old_email, args.email))
    if args.brand:
        subs.append((args.old_brand, args.brand))

    dbs = db_files(args.db)
    if not dbs:
        print(f"No .db files found at {args.db}", file=sys.stderr)
        return 1

    print(f"Scanning {len(dbs)} .db file(s) under {args.db}")
    grand = 0
    for db in dbs:
        grand += process(db, subs, args.dry_run)

    verb = "would change" if args.dry_run else "changed"
    print(f"\n{'[dry-run] ' if args.dry_run else ''}done. cells {verb}: {grand}")
    if not args.dry_run and grand:
        print("Reminder: run scripts/cleanup-sqlite-wal.py before committing the .db files.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
