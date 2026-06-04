"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import AdminShell from "@/components/admin/AdminShell";
import {
  ADMIN_COLLECTIONS,
  fetchAdminList,
} from "@/lib/services/adminApplications";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export default function AdminListPage({ type }) {
  const config = ADMIN_COLLECTIONS[type];
  const [state, setState] = useState({ loading: true, error: "", rows: [] });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchAdminList(type).then((result) => {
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
  }, [type]);

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return state.rows.filter((row) => {
      const haystack = [
        row[config.numberKey],
        row[config.nameKey],
        row[config.phoneKey],
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || haystack.includes(query);
      const matchesStatus = !status || row.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [state.rows, search, status, config]);

  return (
    <AdminGuard>
      <AdminShell title={config.label}>
        <div className="mb-5 grid gap-3 rounded-lg border border-[#DDEAF3] bg-white p-4 shadow-sm md:grid-cols-[1fr_220px]">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, phone, or reference number"
            className="focus-ring min-h-11 rounded-md border border-slate-300 px-3 text-sm"
          />
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="focus-ring min-h-11 rounded-md border border-slate-300 px-3 text-sm"
          >
            <option value="">All statuses</option>
            {config.statuses.map((item) => (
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
                  <th className="px-4 py-3">Reference No</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Date</th>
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
                        {row[config.numberKey]}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">
                        {row[config.nameKey]}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">
                        {row[config.phoneKey]}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">
                        {formatDate(row[config.dateKey] || row.created_at)}
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-md bg-[#EAF8FF] px-2 py-1 text-xs font-black text-[#0077B6]">
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <Link
                            href={`/admin/${type}/${row.id}`}
                            className="focus-ring rounded-md border border-[#DDEAF3] px-3 py-2 text-xs font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                          >
                            View
                          </Link>
                          <Link
                            href={`/admin/${type}/${row.id}/print`}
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
