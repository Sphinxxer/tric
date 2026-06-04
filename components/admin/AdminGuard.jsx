"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminSetupState from "@/components/admin/AdminSetupState";
import { getAdminSessionProfile } from "@/lib/services/adminApplications";

export default function AdminGuard({ children }) {
  const router = useRouter();
  const [state, setState] = useState({
    loading: true,
    setupError: "",
    user: null,
    profile: null,
  });

  useEffect(() => {
    let mounted = true;
    getAdminSessionProfile().then((result) => {
      if (!mounted) return;

      if (!result.setupError && !result.user) {
        router.replace("/admin/login");
      }

      setState({ loading: false, ...result });
    });
    return () => {
      mounted = false;
    };
  }, [router]);

  if (state.loading) {
    return (
      <section className="bg-[#F5F7FA] py-12">
        <div className="container-shell text-sm font-bold text-[#5F6B7A]">
          Loading admin dashboard...
        </div>
      </section>
    );
  }

  if (state.setupError) {
    return <AdminSetupState message={state.setupError} />;
  }

  if (!state.user) {
    return (
      <section className="bg-[#F5F7FA] py-12">
        <div className="container-shell text-sm font-bold text-[#5F6B7A]">
          Redirecting to admin login...
        </div>
      </section>
    );
  }

  if (!["admin", "staff"].includes(state.profile?.role)) {
    return (
      <section className="bg-[#F5F7FA] py-12">
        <div className="container-shell rounded-lg border border-red-200 bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-black text-[#061A2E]">Access denied</h1>
          <p className="mt-3 text-[#5F6B7A]">
            You do not have permission to access the admin dashboard.
          </p>
        </div>
      </section>
    );
  }

  return children;
}
