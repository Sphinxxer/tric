"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, ImagePlus, Send } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { academy } from "@/data/site";
import { submitApplication } from "@/lib/services/applications";
import { hourlyEnquirySchema } from "@/lib/validations/hourlyEnquiry";
import { membershipApplicationSchema } from "@/lib/validations/membershipApplication";
import { summerApplicationSchema } from "@/lib/validations/summerApplication";

const FORM_SCHEMAS = {
  summer: summerApplicationSchema,
  membership: membershipApplicationSchema,
  hourly: hourlyEnquirySchema,
};

const FIELD_CONFIG = {
  studentName: {
    label: "Student full name",
    placeholder: "Enter student full name",
    required: true,
  },
  memberName: {
    label: "Member full name",
    placeholder: "Enter member full name",
    required: true,
  },
  name: { label: "Name", placeholder: "Enter name", required: true },
  studentPhoto: {
    label: "Student photo",
    type: "file",
    required: true,
    helper:
      "Upload a clear student photo for academy records. JPG, PNG, or WEBP, maximum 2 MB.",
  },
  dateOfBirth: { label: "Date of birth", type: "date", required: true },
  age: { label: "Age", type: "number", min: 4, max: 90, required: true },
  gender: {
    label: "Gender",
    type: "select",
    required: true,
    options: ["Male", "Female", "Prefer not to say"],
  },
  parentName: {
    label: "Parent/guardian name",
    placeholder: "Enter parent or guardian name",
    required: true,
  },
  parentPhone: {
    label: "Parent phone number",
    type: "tel",
    placeholder: "10-digit mobile number",
    required: true,
  },
  phone: {
    label: "Phone number",
    type: "tel",
    placeholder: "10-digit mobile number",
    required: true,
  },
  whatsappNumber: {
    label: "WhatsApp number",
    type: "tel",
    placeholder: "Optional WhatsApp number",
    required: false,
  },
  address: {
    label: "Address",
    type: "textarea",
    placeholder: "House number, area, city",
    required: true,
  },
  swimmingExperience: {
    label: "Swimming experience",
    type: "select",
    required: true,
    options: ["First time", "Beginner", "Intermediate", "Advanced"],
  },
  preferredBatchTiming: {
    label: "Preferred batch timing",
    type: "select",
    required: false,
    options: ["Morning", "Evening", "Weekend"],
  },
  membershipType: {
    label: "Membership type",
    type: "select",
    required: false,
    options: ["Monthly", "Regular coaching", "Family enquiry"],
  },
  preferredTiming: {
    label: "Preferred timing",
    type: "select",
    required: false,
    options: ["Morning", "Evening", "Weekend", "Flexible"],
  },
  medicalConditions: {
    label: "Medical conditions / allergies",
    type: "textarea",
    placeholder: "Mention any medical conditions, allergies, or write None",
    required: false,
  },
  emergencyContactName: {
    label: "Emergency contact name",
    placeholder: "Enter emergency contact name",
    required: true,
  },
  emergencyContactNumber: {
    label: "Emergency contact number",
    type: "tel",
    placeholder: "10-digit mobile number",
    required: true,
  },
  preferredDate: {
    label: "Preferred date",
    type: "date",
    required: true,
  },
  preferredTime: {
    label: "Preferred time",
    type: "time",
    required: true,
  },
  numberOfPeople: {
    label: "Number of people",
    type: "number",
    min: 1,
    max: 20,
    required: true,
  },
  purpose: {
    label: "Purpose",
    type: "select",
    required: true,
    options: [
      "Casual swimming",
      "Practice",
      "Trial visit",
      "Fitness swimming",
      "Other",
    ],
  },
  message: {
    label: "Message",
    type: "textarea",
    placeholder: "Add any timing or access details",
    required: false,
  },
  consent: {
    label: "Consent",
    type: "checkbox",
    required: true,
  },
};

function initialValues(definition) {
  return Object.fromEntries(
    definition.sections
      .flatMap((section) => section.fields)
      .map((field) => [
        field,
        FIELD_CONFIG[field].type === "checkbox" ? false : "",
      ]),
  );
}

