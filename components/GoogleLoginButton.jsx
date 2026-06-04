"use client";

import { useState } from "react";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";

export default function GoogleLoginButton({
  redirectTo = "/dashboard",
  children = "Continue with Google",
}) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn() {
    setError("");

    if (!hasSupabaseConfig()) {
      setError("Login is not configured yet. Please connect Supabase environment variables.");
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Login is not configured yet. Please connect Supabase environment variables.");
      return;
    }

    setLoading(true);
    const origin = window.location.origin;
    const callbackUrl = `${origin}/auth/callback?redirect=${encodeURIComponent(
      redirectTo,
    )}`;

    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: callbackUrl,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={signIn}
        disabled={loading}
        className="focus-ring inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#061A2E] px-5 text-sm font-black text-white transition hover:bg-[#0B2B47] disabled:opacity-70"
      >
        {loading ? "Opening Google..." : children}
      </button>
      {error ? (
        <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-bold text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
