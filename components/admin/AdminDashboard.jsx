"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import AdminShell from "@/components/admin/AdminShell";
import { fetchUnifiedAdminOverview } from "@/lib/services/adminApplications";

export default function AdminDashboard() {
  const [state, setState] = useState({ loading: true, error: "", data: null });

  useEffect(() => {
    let mounted = true;
    fetchUnifiedAdminOverview().then((result) => {
      if (!mounted) return;
      setState({
        loading: false,
        error: result.error || "",
        data: result.data || null,
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  const cards = [
    ["New Applications", state.data?.newApplications ?? 0],
    ["Summer Applications", state.data?.summerTotal ?? 0],
    ["Membership Applications", state.data?.membershipTotal ?? 0],
    ["Hourly Enquiries", state.data?.hourlyTotal ?? 0],
  ];

  return (
    <AdminGuard>
      <AdminShell title="Dashboard Overview">
        {state.error ? (
          <div className="rounded-lg border border-red-200 bg-white p-5 text-sm font-bold text-red-700">
            {state.error}
          </div>
        ) : null}
        <div className="grid gap-4 md:grid-cols-4">
          {cards.map(([label, value]) => (
            <article
              key={label}
              className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm"
            >
              <p className="text-3xl font-black text-[#061A2E]">
                {state.loading ? "..." : value}
              </p>
              <h2 className="mt-2 text-sm font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
                {label}
              </h2>
            </article>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["/admin/applications", "View All Applications"],
            ["/admin/applications?type=summer", "Review Summer Applications"],
            ["/admin/applications?type=membership", "Review Membership Applications"],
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
      </AdminShell>
    </AdminGuard>
  );
}
