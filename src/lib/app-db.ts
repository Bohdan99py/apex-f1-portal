import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

export type KvRow = {
  key: string;
  value: string;
  updated_at: string;
};

let handle: Database.Database | null = null;
let handlePath = "";

export function appDbPath(): string {
  const dir = process.env.USER_DATA_DIR ?? path.join(process.cwd(), ".data-local");
  return path.join(dir, "app.db");
}

function getDb(): Database.Database {
  const dbPath = appDbPath();
  if (handle && handlePath === dbPath) {
    try {
      handle.pragma("user_version");
      return handle;
    } catch {
      handle = null;
    }
  }
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new Database(dbPath);
  db.pragma("journal_mode = DELETE");
  db.exec(
    "CREATE TABLE IF NOT EXISTS app_kv (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')))",
  );
  handle = db;
  handlePath = dbPath;
  return db;
}

export function kvGet(key: string): KvRow | null {
  const row = getDb()
    .prepare("SELECT key, value, updated_at FROM app_kv WHERE key = ?")
    .get(key) as KvRow | undefined;
  return row ?? null;
}

export function kvSet(key: string, value: string): KvRow {
  getDb()
    .prepare(
      "INSERT INTO app_kv (key, value, updated_at) VALUES (?, ?, datetime('now', 'localtime')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
    )
    .run(key, value);
  const row = kvGet(key);
  if (!row) {
    throw new Error(`Не удалось сохранить ключ: ${key}`);
  }
  return row;
}
