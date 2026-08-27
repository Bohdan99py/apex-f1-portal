import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

export type PythonRunResult = {
  ok: boolean;
  code: number | null;
  stdout: string;
  stderr: string;
};

function findUpwards(startDir: string, relative: string): string | null {
  let dir = startDir;
  for (let i = 0; i < 8; i++) {
    const candidate = path.join(dir, relative);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
    const parent = path.dirname(dir);
    if (parent === dir) {
      return null;
    }
    dir = parent;
  }
  return null;
}

export function resolvePythonBin(): string {
  const fromEnv = process.env.PYTHON_BIN;
  if (fromEnv && fs.existsSync(fromEnv)) {
    return fromEnv;
  }
  const local = findUpwards(
    process.cwd(),
    path.join("python_embeded", "python.exe"),
  );
  return local ?? "python";
}

export function resolveScriptsDir(): string | null {
  const fromEnv = process.env.PYTHON_SCRIPTS_DIR;
  if (fromEnv && fs.existsSync(fromEnv)) {
    return fromEnv;
  }
  return findUpwards(process.cwd(), "python_scripts");
}

export function runPythonScript(
  scriptName: string,
  args: string[] = [],
  timeoutMs = 60_000,
): Promise<PythonRunResult> {
  const scriptsDir = resolveScriptsDir();
  if (!scriptsDir) {
    return Promise.resolve({
      ok: false,
      code: null,
      stdout: "",
      stderr: "Папка python_scripts не найдена",
    });
  }
  const scriptPath = path.join(scriptsDir, path.basename(scriptName));
  if (!fs.existsSync(scriptPath)) {
    return Promise.resolve({
      ok: false,
      code: null,
      stdout: "",
      stderr: `Скрипт не найден: ${scriptPath}`,
    });
  }
  return new Promise((resolve) => {
    const child = spawn(resolvePythonBin(), ["-s", "-u", scriptPath, ...args], {
      cwd: scriptsDir,
      windowsHide: true,
      env: {
        ...process.env,
        PYTHONIOENCODING: "utf-8",
        PYTHONUTF8: "1",
      },
    });
    let stdout = "";
    let stderr = "";
    let finished = false;
    const timer = setTimeout(() => {
      if (!finished) {
        stderr += `\nТаймаут ${timeoutMs} мс — процесс остановлен`;
        child.kill();
      }
    }, timeoutMs);
    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString("utf-8");
    });
    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString("utf-8");
    });
    child.on("error", (error) => {
      finished = true;
      clearTimeout(timer);
      resolve({
        ok: false,
        code: null,
        stdout,
        stderr: `${stderr}\n${error.message}`.trim(),
      });
    });
    child.on("close", (code) => {
      finished = true;
      clearTimeout(timer);
      resolve({ ok: code === 0, code, stdout, stderr });
    });
  });
}
