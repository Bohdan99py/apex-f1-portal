import { NextResponse } from "next/server";
import { readLabConfig, resetLabConfig, writeLabConfig } from "@/lib/lab/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(error: unknown, status = 500) {
  return NextResponse.json(
    { ok: false, error: error instanceof Error ? error.message : String(error) },
    { status },
  );
}

export async function GET() {
  try {
    return NextResponse.json({ ok: true, config: readLabConfig() });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("Некоректний JSON у тілі запиту", 400);
  }
  try {
    const config = writeLabConfig((body as { config?: unknown })?.config ?? body);
    return NextResponse.json({ ok: true, config });
  } catch (e) {
    return fail(e);
  }
}

export async function DELETE() {
  try {
    return NextResponse.json({ ok: true, config: resetLabConfig() });
  } catch (e) {
    return fail(e);
  }
}
