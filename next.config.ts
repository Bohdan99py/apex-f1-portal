import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * КРИТИЧНО ДЛЯ SEO: Настройка обработки метаданных для ботов
   *
   * Next.js 15+ использует streaming metadata по умолчанию.
   * Для ботов/краулеров нужно отключить стриминг, чтобы метаданные
   * попадали в <head> до отправки HTML.
   *
   * Документация: https://nextjs.org/docs/app/api-reference/next-config-js/htmlLimitedBots
   */
  // Включаем статический рендеринг метаданных для всех ботов
  // Это гарантирует, что Lighthouse и другие краулеры увидят метаданные
  htmlLimitedBots: /Chrome-Lighthouse|Lighthouse|Googlebot|Bingbot|Slackbot|Twitterbot|facebookexternalhit|LinkedInBot|WhatsApp|Mediapartners-Google|DuckDuckBot|baiduspider|yandex|Applebot|redditbot|Discordbot/,
  // Оптимизация изображений
  //images: {
  //  formats: ["image/avif", "image/webp"],
  //  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  //  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  //  minimumCacheTTL: 60 * 60 * 24 * 365, // 1 год
  //},


  images: {
    // Разрешаем загрузку изображений с любых HTTPS доменов
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      // На случай, если попадется старый HTTP
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },

  // Строгий режим для отладки
  reactStrictMode: true,
  // Прячем плавающий индикатор dev-режима (кружок снизу слева) — он перекрывал
  // блок «Контракты» на телефоне. На прод не влияет.
  devIndicators: false,
  // Разрешаем заходить на dev-сервер с телефона/других ПК в локальной сети
  // (иначе Next блокирует cross-origin запросы к dev-ресурсам, напр. HMR).
  // Маски покрывают типовые домашние сети. Требует перезапуска dev-сервера.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*"],
  // Compression для production
  compress: true,
  // Генерация статических страниц
  output: 'standalone',
  reactCompiler: true,

  // SQLite i18n on Vercel — see brain_index/i18n.md + skill epic-sqlite-i18n-vercel.
  // better-sqlite3 is a native addon; ship it as-is, never bundle into the lambda.
  serverExternalPackages: ["better-sqlite3"],
  // Without this, Next will NOT copy .db files into the serverless function bundle
  // and getProducts/getTranslations crashes with ENOENT on Vercel.
  outputFileTracingIncludes: {
    "/**/*": ["./src/data/**/*.db"],
  },

  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "motion",
      "@radix-ui/react-dropdown-menu",
      "clsx",
      "tailwind-merge"
    ],
  },

//  async redirects() {
//    return [
//      {
//        source: '/',
//        destination: '/kitchen-sf',
//        // permanent: true, // 308 статус. (полезно для SEO) Значение: Редирект постоянный и не изменится в будущем
//        permanent: false, // 307 статус. Значение: Редирект временный, может измениться
//      },
//    ];
//  },

};

// export default nextConfig; // old
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});
export default withBundleAnalyzer(nextConfig);