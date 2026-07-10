"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/Logo";
import type { ApplyConfig, Field } from "./configs";
import { submitWaitlist } from "./actions";

type FormValue = string | File;

function FieldInput({
  field,
  value,
  onChange,
  error,
}: {
  field: Field;
  value?: FormValue;
  onChange: (value: FormValue | "") => void;
  error?: string;
}) {
  const base =
    "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-[15px] text-brand-950 placeholder:text-brand-950/35 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/25";
  const stringValue = typeof value === "string" ? value : "";
  const fileName = value instanceof File ? value.name : "";

  if (field.type === "checkbox") {
    return (
      <div className={field.full ? "sm:col-span-2" : ""}>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-100 bg-white p-4">
          <input
            type="checkbox"
            checked={stringValue === "yes"}
            onChange={(e) => onChange(e.target.checked ? "yes" : "")}
            className="mt-0.5 h-4 w-4 shrink-0 accent-brand-600"
          />
          <span className="text-sm leading-relaxed text-brand-950/70">
            {field.label}
          </span>
        </label>
        {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
      </div>
    );
  }

  return (
    <div className={field.full ? "sm:col-span-2" : ""}>
      <label className="mb-1.5 block text-sm font-medium text-brand-950">
        {field.label}
      </label>
      {field.type === "textarea" ? (
        <textarea
          rows={4}
          placeholder={field.placeholder}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          className={cn(base, "resize-none")}
        />
      ) : field.type === "select" ? (
        <select
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          className={cn(base, stringValue ? "" : "text-brand-950/40")}
        >
          <option value="">Select...</option>
          {field.options?.map((option) => (
            <option key={option} value={option} className="text-brand-950">
              {option}
            </option>
          ))}
        </select>
      ) : field.type === "file" ? (
        <label className="flex cursor-pointer items-center justify-center rounded-xl border border-dashed border-brand-200 bg-white px-4 py-6 text-sm text-brand-950/55 transition-colors hover:border-brand-400 hover:bg-brand-50">
          <input
            type="file"
            accept={field.accept}
            className="hidden"
            onChange={(e) => onChange(e.target.files?.[0] ?? "")}
          />
          {fileName ? (
            <span className="font-medium text-brand-700">{fileName}</span>
          ) : (
            "Click to upload (PDF, JPG, PNG, or WEBP)"
          )}
        </label>
      ) : (
        <input
          type={field.type}
          placeholder={field.placeholder}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

function displayValue(value?: FormValue) {
  if (value instanceof File) {
    return value.name;
  }

  return value || "-";
}

export function ApplyWizard({
  config,
  onBack,
}: {
  config: ApplyConfig;
  onBack?: () => void;
}) {
  const total = config.steps.length;
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState<Record<string, FormValue>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isReview = index === total;
  const allFields = config.steps.flatMap((step) => step.fields);
  const currentFields = isReview ? allFields : config.steps[index].fields;

  const set = (id: string, value: FormValue | "") => {
    setValues((previous) => {
      const next = { ...previous };

      if (value === "") {
        delete next[id];
      } else {
        next[id] = value;
      }

      return next;
    });

    setFieldErrors((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
  };

  const validateFields = (fields: Field[]) => {
    const nextErrors: Record<string, string> = {};

    for (const field of fields) {
      if (field.required === false) {
        continue;
      }

      if (!values[field.id]) {
        nextErrors[field.id] = `${field.label} is required.`;
      }
    }

    setFieldErrors((previous) => ({ ...previous, ...nextErrors }));
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    setSubmitError("");

    if (!validateFields(currentFields)) {
      return;
    }

    setIndex((current) => Math.min(total, current + 1));
  };

  const handleSubmit = async () => {
    setSubmitError("");

    if (!validateFields(allFields)) {
      return;
    }

    const formData = new FormData();
    formData.append("role", config.role);

    for (const field of allFields) {
      const value = values[field.id];

      if (value instanceof File) {
        formData.append(field.id, value);
      } else if (typeof value === "string") {
        formData.append(field.id, value);
      }
    }

    setIsSubmitting(true);
    const result = await submitWaitlist(formData);
    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      return;
    }

    setFieldErrors(result.fieldErrors ?? {});
    setSubmitError(result.message);
  };

  return (
    <div className="min-h-screen bg-brand-50">
      <div className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Logo />
          <div className="flex items-center gap-4">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="text-sm font-medium text-brand-950/55 transition-colors hover:text-brand-950"
              >
                Change role
              </button>
            )}
            <Link
              href="/"
              className="text-sm font-medium text-brand-950/55 transition-colors hover:text-brand-950"
            >
              Back to site
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 py-8 sm:py-12 lg:grid lg:grid-cols-[260px_1fr] lg:gap-12">
        <aside className="hidden lg:block">
          <h1 className="text-xl font-bold tracking-tight text-brand-950">
            {config.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-brand-950/55">
            {config.intro}
          </p>
          <ol className="mt-8 space-y-1">
            {config.steps.map((step, stepIndex) => {
              const state =
                stepIndex < index || submitted
                  ? "done"
                  : stepIndex === index && !isReview
                    ? "active"
                    : "todo";

              return (
                <li key={step.title} className="flex items-center gap-3 py-1.5">
                  <span
                    className={cn(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                      state === "done"
                        ? "bg-brand-500 text-white"
                        : state === "active"
                          ? "bg-brand-950 text-white"
                          : "bg-brand-100 text-brand-950/50"
                    )}
                  >
                    {state === "done" ? (
                      <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.5} />
                    ) : (
                      stepIndex + 1
                    )}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      state === "todo"
                        ? "text-brand-950/45"
                        : "font-medium text-brand-950"
                    )}
                  >
                    {step.title}
                  </span>
                </li>
              );
            })}
            <li className="flex items-center gap-3 py-1.5">
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                  isReview || submitted
                    ? "bg-brand-950 text-white"
                    : "bg-brand-100 text-brand-950/50"
                )}
              >
                {total + 1}
              </span>
              <span
                className={cn(
                  "text-sm",
                  isReview || submitted
                    ? "font-medium text-brand-950"
                    : "text-brand-950/45"
                )}
              >
                Review &amp; submit
              </span>
            </li>
          </ol>
          <p className="mt-8 text-xs text-brand-950/45">
            Questions?{" "}
            <a
              href={`mailto:${config.contactEmail}`}
              className="underline hover:text-brand-700"
            >
              {config.contactEmail}
            </a>
          </p>
        </aside>

        <main>
          {submitted ? (
            <div className="rounded-[1.75rem] border border-brand-100 bg-white p-8 text-center sm:p-12">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-500">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={36}
                  strokeWidth={1.8}
                />
              </span>
              <h2 className="mt-6 text-2xl font-bold tracking-tight text-brand-950">
                {config.waitlist ? "You're on the waitlist" : "Application received"}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-brand-950/60">
                {config.waitlist
                  ? "Thanks for joining. We'll email you as soon as sureCova opens in your region. Full onboarding happens in the app."
                  : "Thank you. Our team will verify your details and get back to you. Most applications are reviewed within 48 hours."}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  Back to home
                </Link>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-200 px-6 py-3 text-sm font-medium text-brand-950 transition-colors hover:bg-white"
                >
                  Contact us
                </a>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-medium text-brand-950/50">
                  <span>
                    Step {index + 1} of {total + 1}
                  </span>
                  <span>{Math.round(((index + 1) / (total + 1)) * 100)}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-100">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all duration-500"
                    style={{ width: `${((index + 1) / (total + 1)) * 100}%` }}
                  />
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-brand-100 bg-white p-6 sm:p-8">
                {isReview ? (
                  <>
                    <h2 className="text-xl font-bold text-brand-950">
                      Review &amp; submit
                    </h2>
                    <p className="mt-1 text-sm text-brand-950/55">
                      Check your details before submitting.
                    </p>
                    <dl className="mt-6 divide-y divide-brand-100">
                      {allFields.map((field) => (
                        <div
                          key={field.id}
                          className="flex items-start justify-between gap-4 py-3"
                        >
                          <dt className="text-sm text-brand-950/55">
                            {field.label}
                          </dt>
                          <dd className="max-w-[60%] truncate text-right text-sm font-medium text-brand-950">
                            {displayValue(values[field.id])}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-brand-950">
                      {config.steps[index].title}
                    </h2>
                    {config.steps[index].subtitle && (
                      <p className="mt-1 text-sm text-brand-950/55">
                        {config.steps[index].subtitle}
                      </p>
                    )}
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {config.steps[index].fields.map((field) => (
                        <FieldInput
                          key={field.id}
                          field={field}
                          value={values[field.id]}
                          onChange={(value) => set(field.id, value)}
                          error={fieldErrors[field.id]}
                        />
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setIndex((current) => Math.max(0, current - 1))}
                    disabled={index === 0 || isSubmitting}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-brand-950/60 transition-colors hover:text-brand-950 disabled:pointer-events-none disabled:opacity-0"
                  >
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
                    Back
                  </button>

                  {submitError && (
                    <p className="max-w-sm text-sm font-medium text-red-600">
                      {submitError}
                    </p>
                  )}

                  {isReview ? (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting
                        ? "Submitting..."
                        : config.waitlist
                          ? "Join the waitlist"
                          : "Submit application"}
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={18}
                        strokeWidth={2}
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                    >
                      Continue
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        size={18}
                        strokeWidth={2}
                      />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
