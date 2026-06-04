"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import AdminShell from "@/components/admin/AdminShell";
import {
  UNIFIED_APPLICATION_STATUSES,
  fetchUnifiedAdminList,
} from "@/lib/services/adminApplications";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function titleForType(type) {
  if (type === "summer") return "Summer";
  if (type === "membership") return "Membership";
  return "Hourly";
}

export default function AdminApplicationsPage() {
  const [state, setState] = useState({ loading: true, error: "", rows: [] });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    let mounted = true;
    const params = new URLSearchParams(window.location.search);
    const initialType = params.get("type");
    if (["summer", "membership", "hourly"].includes(initialType)) {
      setType(initialType);
    }
    fetchUnifiedAdminList().then((result) => {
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

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return state.rows.filter((row) => {
      const haystack = [
        row.application_no,
        row.application_type,
        row.students?.full_name,
        row.form_data?.phone,
        row.form_data?.parentPhone,
        row.form_data?.whatsappNumber,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        (!query || haystack.includes(query)) &&
        (!status || row.status === status) &&
        (!type || row.application_type === type)
      );
    });
  }, [state.rows, search, status, type]);

  return (
    <AdminGuard>
      <AdminShell title="Applications">
        <div className="mb-5 grid gap-3 rounded-lg border border-[#DDEAF3] bg-white p-4 shadow-sm lg:grid-cols-[1fr_180px_180px]">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by reference, name, or phone"
            className="focus-ring min-h-11 rounded-md border border-slate-300 px-3 text-sm"
          />
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="focus-ring min-h-11 rounded-md border border-slate-300 px-3 text-sm"
          >
            <option value="">All types</option>
            <option value="summer">Summer</option>
            <option value="membership">Membership</option>
            <option value="hourly">Hourly</option>
          </select>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="focus-ring min-h-11 rounded-md border border-slate-300 px-3 text-sm"
          >
            <option value="">All statuses</option>
            {UNIFIED_APPLICATION_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {state.error ? (
          <div className="rounded-lg border border-red-200 bg-white p-5 text-sm font-bold text-red-700">
            {state.error}
          </div>
        ) : null}

        <div className="overflow-hidden rounded-lg border border-[#DDEAF3] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[#EAF8FF] text-xs font-black uppercase tracking-[0.12em] text-[#061A2E]">
                <tr>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.loading ? (
                  <tr>
                    <td className="px-4 py-6 text-[#5F6B7A]" colSpan={6}>
                      Loading applications...
                    </td>
                  </tr>
                ) : filteredRows.length ? (
                  filteredRows.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-3 font-black text-[#061A2E]">
                        {row.application_no}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">
                        {titleForType(row.application_type)}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">
                        {row.students?.full_name || "-"}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">
                        {formatDate(row.submitted_at)}
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-md bg-[#EAF8FF] px-2 py-1 text-xs font-black text-[#0077B6]">
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <Link
                            href={`/admin/applications/${row.id}`}
                            className="focus-ring rounded-md border border-[#DDEAF3] px-3 py-2 text-xs font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                          >
                            View
                          </Link>
                          <Link
                            href={`/admin/applications/${row.id}/print`}
                            className="focus-ring rounded-md bg-[#061A2E] px-3 py-2 text-xs font-black text-white"
                          >
                            Print
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="px-4 py-6 text-[#5F6B7A]" colSpan={6}>
                      No applications found yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </AdminShell>
    </AdminGuard>
  );
}