export default function ApplicationForm({ definition }) {
  const [previewUrl, setPreviewUrl] = useState("");
  const [submitState, setSubmitState] = useState({
    status: "idle",
    message: "",
    referenceNo: "",
  });

  const defaultValues = useMemo(() => initialValues(definition), [definition]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(FORM_SCHEMAS[definition.type]),
    defaultValues,
    mode: "onBlur",
  });

  useEffect(() => {
    reset(defaultValues);
    setPreviewUrl("");
    setSubmitState({ status: "idle", message: "", referenceNo: "" });
  }, [defaultValues, reset]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function clearMessage() {
    if (submitState.status !== "idle") {
      setSubmitState({ status: "idle", message: "", referenceNo: "" });
    }
  }

  function handleFileChange(field, file) {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setValue(field, file || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
    clearMessage();
  }

  async function onSubmit(values) {
    setSubmitState({ status: "loading", message: "Submitting...", referenceNo: "" });

    const result = await submitApplication(definition.type, values);

    setSubmitState({
      status: result.ok ? "success" : "error",
      message: result.message,
      referenceNo: result.referenceNo || "",
    });

    if (result.ok) {
      reset(defaultValues);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
      setPreviewUrl("");
    }
  }

  function renderField(field) {
    const config = FIELD_CONFIG[field];
    const id = `${definition.type}-${field}`;
    const error = errors[field]?.message;
    const inputClass = `focus-ring min-h-12 rounded-md border bg-white px-3 text-sm text-[#101820] ${
      error ? "border-red-400" : "border-slate-300"
    }`;

    if (config.type === "file") {
      return (
        <div className="grid gap-2 sm:col-span-2" key={field}>
          <label htmlFor={id} className="required-dot text-sm font-black text-[#061A2E]">
            {config.label}
          </label>
          <div
            className={`rounded-lg border bg-white p-4 ${
              error ? "border-red-400" : "border-slate-300"
            }`}
          >
            <div className="grid gap-4 sm:grid-cols-[150px_1fr] sm:items-center">
              <div className="relative grid aspect-square place-items-center overflow-hidden rounded-md bg-[#EAF8FF] text-[#0077B6]">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Student photo preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImagePlus size={34} />
                )}
              </div>
              <div>
                <input
                  id={id}
                  name={field}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  aria-describedby={error ? `${id}-error` : `${id}-help`}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    handleFileChange(field, event.target.files?.[0] || null)
                  }
                  className="focus-ring block w-full rounded-md border border-slate-300 bg-white text-sm text-[#101820] file:mr-4 file:min-h-12 file:border-0 file:bg-[#061A2E] file:px-4 file:text-sm file:font-black file:text-white"
                />
                <p id={`${id}-help`} className="mt-2 text-xs font-semibold text-[#5F6B7A]">
                  {config.helper}
                </p>
              </div>
            </div>
          </div>
          {error ? (
            <p id={`${id}-error`} className="text-xs font-bold text-red-600">
              {error}
            </p>
          ) : null}
        </div>
      );
    }

    if (config.type === "checkbox") {
      const checkboxLabel = field === "consent" ? definition.consentLabel : config.label;
      return (
        <label
          htmlFor={id}
          key={field}
          className={`flex gap-3 rounded-lg border bg-white p-4 sm:col-span-2 ${
            error ? "border-red-400" : "border-slate-300"
          }`}
        >
          <input
            id={id}
            name={field}
            type="checkbox"
            disabled={isSubmitting}
            {...register(field, {
              onChange: clearMessage,
            })}
            className="focus-ring mt-1 size-5 rounded border-slate-300 accent-[#0077B6]"
          />
          <span>
            <span className="block text-sm font-bold text-[#061A2E]">
              {checkboxLabel}
            </span>
            {error ? (
              <span className="mt-2 block text-xs font-bold text-red-600">
                {error}
              </span>
            ) : null}
          </span>
        </label>
      );
    }

    return (
      <label
        htmlFor={id}
        key={field}
        className={`grid gap-2 ${config.type === "textarea" ? "sm:col-span-2" : ""}`}
      >
        <span
          className={`text-sm font-black text-[#061A2E] ${
            config.required ? "required-dot" : ""
          }`}
        >
          {config.label}
        </span>
        {config.type === "select" ? (
          <select
            id={id}
            name={field}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            disabled={isSubmitting}
            {...register(field, {
              onChange: clearMessage,
            })}
            className={inputClass}
          >
            <option value="">Select an option</option>
            {config.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : config.type === "textarea" ? (
          <textarea
            id={id}
            name={field}
            rows={4}
            placeholder={config.placeholder}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            disabled={isSubmitting}
            {...register(field, {
              onChange: clearMessage,
            })}
            className={`${inputClass} py-3`}
          />
        ) : (
          <input
            id={id}
            name={field}
            type={config.type || "text"}
            min={config.min}
            max={config.max}
            placeholder={config.placeholder}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            disabled={isSubmitting}
            {...register(field, {
              onChange: clearMessage,
            })}
            className={inputClass}
          />
        )}
        {error ? (
          <p id={`${id}-error`} className="text-xs font-bold text-red-600">
            {error}
          </p>
        ) : null}
      </label>
    );
  }

  const isSuccess = submitState.status === "success";
  const isError = submitState.status === "error";

  return (
    <div className="grid gap-8 lg:grid-cols-[0.72fr_0.28fr]">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6">
        {definition.sections.map((section, index) => (
          <section key={section.title} className="premium-card rounded-lg p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-200 pb-4">
              <span className="grid size-9 place-items-center rounded-md bg-[#EAF8FF] text-sm font-black text-[#0077B6]">
                {index + 1}
              </span>
              <h2 className="text-xl font-black text-[#061A2E]">
                {section.title}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {section.fields.map((field) => renderField(field))}
            </div>
          </section>
        ))}

        {submitState.status !== "idle" ? (
          <div
            className={`rounded-lg border px-5 py-4 text-sm font-bold ${
              isSuccess
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : isError
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-sky-200 bg-sky-50 text-sky-800"
            }`}
            role={isError ? "alert" : "status"}
          >
            <div className="flex gap-2">
              {isSuccess ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{submitState.message}</span>
            </div>
            {submitState.referenceNo ? (
              <p className="mt-3 rounded-md bg-white/70 px-3 py-2 text-xs font-black text-[#061A2E]">
                Reference No: {submitState.referenceNo}
              </p>
            ) : null}
            {isSuccess ? (
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/account"
                  className="focus-ring rounded-md bg-[#061A2E] px-4 py-3 text-center text-sm font-black text-white"
                >
                  View My Applications
                </Link>
                <a
                  href={academy.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring rounded-md bg-[#21B573] px-4 py-3 text-center text-sm font-black text-white"
                >
                  Contact TRIC
                </a>
              </div>
            ) : null}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="focus-ring inline-flex min-h-13 items-center justify-center gap-2 rounded-md bg-[#061A2E] px-6 py-4 text-sm font-black text-white transition hover:bg-[#0B2B47] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Send size={18} />
          <span>{isSubmitting ? "Submitting..." : definition.submitLabel}</span>
        </button>
      </form>

      <aside className="grid h-fit gap-4 lg:sticky lg:top-24">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
            {definition.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-black text-[#061A2E]">
            {definition.title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#5F6B7A]">
            {definition.description}
          </p>
          <div className="mt-6 rounded-md bg-[#EAF8FF] p-4 text-sm font-bold leading-6 text-[#061A2E]">
            Supabase-ready submission is prepared. Add environment variables and
            run the database setup before using live records.
          </div>
        </div>

        <div className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black text-[#061A2E]">
            Need help choosing?
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#5F6B7A]">
            Call or WhatsApp TRIC and our team will guide you to the right
            program.
          </p>
          <div className="mt-5 grid gap-3">
            <a
              href={academy.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded-md bg-[#21B573] px-4 py-3 text-center text-sm font-black text-white"
            >
              WhatsApp Us
            </a>
            <a
              href={`tel:${academy.phone.replaceAll(" ", "")}`}
              className="focus-ring rounded-md border border-[#DDEAF3] bg-white px-4 py-3 text-center text-sm font-black text-[#061A2E] hover:bg-[#EAF8FF]"
            >
              Call Now
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
