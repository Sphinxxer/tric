"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AuthRequired from "@/components/AuthRequired";
import { getCurrentUserProfile } from "@/lib/services/account";
import { fetchMyUnifiedApplications } from "@/lib/services/unifiedApplications";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
    new Date(value),
  );
}

function labelType(type) {
  if (type === "summer") return "Summer Class";
  if (type === "membership") return "Membership";
  return "Hourly Swimming";
}

export default function AccountDashboard() {
  const router = useRouter();
  const [state, setState] = useState({
    loading: true,
    error: "",
    profile: null,
    user: null,
    applications: [],
  });

  useEffect(() => {
    let mounted = true;
    Promise.all([getCurrentUserProfile(), fetchMyUnifiedApplications()]).then(
      ([profileResult, applicationsResult]) => {
        if (!mounted) return;
        setState({
          loading: false,
          error: profileResult.setupError || applicationsResult.error || "",
          profile: profileResult.profile,
          user: profileResult.user,
          applications: applicationsResult.data || [],
        });
      },
    );
    return () => {
      mounted = false;
    };
  }, []);

  async function logout() {
    const supabase = getSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <AuthRequired>
      <section className="bg-[#F5F7FA] py-10 md:py-12">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm md:flex-row md:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
                TRIC account
              </p>
              <h1 className="mt-2 text-3xl font-black text-[#061A2E]">
                Welcome to TRIC
              </h1>
              <p className="mt-3 text-[#5F6B7A]">
                View your applications or start a new one.
              </p>
              <p className="mt-2 text-sm font-bold text-[#061A2E]">
                {state.profile?.full_name || state.user?.email || "Your account"}
              </p>
              {!state.profile?.phone ? (
                <p className="mt-3 rounded-md bg-[#EAF8FF] px-3 py-2 text-sm font-bold text-[#061A2E]">
                  Add your phone number in Supabase profile setup later to keep
                  contact details complete.
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={logout}
              className="focus-ring min-h-10 rounded-md border border-[#DDEAF3] px-4 text-sm font-black text-[#061A2E] hover:bg-[#EAF8FF]"
            >
              Logout
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["/apply/summer", "Apply for Summer Class"],
              ["/apply/membership", "Apply for Membership"],
              ["/apply/hourly", "Send Hourly Access Enquiry"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="focus-ring rounded-lg border border-[#DDEAF3] bg-white p-5 text-sm font-black text-[#061A2E] shadow-sm hover:bg-[#EAF8FF]"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-black text-[#061A2E]">
                  My Applications
                </h2>
                <p className="mt-2 text-sm text-[#5F6B7A]">
                  Your TRIC account keeps your submitted applications in one
                  place.
                </p>
              </div>
              <Link
                href="/applications"
                className="focus-ring rounded-md border border-[#DDEAF3] px-4 py-2 text-sm font-black text-[#061A2E] hover:bg-[#EAF8FF]"
              >
                View all
              </Link>
            </div>

            {state.loading ? (
              <p className="mt-6 text-sm font-bold text-[#5F6B7A]">
                Loading applications...
              </p>
            ) : state.error ? (
              <p className="mt-6 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-bold text-red-700">
                {state.error}
              </p>
            ) : state.applications.length ? (
              <div className="mt-6 overflow-hidden rounded-lg border border-[#DDEAF3]">
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead className="bg-[#EAF8FF] text-xs font-black uppercase tracking-[0.12em] text-[#061A2E]">
                      <tr>
                        <th className="px-4 py-3">Application No</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Student</th>
                        <th className="px-4 py-3">Submitted</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {state.applications.slice(0, 6).map((row) => (
                        <tr key={row.id}>
                          <td className="px-4 py-3 font-black text-[#061A2E]">
                            {row.application_no}
                          </td>
                          <td className="px-4 py-3">{labelType(row.application_type)}</td>
                          <td className="px-4 py-3">{row.students?.full_name || "-"}</td>
                          <td className="px-4 py-3">{formatDate(row.submitted_at)}</td>
                          <td className="px-4 py-3">
                            <span className="rounded-md bg-[#EAF8FF] px-2 py-1 text-xs font-black text-[#0077B6]">
                              {row.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <Link
                              href={`/applications/${row.id}`}
                              className="focus-ring rounded-md border border-[#DDEAF3] px-3 py-2 text-xs font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                            >
                              View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <p className="mt-6 rounded-md bg-[#F5F7FA] p-4 text-sm font-bold text-[#5F6B7A]">
                No applications found yet. Start an application below.
              </p>
            )}
          </div>
        </div>
      </section>
    </AuthRequired>
  );
}
