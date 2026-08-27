import { FALLBACK_NEWS, galleryImage } from "./data";
import type { NewsItem } from "./types";

const FEEDS = [
  { url: "https://www.skysports.com/rss/12433", source: "Sky Sports F1" },
  { url: "https://www.formula1.com/en/latest/all.xml", source: "Formula1.com" },
  { url: "https://www.motorsport.com/rss/f1/news/", source: "Motorsport.com" },
  { url: "https://www.autosport.com/rss/f1/news/", source: "Autosport" },
  { url: "https://www.racefans.net/feed/", source: "RaceFans" },
];

const REVALIDATE_SECONDS = 900;

const KEYWORD_TAGS: { tag: string; pattern: RegExp }[] = [
  { tag: "Ferrari", pattern: /ferrari|leclerc|hamilton|vasseur/i },
  { tag: "Mercedes", pattern: /mercedes|antonelli|russell|wolff/i },
  { tag: "McLaren", pattern: /mclaren|norris|piastri|stella/i },
  { tag: "Red Bull", pattern: /red\s?bull|verstappen|hadjar|mekies/i },
  { tag: "Racing Bulls", pattern: /racing\s?bulls|lawson|lindblad/i },
  { tag: "Alpine", pattern: /alpine|gasly|colapinto|briatore/i },
  { tag: "Williams", pattern: /williams|albon|sainz|vowles/i },
  { tag: "Aston Martin", pattern: /aston\s?martin|alonso|stroll|newey/i },
  { tag: "Haas", pattern: /\bhaas\b|ocon|bearman|komatsu/i },
  { tag: "Audi", pattern: /\baudi\b|hulkenberg|bortoleto/i },
  { tag: "Rules", pattern: /regulation|\bfia\b|penalty|steward|protest/i },
  { tag: "Tech", pattern: /tyre|tire|pirelli|engine|power unit|upgrade|\btest\b/i },
  { tag: "Transfers", pattern: /contract|signing|line-?up|deal|seat/i },
];

function deriveTags(text: string): string[] {
  return KEYWORD_TAGS.filter((entry) => entry.pattern.test(text))
    .map((entry) => entry.tag)
    .slice(0, 3);
}

function decodeEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&#8217;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8216;|&#8220;|&#8221;/g, '"')
    .trim();
}

function stripHtml(value: string): string {
  return decodeEntities(value)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/Keep reading/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pick(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return match ? decodeEntities(match[1]) : "";
}

function pickAll(block: string, tag: string): string[] {
  const out: string[] = [];
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "gi");
  let match = re.exec(block);
  while (match) {
    out.push(decodeEntities(match[1]));
    match = re.exec(block);
  }
  return out;
}

function pickAttr(block: string, tag: string, attr: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*${attr}="([^"]+)"`, "i"));
  return match ? decodeEntities(match[1]) : "";
}

function cleanUrl(raw: string): string {
  return raw.split("?")[0] || raw;
}

const TZ_FIX: Record<string, string> = {
  BST: "+0100",
  GMT: "+0000",
  UTC: "+0000",
  CET: "+0100",
  CEST: "+0200",
  EST: "-0500",
  EDT: "-0400",
};

function parseDate(raw: string): Date | null {
  if (!raw) return null;
  const normalized = raw.replace(
    /\b(BST|GMT|UTC|CET|CEST|EST|EDT)\b\s*$/,
    (abbr) => TZ_FIX[abbr] ?? "+0000",
  );
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}

function parseFeed(xml: string, source: string, fetchedAt: number): NewsItem[] {
  const blocks = xml.split("<item>").slice(1);
  const items: NewsItem[] = [];
  let undated = 0;

  for (const raw of blocks) {
    const block = raw.split("</item>")[0];
    const title = stripHtml(pick(block, "title"));
    const link = cleanUrl(pick(block, "link"));
    if (!title || !link) continue;

    const guid = pick(block, "guid") || link;
    const summary = stripHtml(pick(block, "description"));
    const parsed = parseDate(pick(block, "pubDate"));
    const image =
      pickAttr(block, "enclosure", "url") ||
      pickAttr(block, "media:content", "url") ||
      pickAttr(block, "media:thumbnail", "url") ||
      galleryImage(guid);

    const feedTags = pickAll(block, "category")
      .map((tag) => tag.trim())
      .filter((tag) => tag && !/^(formula\s*1|news story|liveblog)$/i.test(tag))
      .slice(0, 2);
    const tags = [
      ...new Set([...deriveTags(`${title} ${summary}`), ...feedTags]),
    ].slice(0, 3);

    if (!parsed) undated += 1;

    items.push({
      id: `${source}-${guid}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 120),
      title,
      summary: summary.length > 420 ? `${summary.slice(0, 417)}...` : summary,
      url: link,
      image,
      publishedAt: (
        parsed ?? new Date(fetchedAt - undated * 45 * 60_000)
      ).toISOString(),
      approxDate: !parsed,
      tags: tags.length ? tags : ["Formula 1"],
      source,
    });
  }

  return items;
}

export async function getNews(limit = 24): Promise<NewsItem[]> {
  const fetchedAt = Date.now();

  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const res = await fetch(feed.url, {
        headers: { "user-agent": "Mozilla/5.0 (compatible; ApexF1Bot/1.0)" },
        next: { revalidate: REVALIDATE_SECONDS },
      });
      if (!res.ok) throw new Error(`feed ${feed.url}: ${res.status}`);
      return parseFeed(await res.text(), feed.source, fetchedAt);
    }),
  );

  const merged: NewsItem[] = [];
  const seen = new Set<string>();

  for (const result of results) {
    if (result.status !== "fulfilled") continue;
    for (const item of result.value) {
      const key = item.title.toLowerCase().replace(/\W+/g, " ").slice(0, 60);
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
  }

  if (!merged.length) return FALLBACK_NEWS;

  return merged
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function newsTopics(items: NewsItem[]): string[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const tag of item.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .filter(([, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
    .slice(0, 8);
}
