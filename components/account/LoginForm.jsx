"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import GoogleLoginButton from "@/components/GoogleLoginButton";
import { getCurrentUserProfile, LOGIN_SETUP_MESSAGE } from "@/lib/services/account";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";
  const [setupError, setSetupError] = useState("");

  useEffect(() => {
    let mounted = true;
    getCurrentUserProfile().then((result) => {
      if (!mounted) return;
      if (result.setupError) {
        setSetupError(result.setupError);
        return;
      }
      if (result.user) router.replace(redirect);
    });
    return () => {
      mounted = false;
    };
  }, [redirect, router]);

  if (setupError) {
    return (
      <section className="bg-[#F5F7FA] py-12">
        <div className="container-shell rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-black text-[#061A2E]">Login setup required</h1>
          <p className="mt-3 text-[#5F6B7A]">
            {setupError || LOGIN_SETUP_MESSAGE}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F5F7FA] py-12">
      <div className="container-shell grid min-h-[62vh] place-items-center">
        <div className="w-full max-w-lg rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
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
                TRIC account
              </p>
              <h1 className="text-2xl font-black text-[#061A2E]">
                Login to TRIC
              </h1>
            </div>
          </div>

          <p className="mt-5 text-sm leading-6 text-[#5F6B7A]">
            Access your applications, submit new forms, and track your
            application status.
          </p>

          <div className="mt-6">
            <GoogleLoginButton redirectTo={redirect} />
          </div>

          <p className="mt-4 text-xs font-semibold leading-5 text-[#5F6B7A]">
            Use the Google account you want linked to your TRIC applications.
          </p>
        </div>
      </div>
    </section>
  );
}
