export function getSupabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  if (!url || !key) return null;
  if (/[А-Яа-яЁё]/.test(url + key)) return null;
  if (!/^https:\/\/.+\.supabase\.(co|in)$/.test(url.replace(/\/+$/, ""))) return null;
  return { url: url.replace(/\/+$/, ""), key };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}
