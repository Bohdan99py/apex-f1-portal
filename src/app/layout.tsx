import type { Metadata, Viewport } from "next";
import { Geist as FontSans } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { DesktopBackButton } from "@/components/desktop/DesktopBackButton";
import { AuthProvider } from "@/contexts/auth-context";
import { NotificationsProvider } from "@/contexts/notifications-context";
import { cn } from "@/lib/utils";

const fontSans = FontSans({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-sans",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3052";
const TITLE = "Апекс — Формула 1";
const DESCRIPTION =
  "Живі новини Формули 1, положення в чемпіонаті 2026, календар Гран-прі, команди та спільнота вболівальників.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "формула 1",
    "новини f1",
    "гран-прі",
    "чемпіонат 2026",
    "боліди",
    "автоспорт",
    "formula 1 news",
  ],
  authors: [{ name: "Apex" }],
  openGraph: {
    siteName: "Апекс",
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "uk_UA",
    alternateLocale: ["en_GB"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-[var(--f1-carbon)] font-sans antialiased text-white",
          fontSans.variable,
        )}
      >
        <AuthProvider>
          <NotificationsProvider>
            <DesktopBackButton />
            {children}
          </NotificationsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
