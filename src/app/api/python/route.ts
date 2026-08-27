import { NextResponse } from "next/server";
import { type PythonRunResult, runPythonScript } from "@/lib/python";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function buildResponse(result: PythonRunResult) {
  let data: unknown = null;
  if (result.stdout.trim()) {
    try {
      data = JSON.parse(result.stdout);
    } catch {
      data = null;
    }
  }
  return NextResponse.json(
    { ...result, data },
    { status: result.ok ? 200 : 500 },
  );
}

export async function GET() {
  const result = await runPythonScript("demo.py");
  return buildResponse(result);
}

export async function POST(request: Request) {
  let body: { script?: unknown; args?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Некорректный JSON в теле запроса" },
      { status: 400 },
    );
  }
  if (typeof body.script !== "string" || !body.script.trim()) {
    return NextResponse.json(
      { ok: false, error: "Поле script обязательно" },
      { status: 400 },
    );
  }
  const args = Array.isArray(body.args) ? body.args.map(String) : [];
  const result = await runPythonScript(body.script, args);
  return buildResponse(result);
}
