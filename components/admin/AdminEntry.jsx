"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminSetupState from "@/components/admin/AdminSetupState";
import { getAdminSessionProfile } from "@/lib/services/adminApplications";

export default function AdminEntry() {
  const router = useRouter();
  const [setupError, setSetupError] = useState("");

  useEffect(() => {
    let mounted = true;

    getAdminSessionProfile().then((result) => {
      if (!mounted) return;

      if (result.setupError) {
        setSetupError(result.setupError);
        return;
      }

      if (!result.user) {
        router.replace("/admin/login");
        return;
      }

      if (["admin", "staff"].includes(result.profile?.role)) {
        router.replace("/admin/dashboard");
        return;
      }

      router.replace("/admin/dashboard");
    });

    return () => {
      mounted = false;
    };
  }, [router]);

  if (setupError) {
    return (
      <AdminSetupState message="Supabase is not configured yet. Add your Supabase environment variables to enable admin login." />
    );
  }

  return (
    <section className="bg-[#F5F7FA] py-12">
      <div className="container-shell text-sm font-bold text-[#5F6B7A]">
        Opening admin...
      </div>
    </section>
  );
}
