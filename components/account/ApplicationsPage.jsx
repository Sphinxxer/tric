"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AuthRequired from "@/components/AuthRequired";
import { fetchMyUnifiedApplications } from "@/lib/services/unifiedApplications";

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

export default function ApplicationsPage() {
  const [state, setState] = useState({ loading: true, error: "", rows: [] });

  useEffect(() => {
    let mounted = true;
    fetchMyUnifiedApplications().then((result) => {
      if (!mounted) return;
      setState({
        loading: false,
        error: result.error || "",
        rows: result.data || [],
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AuthRequired>
      <section className="bg-[#F5F7FA] py-10 md:py-12">
        <div className="container-shell">
          <div className="rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
              TRIC account
            </p>
            <h1 className="mt-2 text-3xl font-black text-[#061A2E]">
              My Applications
            </h1>
            <p className="mt-3 text-[#5F6B7A]">
              View submitted applications and track their current status.
            </p>

            {state.loading ? (
              <p className="mt-6 text-sm font-bold text-[#5F6B7A]">
                Loading applications...
              </p>
            ) : state.error ? (
              <p className="mt-6 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-bold text-red-700">
                {state.error}
              </p>
            ) : state.rows.length ? (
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
                      {state.rows.map((row) => (
                        <tr key={row.id}>
                          <td className="px-4 py-3 font-black text-[#061A2E]">
                            {row.application_no}
                          </td>
                          <td className="px-4 py-3">{labelType(row.application_type)}</td>
                          <td className="px-4 py-3">{row.students?.full_name || "-"}</td>
                          <td className="px-4 py-3">{formatDate(row.submitted_at)}</td>
                          <td className="px-4 py-3">{row.status}</td>
                          <td className="px-4 py-3">
                            <Link
                              href={`/applications/${row.id}`}
                              className="focus-ring rounded-md border border-[#DDEAF3] px-3 py-2 text-xs font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                            >
                              View details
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
