"use client";

import type { Session, User } from "@supabase/supabase-js";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { UserRole } from "@/lib/f1/types";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

export type Profile = {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  favorite_team: string | null;
  bio: string | null;
  role: UserRole;
};

type AuthState = {
  ready: boolean;
  configured: boolean;
  user: User | null;
  profile: Profile | null;
  role: UserRole;
  isAdmin: boolean;
  canWrite: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthState>({
  ready: false,
  configured: false,
  user: null,
  profile: null,
  role: "guest",
  isAdmin: false,
  canWrite: false,
  signOut: async () => undefined,
  refreshProfile: async () => undefined,
});

type SupabaseClient = NonNullable<ReturnType<typeof getBrowserSupabase>>;

const PROFILE_COLUMNS =
  "id, username, display_name, avatar_url, favorite_team, bio, role";

function usernameFrom(user: User): string {
  const raw =
    (user.user_metadata?.username as string | undefined) ??
    user.email?.split("@")[0] ??
    "racer";
  const cleaned = raw.toLowerCase().replace(/[^a-z0-9_]/g, "");
  return cleaned.length > 0 ? cleaned : "racer";
}

async function ensureProfile(
  supabase: SupabaseClient,
  user: User,
): Promise<Profile | null> {
  const base = usernameFrom(user);
  const displayName =
    (user.user_metadata?.display_name as string | undefined) ?? base;
  const favoriteTeam =
    (user.user_metadata?.favorite_team as string | undefined) ?? null;

  for (const username of [base, `${base}${user.id.replace(/-/g, "").slice(0, 6)}`]) {
    const { data, error } = await supabase
      .from(TABLES.profiles)
      .insert({
        id: user.id,
        username,
        display_name: displayName,
        favorite_team: favoriteTeam,
      })
      .select(PROFILE_COLUMNS)
      .maybeSingle();
    if (data) return data as Profile;
    if (error?.code !== "23505") return null;
  }
  const { data } = await supabase
    .from(TABLES.profiles)
    .select(PROFILE_COLUMNS)
    .eq("id", user.id)
    .maybeSingle();
  return (data as Profile | null) ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase = useMemo(() => getBrowserSupabase(), []);
  const [ready, setReady] = useState(!supabase);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  const loadProfile = useCallback(
    async (nextUser: User | null) => {
      if (!supabase || !nextUser) {
        setProfile(null);
        return;
      }
      const { data } = await supabase
        .from(TABLES.profiles)
        .select("id, username, display_name, avatar_url, favorite_team, bio, role")
        .eq("id", nextUser.id)
        .maybeSingle();
      if (data) {
        setProfile(data as Profile);
        return;
      }
      const healed = await ensureProfile(supabase, nextUser);
      setProfile(healed);
    },
    [supabase],
  );

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    const apply = async (session: Session | null) => {
      if (!active) return;
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      await loadProfile(nextUser);
      if (active) setReady(true);
    };

    supabase.auth.getSession().then(({ data }) => apply(data.session));

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        void apply(session);
      },
    );

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase, loadProfile]);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, [supabase]);

  const refreshProfile = useCallback(async () => {
    await loadProfile(user);
  }, [loadProfile, user]);

  const value = useMemo<AuthState>(() => {
    const role: UserRole = user ? (profile?.role ?? "user") : "guest";
    return {
      ready,
      configured: Boolean(supabase),
      user,
      profile,
      role,
      isAdmin: role === "admin",
      canWrite: role === "user" || role === "admin",
      signOut,
      refreshProfile,
    };
  }, [ready, supabase, user, profile, signOut, refreshProfile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  return useContext(AuthContext);
}

export function displayNameOf(
  profile: Profile | null,
  user: User | null,
): string {
  if (profile?.display_name) return profile.display_name;
  if (profile?.username) return profile.username;
  if (user?.email) return user.email.split("@")[0];
  return "Guest";
}
