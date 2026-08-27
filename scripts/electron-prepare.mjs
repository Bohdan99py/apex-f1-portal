import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");

if (!fs.existsSync(path.join(standalone, "server.js"))) {
  console.error(
    "Нет .next/standalone/server.js — сначала выполните next build (нужен output: 'standalone').",
  );
  process.exit(1);
}

const junkEntries = [
  "python_embeded",
  "python_scripts",
  "dist",
  "dist-node",
  "docs",
  "brain_index",
  "sql-local",
  "tools",
  "temp",
  ".trash",
  "electron",
  "scripts",
  ".data-local",
  "CLAUDE.md",
  "biome.json",
  "icon.ico",
  "next-js.card.md",
  "preview.webp",
  "project.json",
  "postcss.config.mjs",
  "tailwind.config.ts",
  "tsconfig.json",
  "tsconfig.tsbuildinfo",
  "package-lock.json",
  "next.config.ts",
  "next-env.d.ts",
  "errors.txt",
  "biome-errors.txt",
  "trigger.txt",
];
let pruned = 0;
for (const entry of junkEntries) {
  const target = path.join(standalone, entry);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
    pruned += 1;
  }
}
for (const name of fs.readdirSync(standalone)) {
  if (name.endsWith(".bat")) {
    fs.rmSync(path.join(standalone, name), { force: true });
    pruned += 1;
  }
}
console.log(
  `Standalone очищен от лишнего (Turbopack трейсит весь корень из-за fs-поиска в src/lib/python.ts): удалено записей: ${pruned}`,
);

const moduleDirs = [
  path.join(standalone, "node_modules"),
  path.join(standalone, ".next", "node_modules"),
];
let materialized = 0;
for (const moduleDir of moduleDirs) {
  if (!fs.existsSync(moduleDir)) {
    continue;
  }
  const entries = [];
  for (const name of fs.readdirSync(moduleDir)) {
    if (name.startsWith("@")) {
      for (const sub of fs.readdirSync(path.join(moduleDir, name))) {
        entries.push(path.join(name, sub));
      }
    } else {
      entries.push(name);
    }
  }
  for (const entry of entries) {
    const entryPath = path.join(moduleDir, entry);
    if (!fs.lstatSync(entryPath).isSymbolicLink()) {
      continue;
    }
    const target = fs.realpathSync(entryPath);
    fs.rmSync(entryPath, { recursive: true, force: true });
    fs.cpSync(target, entryPath, { recursive: true, dereference: true });
    materialized += 1;
  }
}
console.log(
  `Symlink-алиасы externals (better-sqlite3-<hash> и т.п.) заменены физическими копиями: ${materialized} (иначе портативная копия падает с Cannot find module)`,
);

const staticSrc = path.join(root, ".next", "static");
const staticDest = path.join(standalone, ".next", "static");
fs.rmSync(staticDest, { recursive: true, force: true });
fs.cpSync(staticSrc, staticDest, { recursive: true });
console.log("Скопировано: .next/static -> .next/standalone/.next/static");

const publicSrc = path.join(root, "public");
const publicDest = path.join(standalone, "public");
if (fs.existsSync(publicSrc)) {
  fs.rmSync(publicDest, { recursive: true, force: true });
  fs.cpSync(publicSrc, publicDest, { recursive: true });
  console.log("Скопировано: public -> .next/standalone/public");
}

const runtimeSrc = path.join(
  root,
  "node_modules",
  "next",
  "dist",
  "compiled",
  "next-server",
);
const standaloneNext = path.join(standalone, "node_modules", "next");
if (fs.existsSync(runtimeSrc) && fs.existsSync(standaloneNext)) {
  const runtimeDest = path.join(
    standaloneNext,
    "dist",
    "compiled",
    "next-server",
  );
  fs.mkdirSync(runtimeDest, { recursive: true });
  let added = 0;
  for (const f of fs.readdirSync(runtimeSrc)) {
    if (!f.endsWith(".runtime.prod.js")) {
      continue;
    }
    const dest = path.join(runtimeDest, f);
    if (!fs.existsSync(dest)) {
      fs.copyFileSync(path.join(runtimeSrc, f), dest);
      added += 1;
    }
  }
  console.log(
    `Дополнено недостающих next-server *.runtime.prod.js: ${added} (иначе API-роуты падают вне папки проекта)`,
  );
}

const envSrc = path.join(root, ".env.local");
if (fs.existsSync(envSrc)) {
  fs.copyFileSync(envSrc, path.join(standalone, ".env.local"));
  console.log("Скопировано: .env.local -> .next/standalone/.env.local");
}

const nodeDir = path.join(root, "dist-node");
fs.mkdirSync(nodeDir, { recursive: true });
fs.copyFileSync(process.execPath, path.join(nodeDir, "node.exe"));
console.log(`Скопирован node.exe (${process.version}) -> dist-node/node.exe`);

console.log("Готово к electron-builder.");
