import { NextResponse } from "next/server";
import { appDbPath, kvGet, kvSet } from "@/lib/app-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOTE_KEY = "demo-note";

export async function GET() {
  try {
    const row = kvGet(NOTE_KEY);
    return NextResponse.json({
      ok: true,
      value: row?.value ?? "",
      updated_at: row?.updated_at ?? null,
      storage: appDbPath(),
    });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : String(e) },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: { value?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Некорректный JSON в теле запроса" },
      { status: 400 },
    );
  }
  if (typeof body.value !== "string") {
    return NextResponse.json(
      { ok: false, error: "Поле value (строка) обязательно" },
      { status: 400 },
    );
  }
  try {
    const row = kvSet(NOTE_KEY, body.value.slice(0, 10_000));
    return NextResponse.json({
      ok: true,
      value: row.value,
      updated_at: row.updated_at,
      storage: appDbPath(),
    });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : String(e) },
      { status: 500 },
    );
  }
}
