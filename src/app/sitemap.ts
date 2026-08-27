import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3052";

const ROUTES: {
  path: string;
  priority: number;
  changeFrequency: "hourly" | "daily" | "weekly";
}[] = [
  { path: "/", priority: 1.0, changeFrequency: "hourly" },
  { path: "/news", priority: 0.9, changeFrequency: "hourly" },
  { path: "/standings", priority: 0.8, changeFrequency: "weekly" },
  { path: "/calendar", priority: 0.8, changeFrequency: "weekly" },
  { path: "/teams", priority: 0.7, changeFrequency: "weekly" },
  { path: "/community", priority: 0.6, changeFrequency: "daily" },
  { path: "/login", priority: 0.3, changeFrequency: "weekly" },
  { path: "/register", priority: 0.4, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseDomain = SITE_URL.replace(/\/$/, "");

  return LANGS.flatMap((lang) =>
    ROUTES.map((route) => {
      const path = localePath(lang, route.path);
      return {
        url: `${baseDomain}${path === "/" ? "" : path}`,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      };
    }),
  );
}
