"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { ensureCurrentUserProfile } from "@/lib/services/account";

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [message, setMessage] = useState("Completing login...");

  useEffect(() => {
    async function completeLogin() {
      const supabase = getSupabaseBrowserClient();
      const redirect = searchParams.get("redirect") || "/dashboard";

      if (!supabase) {
        setMessage("Login is not configured yet. Please connect Supabase environment variables.");
        return;
      }

      const code = searchParams.get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          setMessage(error.message);
          return;
        }
      }

      await ensureCurrentUserProfile();
      router.replace(redirect);
    }

    completeLogin();
  }, [router, searchParams]);

  return (
    <section className="bg-[#F5F7FA] py-12">
      <div className="container-shell rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-black text-[#061A2E]">Signing you in</h1>
        <p className="mt-3 text-[#5F6B7A]">{message}</p>
      </div>
    </section>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={null}>
      <AuthCallbackContent />
    </Suspense>
  );
}
