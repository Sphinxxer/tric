"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AuthRequired from "@/components/AuthRequired";
import { fetchMyApplication } from "@/lib/services/account";

const config = {
  summer: {
    title: "Summer Application",
    numberKey: "application_no",
    rows: (record) => [
      ["Student name", record.student_name],
      ["Date of birth", record.date_of_birth],
      ["Age", record.age],
      ["Gender", record.gender],
      ["Parent name", record.parent_name],
      ["Parent phone", record.parent_phone],
      ["Swimming experience", record.swimming_experience],
      ["Preferred batch", record.preferred_batch],
      ["Emergency contact", record.emergency_contact_name],
    ],
  },
  membership: {
    title: "Membership Application",
    numberKey: "application_no",
    rows: (record) => [
      ["Member name", record.member_name],
      ["Date of birth", record.date_of_birth],
      ["Age", record.age],
      ["Gender", record.gender],
      ["Phone", record.phone],
      ["Membership type", record.membership_type],
      ["Preferred timing", record.preferred_timing],
      ["Swimming experience", record.swimming_experience],
      ["Emergency contact", record.emergency_contact_name],
    ],
  },
  hourly: {
    title: "Hourly Access Enquiry",
    numberKey: "enquiry_no",
    rows: (record) => [
      ["Name", record.name],
      ["Phone", record.phone],
      ["Preferred date", record.preferred_date],
      ["Preferred time", record.preferred_time],
      ["Number of people", record.number_of_people],
      ["Purpose", record.purpose],
      ["Message", record.message],
    ],
  },
};

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
    new Date(value),
  );
}

export default function AccountDetailPage({ type, id }) {
  const page = config[type];
  const [state, setState] = useState({ loading: true, error: "", record: null });

  useEffect(() => {
    let mounted = true;
    fetchMyApplication(type, id).then((result) => {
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

  const rows = useMemo(
    () => (state.record ? page.rows(state.record) : []),
    [page, state.record],
  );

  return (
    <AuthRequired>
      <section className="bg-[#F5F7FA] py-10 md:py-12">
        <div className="container-shell">
          <div className="rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
              My application
            </p>
            <h1 className="mt-2 text-3xl font-black text-[#061A2E]">
              {page.title}
            </h1>

            {state.loading ? (
              <p className="mt-6 text-sm font-bold text-[#5F6B7A]">
                Loading application...
              </p>
            ) : state.error || !state.record ? (
              <p className="mt-6 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-bold text-red-700">
                {state.error || "Application not found."}
              </p>
            ) : (
              <>
                <div className="mt-6 grid gap-4 rounded-lg bg-[#EAF8FF] p-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-black uppercase text-[#5F6B7A]">
                      Reference
                    </p>
                    <p className="font-black text-[#061A2E]">
                      {state.record[page.numberKey]}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-[#5F6B7A]">
                      Submitted
                    </p>
                    <p className="font-black text-[#061A2E]">
                      {formatDate(state.record.created_at)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-[#5F6B7A]">
                      Status
                    </p>
                    <p className="font-black text-[#061A2E]">
                      {state.record.status}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {rows.map(([label, value]) => (
                    <div key={label} className="border-b border-slate-100 pb-3">
                      <dt className="text-xs font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
                        {label}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-[#061A2E]">
                        {value || "-"}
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
              href="/account"
              className="focus-ring mt-6 inline-flex min-h-11 items-center rounded-md bg-[#061A2E] px-4 text-sm font-black text-white"
            >
              Back to My Account
            </Link>
          </div>
        </div>
      </section>
    </AuthRequired>
  );
}
