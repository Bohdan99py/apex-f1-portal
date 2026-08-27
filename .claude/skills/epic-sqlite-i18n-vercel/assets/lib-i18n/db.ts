import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Database from "better-sqlite3";
import { DATA_DIR, IS_PROD, MODULES_DIR, SETTINGS_DB } from "./config";

const handles = new Map<string, Database.Database>();

function resolveRuntimePath(sourcePath: string): string {
  if (!IS_PROD) return sourcePath;
  const rel = path.relative(DATA_DIR, sourcePath);
  const tmpPath = path.join(os.tmpdir(), "i18n-modules", rel);
  if (!fs.existsSync(tmpPath)) {
    fs.mkdirSync(path.dirname(tmpPath), { recursive: true });
    fs.copyFileSync(sourcePath, tmpPath);
    return tmpPath;
  }
  const src = fs.statSync(sourcePath);
  const tmp = fs.statSync(tmpPath);
  if (src.mtimeMs > tmp.mtimeMs || src.size !== tmp.size) {
    fs.copyFileSync(sourcePath, tmpPath);
  }
  return tmpPath;
}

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
  const runtimePath = resolveRuntimePath(sourcePath);
  const db = new Database(runtimePath, {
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

export { MODULES_DIR };
