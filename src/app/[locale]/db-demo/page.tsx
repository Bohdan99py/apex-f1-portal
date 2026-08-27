"use client";

import { useEffect, useState } from "react";

type NoteResponse = {
  ok: boolean;
  value?: string;
  updated_at?: string | null;
  storage?: string;
  error?: string;
};

export default function DbDemoPage() {
  const [value, setValue] = useState("");
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [storage, setStorage] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/notes")
      .then((res) => res.json() as Promise<NoteResponse>)
      .then((data) => {
        if (data.ok) {
          setValue(data.value ?? "");
          setSavedAt(data.updated_at ?? null);
          setStorage(data.storage ?? "");
        } else {
          setError(data.error ?? "Не удалось прочитать базу");
        }
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  async function save() {
    setBusy(true);
    setStatus("idle");
    setError(null);
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value }),
      });
      const data = (await res.json()) as NoteResponse;
      if (data.ok) {
        setSavedAt(data.updated_at ?? null);
        setStorage(data.storage ?? "");
        setStatus("saved");
      } else {
        setStatus("error");
        setError(data.error ?? "Не удалось сохранить");
      }
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-6 py-14 text-white">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">SQLite-демо</h1>
          <p className="mt-2 text-white/60">
            Поле ниже читается и записывается в локальную базу через
            better-sqlite3. Значение переживает перезапуск сервера и
            приложения.
          </p>
        </header>

        <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={3}
            placeholder="Напиши что-нибудь и сохрани..."
            className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-violet-400"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={save}
              className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium transition hover:bg-violet-500 disabled:opacity-50"
            >
              {busy ? "Сохраняю..." : "Сохранить в базу"}
            </button>
            {status === "saved" && (
              <span className="text-sm text-emerald-300">
                Сохранено ({savedAt})
              </span>
            )}
            {status === "error" && error && (
              <span className="text-sm text-red-300">{error}</span>
            )}
          </div>
          {storage && (
            <p className="break-all text-xs text-white/35">
              Файл базы: {storage}
              {savedAt && status !== "saved" && ` · обновлено: ${savedAt}`}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
