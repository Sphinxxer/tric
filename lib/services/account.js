import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";

export const LOGIN_SETUP_MESSAGE =
  "Login is not configured yet. Please connect Supabase environment variables.";

export function getAccountClient() {
  if (!hasSupabaseConfig()) return { supabase: null, error: LOGIN_SETUP_MESSAGE };
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { supabase: null, error: LOGIN_SETUP_MESSAGE };
  return { supabase, error: null };
}

export async function getCurrentUserProfile() {
  const { supabase, error } = getAccountClient();
  if (error || !supabase) return { setupError: error, user: null, profile: null };

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) return { setupError: sessionError.message, user: null, profile: null };
  if (!session?.user) return { setupError: null, user: null, profile: null };

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, phone, role")
    .eq("id", session.user.id)
    .maybeSingle();

  if (profileError) {
    return { setupError: profileError.message, user: session.user, profile: null };
  }

  return { setupError: null, user: session.user, profile };
}

export async function ensureCurrentUserProfile() {
  const { supabase, error } = getAccountClient();
  if (error || !supabase) return { ok: false, message: error || LOGIN_SETUP_MESSAGE };

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) return { ok: false, message: sessionError.message };
  if (!session?.user) return { ok: false, message: "Login required." };

  const user = session.user;
  const metadata = user.user_metadata || {};
  const fullName =
    metadata.full_name || metadata.name || user.email?.split("@")[0] || "TRIC Parent";
  const avatarUrl = metadata.avatar_url || metadata.picture || null;

  const { error: profileError } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      full_name: fullName,
      email: user.email,
      avatar_url: avatarUrl,
    },
    { onConflict: "id" },
  );

  if (profileError && process.env.NODE_ENV !== "production") {
    console.warn(
      "Profile upsert skipped. The database trigger should create the parent profile.",
      profileError.message,
    );
  }

  return { ok: true };
}

export async function signInParent({ email, password }) {
  const { supabase, error } = getAccountClient();
  if (error || !supabase) return { ok: false, message: error || LOGIN_SETUP_MESSAGE };

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) return { ok: false, message: signInError.message };
  return { ok: true };
}

export async function signUpParent({ fullName, phone, email, password }) {
  const { supabase, error } = getAccountClient();
  if (error || !supabase) return { ok: false, message: error || LOGIN_SETUP_MESSAGE };

  const { data, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone,
        role: "parent",
      },
    },
  });

  if (signUpError) return { ok: false, message: signUpError.message };

  const userId = data.user?.id;
  if (userId) {
    const { error: profileError } = await supabase.from("profiles").upsert({
      id: userId,
      full_name: fullName,
      phone,
      role: "parent",
    });

    if (profileError && process.env.NODE_ENV !== "production") {
      console.warn(
        "Profile upsert skipped. The database trigger should create the parent profile.",
        profileError.message,
      );
    }
  }

  return { ok: true };
}

export async function fetchMyApplications() {
  const { supabase, error } = getAccountClient();
  if (error || !supabase) return { error };

  const [
    summer,
    membership,
    hourly,
  ] = await Promise.all([
    supabase.from("summer_applications").select("*").order("created_at", { ascending: false }),
    supabase.from("membership_applications").select("*").order("created_at", { ascending: false }),
    supabase.from("hourly_enquiries").select("*").order("created_at", { ascending: false }),
  ]);

  const firstError = [summer, membership, hourly].find((result) => result.error);
  if (firstError?.error) return { error: firstError.error.message };

  return {
    data: {
      summer: summer.data || [],
      membership: membership.data || [],
      hourly: hourly.data || [],
    },
  };
}

export async function fetchMyApplication(type, id) {
  const { supabase, error } = getAccountClient();
  if (error || !supabase) return { error };

  const table =
    type === "summer"
      ? "summer_applications"
      : type === "membership"
        ? "membership_applications"
        : "hourly_enquiries";

  const { data, error: queryError } = await supabase
    .from(table)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (queryError) return { error: queryError.message };
  return { data };
}
