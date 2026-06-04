"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import AdminShell from "@/components/admin/AdminShell";
import {
  ADMIN_COLLECTIONS,
  fetchAdminRecord,
  updateAdminStatus,
} from "@/lib/services/adminApplications";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function entriesFor(type, record) {
  if (!record) return [];
  if (type === "summer") {
    return [
      ["Student Details", [["Student name", record.student_name], ["Date of birth", record.date_of_birth], ["Age", record.age], ["Gender", record.gender]]],
      ["Parent / Guardian Details", [["Parent name", record.parent_name], ["Parent phone", record.parent_phone], ["WhatsApp", record.whatsapp_number], ["Address", record.address]]],
      ["Swimming Details", [["Experience", record.swimming_experience], ["Preferred batch", record.preferred_batch]]],
      ["Health & Emergency", [["Medical conditions", record.medical_conditions], ["Emergency contact", record.emergency_contact_name], ["Emergency number", record.emergency_contact_number]]],
      ["Consent", [["Consent accepted", record.consent_accepted ? "Yes" : "No"]]],
    ];
  }
  if (type === "membership") {
    return [
      ["Member Details", [["Member name", record.member_name], ["Date of birth", record.date_of_birth], ["Age", record.age], ["Gender", record.gender]]],
      ["Contact Details", [["Phone", record.phone], ["WhatsApp", record.whatsapp_number], ["Address", record.address]]],
      ["Membership Preferences", [["Membership type", record.membership_type], ["Preferred timing", record.preferred_timing], ["Experience", record.swimming_experience]]],
      ["Health & Emergency", [["Medical conditions", record.medical_conditions], ["Emergency contact", record.emergency_contact_name], ["Emergency number", record.emergency_contact_number]]],
      ["Consent", [["Consent accepted", record.consent_accepted ? "Yes" : "No"]]],
    ];
  }
  return [
    ["Contact Details", [["Name", record.name], ["Phone", record.phone], ["WhatsApp", record.whatsapp_number]]],
    ["Visit Details", [["Preferred date", record.preferred_date], ["Preferred time", record.preferred_time], ["Number of people", record.number_of_people], ["Purpose", record.purpose]]],
    ["Message", [["Message", record.message]]],
  ];
}

export default function AdminDetailPage({ type, id }) {
  const config = ADMIN_COLLECTIONS[type];
  const [state, setState] = useState({ loading: true, error: "", record: null });
  const [status, setStatus] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchAdminRecord(type, id).then((result) => {
      if (!mounted) return;
      setState({
        loading: false,
        error: result.error || "",
        record: result.data || null,
      });
      setStatus(result.data?.status || "");
    });
    return () => {
      mounted = false;
    };
  }, [type, id]);

  const sections = useMemo(() => entriesFor(type, state.record), [type, state.record]);

  async function saveStatus() {
    setStatusMessage("Saving status...");
    const result = await updateAdminStatus(type, id, status);
    setStatusMessage(result.error || "Status updated.");
  }

  return (
    <AdminGuard>
      <AdminShell title={config.singular}>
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
            No applications found yet.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
            <div className="grid gap-5">
              <div className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
                  {state.record[config.numberKey]}
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#061A2E]">
                  {state.record[config.nameKey]}
                </h2>
                <p className="mt-2 text-sm text-[#5F6B7A]">
                  Submitted {formatDate(state.record.created_at)}
                </p>
              </div>

              {type === "summer" && state.record.student_photo_url ? (
                <div className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm">
                  <h3 className="text-lg font-black text-[#061A2E]">Student Photo</h3>
                  <div className="mt-4 relative h-56 w-56 overflow-hidden rounded-lg bg-[#EAF8FF]">
                    <Image
                      src={state.record.student_photo_url}
                      alt="Student photo"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              ) : null}

              {sections.map(([title, rows]) => (
                <section
                  key={title}
                  className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm"
                >
                  <h3 className="text-lg font-black text-[#061A2E]">{title}</h3>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {rows.map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-xs font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
                          {label}
                        </dt>
                        <dd className="mt-1 text-sm font-bold text-[#061A2E]">
                          {value || "-"}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>

            <aside className="h-fit rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm lg:sticky lg:top-24">
              <h3 className="text-lg font-black text-[#061A2E]">Admin Status</h3>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="focus-ring mt-4 min-h-11 w-full rounded-md border border-slate-300 px-3 text-sm"
              >
                {config.statuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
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
                  href={`/admin/${type}/${id}/print`}
                  className="focus-ring rounded-md border border-[#DDEAF3] px-4 py-3 text-center text-sm font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                >
                  Print Application
                </Link>
                <Link
                  href={`/admin/${type}`}
                  className="focus-ring rounded-md border border-[#DDEAF3] px-4 py-3 text-center text-sm font-black text-[#061A2E] hover:bg-[#EAF8FF]"
                >
                  Back to List
                </Link>
              </div>
            </aside>
          </div>
        )}
      </AdminShell>
    </AdminGuard>
  );
}
