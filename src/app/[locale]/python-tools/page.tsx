"use client";

import { useState } from "react";

type RunResult = {
  ok: boolean;
  code: number | null;
  stdout: string;
  stderr: string;
  data: Record<string, unknown> | null;
};

export default function PythonToolsPage() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/python", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ script: "sysinfo.py", args: [] }),
      });
      setResult((await res.json()) as RunResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-6 py-14 text-white">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Python-инструменты</h1>
          <p className="mt-2 text-white/60">
            Пример инструмента: скрипт из python_scripts/ выполняется встроенным
            python_embeded через POST /api/python. Новый инструмент = новый
            скрипт + такая же карточка.
          </p>
        </header>

        <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold">Система</h2>
              <code className="shrink-0 text-xs text-violet-300/80">
                sysinfo.py
              </code>
            </div>
            <p className="mt-1 text-sm text-white/50">
              ОС, процессор, Python и место на дисках.
            </p>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={run}
            className="self-start rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium transition hover:bg-violet-500 disabled:opacity-50"
          >
            {busy ? "Выполняю..." : "Показать систему"}
          </button>

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </div>
          )}
          {result?.data && (
            <pre className="max-h-96 overflow-auto rounded-lg border border-white/10 bg-black/40 p-3 text-xs leading-relaxed text-emerald-200">
              {JSON.stringify(result.data, null, 2)}
            </pre>
          )}
          {result && !result.data && (
            <pre className="max-h-60 overflow-auto rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              {result.stderr || result.stdout || "Пустой ответ"}
            </pre>
          )}
        </section>
      </div>
    </main>
  );
}
