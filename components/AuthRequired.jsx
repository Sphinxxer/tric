"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurrentUserProfile, LOGIN_SETUP_MESSAGE } from "@/lib/services/account";

export default function AuthRequired({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [state, setState] = useState({ loading: true, setupError: "", user: null });

  useEffect(() => {
    let mounted = true;
    getCurrentUserProfile().then((result) => {
      if (!mounted) return;

      if (!result.setupError && !result.user) {
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      }

      setState({
        loading: false,
        setupError: result.setupError || "",
        user: result.user,
      });
    });

    return () => {
      mounted = false;
    };
  }, [pathname, router]);

  if (state.loading) {
    return (
      <section className="bg-[#F5F7FA] py-12">
        <div className="container-shell text-sm font-bold text-[#5F6B7A]">
          Checking login...
        </div>
      </section>
    );
  }

  if (state.setupError) {
    return (
      <section className="bg-[#F5F7FA] py-12">
        <div className="container-shell rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-black text-[#061A2E]">Login setup required</h1>
          <p className="mt-3 text-[#5F6B7A]">
            {state.setupError || LOGIN_SETUP_MESSAGE}
          </p>
        </div>
      </section>
    );
  }

  if (!state.user) {
    return (
      <section className="bg-[#F5F7FA] py-12">
        <div className="container-shell text-sm font-bold text-[#5F6B7A]">
          Redirecting to login...
        </div>
      </section>
    );
  }

  return children;
}
