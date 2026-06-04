"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import AdminShell from "@/components/admin/AdminShell";
import {
  UNIFIED_APPLICATION_STATUSES,
  fetchUnifiedAdminRecord,
  updateUnifiedAdminStatus,
} from "@/lib/services/adminApplications";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function labelForKey(key) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function applicationTitle(type) {
  if (type === "summer") return "Summer Application";
  if (type === "membership") return "Membership Application";
  return "Hourly Access Enquiry";
}

export default function AdminApplicationDetailPage({ id }) {
  const [state, setState] = useState({ loading: true, error: "", record: null });
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchUnifiedAdminRecord(id).then((result) => {
      if (!mounted) return;
      setState({
        loading: false,
        error: result.error || "",
        record: result.data || null,
      });
      setStatus(result.data?.status || "");
      setNotes(result.data?.admin_notes || "");
    });
    return () => {
      mounted = false;
    };
  }, [id]);

  const detailRows = useMemo(() => {
    const formData = state.record?.form_data || {};
    return Object.entries(formData).filter(
      ([key, value]) =>
        !["studentPhoto", "student_photo_url"].includes(key) &&
        value !== undefined &&
        value !== null &&
        value !== "",
    );
  }, [state.record]);

  async function saveStatus() {
    setStatusMessage("Saving status...");
    const result = await updateUnifiedAdminStatus(id, status, notes);
    setStatusMessage(result.error || "Status updated.");
  }

  return (
    <AdminGuard>
      <AdminShell title="Application Details">
        {state.loading ? (
          <div className="rounded-lg border border-[#DDEAF3] bg-white p-5 text-[#5F6B7A]">
            Loading application...
          </div>
        ) : state.error ? (
          <div className="rounded-lg border border-red-200 bg-white p-5 text-sm font-bold text-red-700">
            {state.error}
          </div>
        ) : !state.record ? (
          <div className="rounded-lg border border-[#DDEAF3] bg-white p-5 text-[#5F6B7A]">
            Application not found.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-5">
              <section className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
                  {applicationTitle(state.record.application_type)}
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#061A2E]">
                  {state.record.students?.full_name || state.record.application_no}
                </h2>
                <p className="mt-2 text-sm text-[#5F6B7A]">
                  {state.record.application_no} | Submitted{" "}
                  {formatDate(state.record.submitted_at)}
                </p>
              </section>

              {state.record.students?.photo_url ? (
                <section className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm">
                  <h3 className="text-lg font-black text-[#061A2E]">Student Photo</h3>
                  <div className="relative mt-4 h-56 w-56 overflow-hidden rounded-lg bg-[#EAF8FF]">
                    <Image
                      src={state.record.students.photo_url}
                      alt="Student photo"
                      fill
                      className="object-cover"
                    />
                  </div>
                </section>
              ) : null}

              <section className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm">
                <h3 className="text-lg font-black text-[#061A2E]">Application Data</h3>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
                      Date of Birth
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#061A2E]">
                      {state.record.students?.dob || "-"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
                      Gender
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#061A2E]">
                      {state.record.students?.gender || "-"}
                    </dd>
                  </div>
                  {detailRows.map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-xs font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
                        {labelForKey(key)}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-[#061A2E]">
                        {Array.isArray(value) ? value.join(", ") : String(value)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            <aside className="h-fit rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm lg:sticky lg:top-24">
              <h3 className="text-lg font-black text-[#061A2E]">Admin Status</h3>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="focus-ring mt-4 min-h-11 w-full rounded-md border border-slate-300 px-3 text-sm"
              >
                {UNIFIED_APPLICATION_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Internal notes"
                className="focus-ring mt-3 min-h-28 w-full rounded-md border border-slate-300 px-3 py-3 text-sm"
              />
              <button
                type="button"
                onClick={saveStatus}
                className="focus-ring mt-3 min-h-11 w-full rounded-md bg-[#061A2E] px-4 text-sm font-black text-white"
              >
                Save Status
              </button>
              {statusMessage ? (
                <p className="mt-3 text-sm font-bold text-[#0077B6]">{statusMessage}</p>
              ) : null}
              <div className="mt-5 grid gap-3">
                <Link
                  href={`/admin/applications/${id}/print`}
                  className="focus-ring rounded-md border border-[#DDEAF3] px-4 py-3 text-center text-sm font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                >
                  Print Application
                </Link>
                <Link
                  href="/admin/applications"
                  className="focus-ring rounded-md border border-[#DDEAF3] px-4 py-3 text-center text-sm font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                >
                  Back to Applications
                </Link>
              </div>
            </aside>
          </div>
        )}
      </AdminShell>
    </AdminGuard>
  );
}
