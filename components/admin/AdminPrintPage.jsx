"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import {
  ADMIN_COLLECTIONS,
  fetchAdminRecord,
} from "@/lib/services/adminApplications";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
    new Date(value),
  );
}

function rowsFor(type, record) {
  if (!record) return [];
  if (type === "summer") {
    return [
      ["Student Name", record.student_name],
      ["Date of Birth", record.date_of_birth],
      ["Age", record.age],
      ["Gender", record.gender],
      ["Parent / Guardian", record.parent_name],
      ["Parent Phone", record.parent_phone],
      ["WhatsApp", record.whatsapp_number],
      ["Address", record.address],
      ["Swimming Experience", record.swimming_experience],
      ["Preferred Batch", record.preferred_batch],
      ["Medical Conditions", record.medical_conditions],
      ["Emergency Contact", record.emergency_contact_name],
      ["Emergency Number", record.emergency_contact_number],
    ];
  }
  if (type === "membership") {
    return [
      ["Member Name", record.member_name],
      ["Date of Birth", record.date_of_birth],
      ["Age", record.age],
      ["Gender", record.gender],
      ["Phone", record.phone],
      ["WhatsApp", record.whatsapp_number],
      ["Address", record.address],
      ["Membership Type", record.membership_type],
      ["Preferred Timing", record.preferred_timing],
      ["Swimming Experience", record.swimming_experience],
      ["Medical Conditions", record.medical_conditions],
      ["Emergency Contact", record.emergency_contact_name],
      ["Emergency Number", record.emergency_contact_number],
    ];
  }
  return [
    ["Name", record.name],
    ["Phone", record.phone],
    ["WhatsApp", record.whatsapp_number],
    ["Preferred Date", record.preferred_date],
    ["Preferred Time", record.preferred_time],
    ["Number of People", record.number_of_people],
    ["Purpose", record.purpose],
    ["Message", record.message],
  ];
}

export default function AdminPrintPage({ type, id }) {
  const config = ADMIN_COLLECTIONS[type];
  const [state, setState] = useState({ loading: true, error: "", record: null });

  useEffect(() => {
    let mounted = true;
    fetchAdminRecord(type, id).then((result) => {
      if (!mounted) return;
      setState({
        loading: false,
        error: result.error || "",
        record: result.data || null,
      });
    });
    return () => {
      mounted = false;
    };
  }, [type, id]);

  return (
    <AdminGuard>
      <section className="bg-[#F5F7FA] py-8 print:bg-white print:py-0">
        <div className="container-shell">
          <div className="no-print mb-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="focus-ring min-h-11 rounded-md bg-[#061A2E] px-4 text-sm font-black text-white"
            >
              Print / Save PDF
            </button>
            <Link
              href={`/admin/${type}/${id}`}
              className="focus-ring inline-flex min-h-11 items-center rounded-md border border-[#DDEAF3] bg-white px-4 text-sm font-black text-[#061A2E]"
            >
              Back
            </Link>
          </div>

          {state.loading ? (
            <div className="rounded-lg bg-white p-6">Loading print view...</div>
          ) : state.error || !state.record ? (
            <div className="rounded-lg bg-white p-6">
              {state.error || "No applications found yet."}
            </div>
          ) : (
            <article className="print-page mx-auto max-w-[210mm] rounded-lg border border-slate-200 bg-white p-8 shadow-sm print:max-w-none print:p-0">
              <header className="flex items-center justify-between border-b border-slate-300 pb-4">
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/tric-academy-logo.png"
                    alt="TRIC logo"
                    width={54}
                    height={54}
                    className="rounded-full"
                  />
                  <div>
                    <h1 className="text-2xl font-black text-[#061A2E]">
                      TRIC Sports Academy
                    </h1>
                    <p className="text-sm font-bold text-[#5F6B7A]">
                      Tirupur | Tuesday - Sunday | 5:30 AM - 7:00 PM
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-[#0077B6]">
                    {config.singular}
                  </p>
                  <p className="mt-1 text-sm font-black text-[#061A2E]">
                    {state.record[config.numberKey]}
                  </p>
                </div>
              </header>

              <section className="mt-5 grid gap-4 border-b border-slate-200 pb-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-black uppercase text-[#5F6B7A]">
                    Submitted
                  </p>
                  <p className="font-bold text-[#061A2E]">
                    {formatDate(state.record.created_at)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-[#5F6B7A]">
                    Status
                  </p>
                  <p className="font-bold text-[#061A2E]">{state.record.status}</p>
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-[#5F6B7A]">
                    Contact
                  </p>
                  <p className="font-bold text-[#061A2E]">
                    {state.record[config.phoneKey]}
                  </p>
                </div>
              </section>

              <section className="mt-5">
                <h2 className="text-lg font-black text-[#061A2E]">
                  Application Details
                </h2>
                <div className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {rowsFor(type, state.record).map(([label, value]) => (
                    <div key={label} className="border-b border-slate-100 pb-2">
                      <p className="text-xs font-black uppercase text-[#5F6B7A]">
                        {label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#061A2E]">
                        {value || "-"}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {type === "summer" && state.record.student_photo_url ? (
                <section className="mt-5">
                  <h2 className="text-lg font-black text-[#061A2E]">
                    Student Photo
                  </h2>
                  <div className="relative mt-3 h-36 w-36 overflow-hidden border border-slate-200">
                    <Image
                      src={state.record.student_photo_url}
                      alt="Student photo"
                      fill
                      className="object-cover"
                    />
                  </div>
                </section>
              ) : null}

              <section className="mt-8 border-t border-slate-300 pt-5">
                <h2 className="text-lg font-black text-[#061A2E]">Declaration</h2>
                <p className="mt-2 text-sm leading-6 text-[#334155]">
                  I confirm that the information provided is accurate and agree
                  to be contacted by TRIC Sports Academy regarding this
                  application or enquiry.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="border-t border-slate-400 pt-2 text-sm font-bold">
                    Signature
                  </div>
                  <div className="border-t border-slate-400 pt-2 text-sm font-bold">
                    Date
                  </div>
                </div>
              </section>

              <section className="mt-8 border border-slate-300 p-4">
                <h2 className="text-lg font-black text-[#061A2E]">
                  Office Use Only
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {[
                    "Verified by",
                    "Batch / timing allotted",
                    "Status / payment note",
                    "Staff signature",
                  ].map((label) => (
                    <div key={label} className="border-t border-slate-400 pt-2 text-sm font-bold">
                      {label}
                    </div>
                  ))}
                </div>
              </section>
            </article>
          )}
        </div>
      </section>
    </AdminGuard>
  );
}
