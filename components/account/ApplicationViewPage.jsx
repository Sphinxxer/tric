"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AuthRequired from "@/components/AuthRequired";
import { fetchUnifiedApplication } from "@/lib/services/unifiedApplications";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
    new Date(value),
  );
}

export default function ApplicationViewPage({ id }) {
  const [state, setState] = useState({ loading: true, error: "", record: null });

  useEffect(() => {
    let mounted = true;
    fetchUnifiedApplication(id).then((result) => {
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
  }, [id]);

  const record = state.record;
  const formData = record?.form_data || {};

  return (
    <AuthRequired>
      <section className="bg-[#F5F7FA] py-10 md:py-12">
        <div className="container-shell">
          <div className="rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
              Submitted application
            </p>
            <h1 className="mt-2 text-3xl font-black text-[#061A2E]">
              Application Details
            </h1>

            {state.loading ? (
              <p className="mt-6 text-sm font-bold text-[#5F6B7A]">
                Loading application...
              </p>
            ) : state.error || !record ? (
              <p className="mt-6 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-bold text-red-700">
                {state.error || "Application not found."}
              </p>
            ) : (
              <>
                <div className="mt-6 grid gap-4 rounded-lg bg-[#EAF8FF] p-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-black uppercase text-[#5F6B7A]">
                      Application No
                    </p>
                    <p className="font-black text-[#061A2E]">{record.application_no}</p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-[#5F6B7A]">
                      Submitted
                    </p>
                    <p className="font-black text-[#061A2E]">
                      {formatDate(record.submitted_at)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-[#5F6B7A]">
                      Status
                    </p>
                    <p className="font-black text-[#061A2E]">{record.status}</p>
                  </div>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {Object.entries(formData)
                    .filter(([, value]) => value !== undefined && value !== null && value !== "")
                    .map(([key, value]) => (
                      <div key={key} className="border-b border-slate-100 pb-3">
                        <dt className="text-xs font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
                          {key.replaceAll("_", " ")}
                        </dt>
                        <dd className="mt-1 text-sm font-bold text-[#061A2E]">
                          {String(value)}
                        </dd>
                      </div>
                    ))}
                </dl>

                <p className="mt-6 rounded-md bg-[#F5F7FA] p-4 text-sm font-bold leading-6 text-[#475569]">
                  For updates or corrections, please contact TRIC Sports
                  Academy.
                </p>
              </>
            )}

            <Link
              href="/applications"
              className="focus-ring mt-6 inline-flex min-h-11 items-center rounded-md bg-[#061A2E] px-4 text-sm font-black text-white"
            >
              Back to Applications
            </Link>
          </div>
        </div>
      </section>
    </AuthRequired>
  );
}
