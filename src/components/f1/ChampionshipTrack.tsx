import { championshipTrack } from "@/lib/f1/standings";
import { type Lang, t as translate } from "@/lib/i18n-site/dict";

/**
 * Як рухалась позиція пілота в заліку після кожного етапу.
 * Інлайновий SVG: вісь Y перевернута, бо P1 має бути зверху.
 * Серверний компонент — на клієнт не їде ні код, ні дані сезону.
 */
export function ChampionshipTrack({
  driverId,
  color,
  lang,
}: {
  driverId: string;
  color: string;
  lang: Lang;
}) {
  const t = (key: Parameters<typeof translate>[1]) => translate(lang, key);
  const track = championshipTrack(driverId);
  if (track.length < 2) return null;

  const width = 100;
  const height = 46;
  const maxPosition = Math.max(...track.map((row) => row.position), 6);
  const stepX = width / (track.length - 1);

  const y = (position: number) =>
    2 + ((position - 1) / Math.max(maxPosition - 1, 1)) * (height - 4);

  const points = track.map((row, index) => ({
    x: index * stepX,
    y: y(row.position),
    ...row,
  }));

  const line = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`)
    .join(" ");

  const area = `${line} L${width},${height} L0,${height} Z`;
  const last = track[track.length - 1];
  const first = track[0];
  const delta = first.position - last.position;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
          {t("driver.track")}
        </h3>
        <p className="font-mono text-xs text-white/45">
          P{first.position} → P{last.position}
          {delta !== 0 ? (
            <span className={delta > 0 ? "text-emerald-400" : "text-red-400"}>
              {" "}
              ({delta > 0 ? "+" : ""}
              {delta})
            </span>
          ) : null}
        </p>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={t("driver.track")}
        className="mt-4 h-28 w-full overflow-visible"
      >
        <title>{t("driver.track")}</title>
        <defs>
          <linearGradient id={`track-${driverId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#track-${driverId})`} />
        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {points.map((point) => (
          <circle
            key={point.round}
            cx={point.x}
            cy={point.y}
            r="1.6"
            fill="var(--f1-carbon)"
            stroke={color}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="mt-2 flex justify-between font-mono text-[10px] text-white/25">
        <span>R{first.round}</span>
        <span>R{last.round}</span>
      </div>
    </div>
  );
}
