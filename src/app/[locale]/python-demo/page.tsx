"use client";

import { useState } from "react";

type ApiResponse = {
  ok: boolean;
  code: number | null;
  stdout: string;
  stderr: string;
  data: Record<string, unknown> | null;
};

export default function PythonDemoPage() {
  const [name, setName] = useState("мир");
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/python", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ script: "demo.py", args: [name] }),
      });
      setResponse((await res.json()) as ApiResponse);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-6 py-16 text-white">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold">Локальный Python</h1>
          <p className="mt-2 text-white/60">
            Кнопка ниже вызывает python_scripts/demo.py через /api/python и
            встроенный python_embeded.
          </p>
        </div>

        <div className="flex gap-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Имя для приветствия"
            className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 outline-none focus:border-violet-400"
          />
          <button
            type="button"
            onClick={run}
            disabled={loading}
            className="rounded-lg bg-violet-600 px-5 py-2.5 font-medium transition hover:bg-violet-500 disabled:opacity-50"
          >
            {loading ? "Выполняю..." : "Запустить Python"}
          </button>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {response && (
          <div className="flex flex-col gap-4">
            <div
              className={`rounded-lg border p-4 ${
                response.ok
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-red-500/40 bg-red-500/10"
              }`}
            >
              {response.ok
                ? `Скрипт завершился успешно (код ${response.code})`
                : `Ошибка (код ${response.code})`}
            </div>
            {response.data && (
              <pre className="overflow-x-auto rounded-lg border border-white/15 bg-white/5 p-4 text-sm text-emerald-200">
                {JSON.stringify(response.data, null, 2)}
              </pre>
            )}
            {!response.data && response.stdout && (
              <pre className="overflow-x-auto rounded-lg border border-white/15 bg-white/5 p-4 text-sm">
                {response.stdout}
              </pre>
            )}
            {response.stderr && (
              <pre className="overflow-x-auto rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
                {response.stderr}
              </pre>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
