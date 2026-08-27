#!/usr/bin/env python3
"""
apply_sql.py — Apply SQL files to SQLite databases.

Usage:
  python apply_sql.py --db <path.db> --file <path.sql>
  python apply_sql.py --db <path.db> --dir <sql_dir> [--pattern <glob>]

Flags:
  --db       Target .db file (will be created if it doesn't exist)
  --file     Single .sql file to apply
  --dir      Directory of .sql files (applied in sorted order)
  --pattern  Glob filter for --dir (e.g. "010-base-*.sql")
  --dry-run  Show which files would be applied without executing
"""

import argparse
import glob
import os
import sqlite3
import sys


def get_table_counts(conn):
    """Return dict of table_name -> row_count for all tables."""
    cursor = conn.execute(
        "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
    )
    tables = [row[0] for row in cursor.fetchall()]
    counts = {}
    for table in tables:
        cursor = conn.execute(f"SELECT COUNT(*) FROM [{table}]")
        counts[table] = cursor.fetchone()[0]
    return counts


def split_sql_statements(sql_content):
    """Split SQL content into individual statements, respecting string literals."""
    statements = []
    current = []
    in_string = False
    string_char = None
    i = 0
    chars = sql_content

    while i < len(chars):
        ch = chars[i]

        # Handle string literals
        if not in_string and ch in ("'", '"'):
            in_string = True
            string_char = ch
            current.append(ch)
        elif in_string and ch == string_char:
            # Check for escaped quote ('')
            if i + 1 < len(chars) and chars[i + 1] == string_char:
                current.append(ch)
                current.append(chars[i + 1])
                i += 2
                continue
            in_string = False
            current.append(ch)
        elif not in_string and ch == '-' and i + 1 < len(chars) and chars[i + 1] == '-':
            # Skip single-line comments
            while i < len(chars) and chars[i] != '\n':
                i += 1
            i += 1
            continue
        elif not in_string and ch == ';':
            current.append(ch)
            stmt = ''.join(current).strip()
            if stmt and stmt != ';':
                statements.append(stmt)
            current = []
        else:
            current.append(ch)
        i += 1

    # Handle last statement without trailing semicolon
    remaining = ''.join(current).strip()
    if remaining:
        statements.append(remaining)

    return statements


def apply_sql_file(db_path, sql_path, verbose=True):
    """Apply a single .sql file to a database."""
    if not os.path.exists(sql_path):
        print(f"  ERROR: SQL file not found: {sql_path}", file=sys.stderr)
        return False

    with open(sql_path, "r", encoding="utf-8") as f:
        sql_content = f.read()

    if not sql_content.strip():
        print(f"  SKIP: Empty file: {os.path.basename(sql_path)}")
        return True

    conn = sqlite3.connect(db_path)
    try:
        before = get_table_counts(conn)

        # Split into statements and execute individually
        # This allows graceful handling of ALTER TABLE on existing columns
        statements = split_sql_statements(sql_content)
        skipped = 0
        for stmt in statements:
            try:
                conn.execute(stmt)
            except sqlite3.OperationalError as e:
                err_msg = str(e).lower()
                # Gracefully skip "duplicate column name" from ALTER TABLE
                if "duplicate column" in err_msg:
                    skipped += 1
                    if verbose:
                        print(f"  SKIP (column exists): {stmt.strip()[:60]}...")
                else:
                    raise
        conn.commit()
        after = get_table_counts(conn)

        if verbose:
            filename = os.path.basename(sql_path)
            new_tables = set(after.keys()) - set(before.keys())
            changed = []
            for table in sorted(after.keys()):
                old = before.get(table, 0)
                new = after[table]
                if new != old:
                    changed.append(f"{table}: {old} -> {new}")

            parts = [f"  OK: {filename}"]
            if new_tables:
                parts.append(f"new tables: {', '.join(sorted(new_tables))}")
            if changed:
                parts.append(f"rows: {'; '.join(changed)}")
            print(" | ".join(parts))

        return True
    except sqlite3.Error as e:
        print(f"  ERROR in {os.path.basename(sql_path)}: {e}", file=sys.stderr)
        return False
    finally:
        conn.close()


def main():
    parser = argparse.ArgumentParser(description="Apply SQL files to SQLite databases")
    parser.add_argument("--db", required=True, help="Target .db file path")
    parser.add_argument("--file", help="Single .sql file to apply")
    parser.add_argument("--dir", help="Directory containing .sql files")
    parser.add_argument("--pattern", default="*.sql", help="Glob pattern for --dir")
    parser.add_argument("--dry-run", action="store_true", help="Show files without executing")
    args = parser.parse_args()

    if not args.file and not args.dir:
        parser.error("Provide either --file or --dir")

    # Ensure db directory exists
    db_dir = os.path.dirname(args.db)
    if db_dir:
        os.makedirs(db_dir, exist_ok=True)

    db_existed = os.path.exists(args.db)
    print(f"Database: {args.db} ({'exists' if db_existed else 'will be created'})")

    sql_files = []
    if args.file:
        sql_files = [args.file]
    elif args.dir:
        search_pattern = os.path.join(args.dir, args.pattern)
        sql_files = sorted(glob.glob(search_pattern))
        if not sql_files:
            print(f"No files matching: {search_pattern}")
            sys.exit(1)

    print(f"Files to apply: {len(sql_files)}")

    if args.dry_run:
        for f in sql_files:
            print(f"  [dry-run] {os.path.basename(f)}")
        return

    success = 0
    errors = 0
    for sql_file in sql_files:
        if apply_sql_file(args.db, sql_file):
            success += 1
        else:
            errors += 1

    # Final stats
    print(f"\nDone: {success} applied, {errors} errors")
    if os.path.exists(args.db):
        conn = sqlite3.connect(args.db)
        counts = get_table_counts(conn)
        conn.close()
        print("Final state:")
        for table, count in sorted(counts.items()):
            print(f"  {table}: {count} rows")


if __name__ == "__main__":
    main()
