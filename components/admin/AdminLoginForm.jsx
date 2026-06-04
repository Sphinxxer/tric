"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AdminSetupState from "@/components/admin/AdminSetupState";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";

export default function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!hasSupabaseConfig()) {
    return (
      <AdminSetupState message="Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable admin login." />
    );
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      setError("Supabase is not configured yet.");
      setLoading(false);
      return;
    }

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
  }

  return (
    <section className="bg-[#F5F7FA] py-12">
      <div className="container-shell grid min-h-[62vh] place-items-center">
        <form
          onSubmit={submit}
          className="w-full max-w-md rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center overflow-hidden rounded-full border border-[#DDB648]/70 bg-[#061A2E]">
              <Image
                src="/images/tric-academy-logo.png"
                alt="TRIC Sports Academy logo"
                width={48}
                height={48}
                className="size-12 object-cover"
              />
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
                Admin access
              </p>
              <h1 className="text-2xl font-black text-[#061A2E]">
                TRIC Admin Login
              </h1>
            </div>
          </div>

          <p className="mt-5 text-sm leading-6 text-[#5F6B7A]">
            Staff access for managing applications and print records.
          </p>

          <label className="mt-6 grid gap-2">
            <span className="text-sm font-black text-[#061A2E]">Email</span>
            <input
              name="email"
              type="email"
              required
              className="focus-ring min-h-12 rounded-md border border-slate-300 px-3 text-sm"
            />
          </label>

          <label className="mt-4 grid gap-2">
            <span className="text-sm font-black text-[#061A2E]">Password</span>
            <input
              name="password"
              type="password"
              required
              className="focus-ring min-h-12 rounded-md border border-slate-300 px-3 text-sm"
            />
          </label>

          {error ? (
            <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-bold text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="focus-ring mt-6 min-h-12 w-full rounded-md bg-[#061A2E] px-4 text-sm font-black text-white disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </section>
  );
}
