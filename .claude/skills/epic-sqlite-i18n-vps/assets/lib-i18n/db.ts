import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { DATA_DIR, MODULES_DIR, SETTINGS_DB } from "./config";

const handles = new Map<string, Database.Database>();

export function openDb(sourcePath: string): Database.Database {
  const cached = handles.get(sourcePath);
  if (cached) {
    try {
      cached.pragma("user_version");
      return cached;
    } catch {
      handles.delete(sourcePath);
    }
  }
  const db = new Database(sourcePath, {
    readonly: true,
    fileMustExist: true,
  });
  handles.set(sourcePath, db);
  return db;
}

export function openSettings(): Database.Database {
  return openDb(SETTINGS_DB);
}

export function openModule(dbFilename: string): Database.Database {
  const fullPath = path.isAbsolute(dbFilename)
    ? dbFilename
    : path.join(DATA_DIR, dbFilename);
  return openDb(fullPath);
}

export function moduleExists(dbFilename: string): boolean {
  const fullPath = path.isAbsolute(dbFilename)
    ? dbFilename
    : path.join(DATA_DIR, dbFilename);
  return fs.existsSync(fullPath);
}

export function closeAll(): void {
  for (const [, db] of handles) {
    try {
      db.close();
    } catch {
      // ignore
    }
  }
  handles.clear();
}

export { MODULES_DIR };
