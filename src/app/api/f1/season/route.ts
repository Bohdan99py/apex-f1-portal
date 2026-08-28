import { NextResponse } from "next/server";
import { fetchLiveSeason, refreshSeconds } from "@/lib/f1/live";

export const runtime = "nodejs";

/**
 * Свіжі результати сезону з відкритого API.
 *
 * Розклад гонок відомий наперед, тому маршрут не опитує джерело постійно:
 * revalidate рахується з календаря — кеш живе рівно до «гонка + 3 години»,
 * далі добу оновлюється щогодини (бувають штрафи після техконтролю),
 * а поза вікендами — раз на добу.
 *
 * Сайт малюється зі знімка в репозиторії й без цього маршруту, тому
 * помилка тут нічого не ламає: клієнт просто лишиться на знімку.
 */
export const revalidate = 300;

export async function GET() {
  try {
    const season = await fetchLiveSeason();
    return NextResponse.json(
      { ok: true, ...season },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${refreshSeconds()}, stale-while-revalidate=86400`,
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
