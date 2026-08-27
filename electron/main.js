const { app, BrowserWindow, Menu, Tray, dialog, ipcMain } = require("electron");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const net = require("node:net");
const path = require("node:path");

const WINDOW_MODE = "no-menu";
const WINDOW_MODE_VALUES = [
  "default",
  "no-menu",
  "frameless",
  "frameless-controls",
];
const TITLEBAR_HEIGHT = 36;

if (!WINDOW_MODE_VALUES.includes(WINDOW_MODE)) {
  throw new Error(
    `WINDOW_MODE "${WINDOW_MODE}" — допустимые значения: ${WINDOW_MODE_VALUES.join(", ")}`,
  );
}

const DEV_URL = "http://localhost:3052";

const DEFAULT_SETTINGS = {
  "_справка":
    "Файл читается при запуске приложения: изменил — перезапусти. trayIcon — показывать иконку в трее. minimizeToTray — кнопка 'Свернуть' прячет окно в трей. closeToTray — кнопка 'Закрыть' прячет в трей вместо выхода (выход — через ПКМ по иконке трея). Если включён minimizeToTray или closeToTray, иконка трея показывается принудительно. Подробности: docs/electron-python.md",
  trayIcon: false,
  minimizeToTray: false,
  closeToTray: false,
};

let mainWindow = null;
let serverProcess = null;
let tray = null;
let isQuiting = false;
let settings = { ...DEFAULT_SETTINGS };

function settingsDir() {
  return app.isPackaged
    ? resolveUserDataDir()
    : path.join(__dirname, "..", ".data-local");
}

function loadSettings() {
  const file = path.join(settingsDir(), "settings.json");
  try {
    if (!fs.existsSync(file)) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, JSON.stringify(DEFAULT_SETTINGS, null, 2));
      return { ...DEFAULT_SETTINGS };
    }
    return {
      ...DEFAULT_SETTINGS,
      ...JSON.parse(fs.readFileSync(file, "utf-8")),
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function trayEnabled() {
  return Boolean(
    settings.trayIcon || settings.minimizeToTray || settings.closeToTray,
  );
}

function showWindow() {
  if (!mainWindow) {
    createWindow();
    return;
  }
  if (mainWindow.isMinimized()) {
    mainWindow.restore();
  }
  mainWindow.show();
  mainWindow.focus();
}

async function createTray() {
  if (!trayEnabled() || tray) {
    return;
  }
  const icon = await app.getFileIcon(process.execPath);
  tray = new Tray(icon);
  tray.setToolTip(app.getName());
  tray.on("click", () => {
    showWindow();
  });
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Показать", click: () => showWindow() },
      { type: "separator" },
      {
        label: "Выход",
        click: () => {
          isQuiting = true;
          app.quit();
        },
      },
    ]),
  );
}

ipcMain.on("window:minimize", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.minimize();
});

ipcMain.on("window:toggle-maximize", (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) {
    return;
  }
  if (win.isMaximized()) {
    win.unmaximize();
  } else {
    win.maximize();
  }
});

ipcMain.on("window:close", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.close();
});

function findFreePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.unref();
    probe.on("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

function readEnvFile(filePath) {
  const env = {};
  if (!fs.existsSync(filePath)) {
    return env;
  }
  for (const line of fs.readFileSync(filePath, "utf-8").split(/\r?\n/)) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!match || line.trim().startsWith("#")) {
      continue;
    }
    env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      await fetch(url);
      return true;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  return false;
}

function resolveUserDataDir() {
  const portableDir = path.join(path.dirname(app.getPath("exe")), "data");
  try {
    fs.mkdirSync(portableDir, { recursive: true });
    fs.writeFileSync(path.join(portableDir, ".portable"), "");
    return portableDir;
  } catch {
    return app.getPath("userData");
  }
}

async function startBundledServer() {
  const resources = process.resourcesPath;
  const serverDir = path.join(resources, "server");
  const nodeBin = path.join(resources, "node", "node.exe");
  const port = await findFreePort();

  serverProcess = spawn(nodeBin, ["server.js"], {
    cwd: serverDir,
    windowsHide: true,
    env: {
      ...process.env,
      ...readEnvFile(path.join(serverDir, ".env.local")),
      NODE_ENV: "production",
      HOSTNAME: "127.0.0.1",
      PORT: String(port),
      PYTHON_BIN: path.join(resources, "python_embeded", "python.exe"),
      PYTHON_SCRIPTS_DIR: path.join(resources, "python_scripts"),
      PYTHONIOENCODING: "utf-8",
      USER_DATA_DIR: resolveUserDataDir(),
    },
  });

  const url = `http://127.0.0.1:${port}`;
  const ready = await waitForServer(url);
  if (!ready) {
    dialog.showErrorBox(
      "Сервер не запустился",
      `Next.js сервер не ответил на ${url} за 30 секунд.`,
    );
    app.quit();
    return null;
  }
  return url;
}

function stopServer() {
  if (serverProcess && !serverProcess.killed) {
    serverProcess.kill();
  }
  serverProcess = null;
}

function windowOptions() {
  const base = {
    width: 1280,
    height: 800,
    backgroundColor: "#0a0a0f",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  };
  if (WINDOW_MODE === "frameless") {
    return { ...base, frame: false };
  }
  if (WINDOW_MODE === "frameless-controls") {
    return {
      ...base,
      titleBarStyle: "hidden",
      titleBarOverlay: {
        color: "#0a0a0f",
        symbolColor: "#ffffff",
        height: TITLEBAR_HEIGHT,
      },
    };
  }
  return base;
}

function attachDragStrip(win) {
  if (WINDOW_MODE !== "frameless" && WINDOW_MODE !== "frameless-controls") {
    return;
  }
  win.webContents.on("did-finish-load", () => {
    win.webContents.insertCSS(
      `body::after { content: ""; position: fixed; top: 0; left: 0; right: 0; height: ${TITLEBAR_HEIGHT}px; -webkit-app-region: drag; z-index: 9999; }`,
    );
  });
}

async function createWindow() {
  mainWindow = new BrowserWindow(windowOptions());
  attachDragStrip(mainWindow);

  if (app.isPackaged) {
    const url = await startBundledServer();
    if (url) {
      await mainWindow.loadURL(url);
    }
  } else {
    mainWindow.webContents.on("did-fail-load", () => {
      setTimeout(() => {
        if (mainWindow) {
          mainWindow.loadURL(DEV_URL);
        }
      }, 1000);
    });
    await mainWindow.loadURL(DEV_URL).catch(() => {});
  }

  mainWindow.on("minimize", (event) => {
    if (settings.minimizeToTray && trayEnabled()) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  mainWindow.on("close", (event) => {
    if (settings.closeToTray && !isQuiting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  settings = loadSettings();
  if (WINDOW_MODE !== "default") {
    Menu.setApplicationMenu(null);
  }
  await createTray();
  createWindow();
});

app.on("window-all-closed", () => {
  stopServer();
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", () => {
  isQuiting = true;
  stopServer();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
