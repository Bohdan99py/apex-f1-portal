import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const LOCALES = ["uk", "en"] as const;
const DEFAULT_LOCALE = "uk";
const PROTECTED = ["/profile", "/admin", "/dashboard"];

function pathHasExplicitLocale(pathname: string): string | null {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return null;
}

function stripLocalePrefix(pathname: string, locale: string | null): string {
  if (!locale) return pathname;
  if (pathname === `/${locale}`) return "/";
  return pathname.slice(locale.length + 1);
}

function getSupabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  if (!url || !key) return null;
  if (/[А-Яа-яЁёІіЇїЄєҐґ]/.test(url + key)) return null;
  return { url, key };
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request: { headers: request.headers } });

  const explicitLocale = pathHasExplicitLocale(pathname);
  const activeLocale = explicitLocale ?? DEFAULT_LOCALE;
  const basePath = stripLocalePrefix(pathname, explicitLocale);

  const supabaseEnv = getSupabaseEnv();
  if (supabaseEnv) {
    try {
      const supabase = createServerClient(supabaseEnv.url, supabaseEnv.key, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => {
              request.cookies.set(name, value);
            });
            response = NextResponse.next({
              request: { headers: request.headers },
            });
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options);
            });
          },
        },
      });

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (PROTECTED.some((prefix) => basePath.startsWith(prefix)) && !user) {
        const url = request.nextUrl.clone();
        url.pathname =
          activeLocale === DEFAULT_LOCALE ? "/login" : `/${activeLocale}/login`;
        return NextResponse.redirect(url);
      }
    } catch {
      response = NextResponse.next({ request: { headers: request.headers } });
    }
  }

  response.cookies.set("NEXT_LOCALE", activeLocale, {
    path: "/",
    maxAge: 31_536_000,
    sameSite: "lax",
  });

  if (!explicitLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url, { headers: response.headers });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|videos|images|f1|.*\\.(?:svg|png|jpg|jpeg|gif|webp|webm|mp4|ico|woff|woff2)).*)",
  ],
};
