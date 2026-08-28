import { NextResponse } from "next/server";
import { fetchLiveTiming, TIMING_REVALIDATE } from "@/lib/f1/openf1";

export const runtime = "nodejs";
// Next вимагає літерал у конфігурації сегмента — імпортована константа тут не працює.
// Значення має збігатися з TIMING_REVALIDATE у src/lib/f1/openf1.ts.
export const revalidate = 20;

/**
 * Живий таймінг сесії з OpenF1.
 *
 * Кеш на 20 секунд — це і захист від ліміту запитів джерела, і достатня
 * частота для таблиці позицій: між колами все одно нічого не змінюється.
 */
export async function GET() {
  try {
    const timing = await fetchLiveTiming();
    return NextResponse.json(
      { ok: true, ...timing },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${TIMING_REVALIDATE}, stale-while-revalidate=120`,
        },
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 502 },
    );
  }
}
