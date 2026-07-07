"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  StethoscopeIcon,
  MedicineBottle01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Logo } from "@/components/layout/Logo";
import { applyConfigs } from "./configs";
import { ApplyWizard } from "./ApplyWizard";

const roles: { key: string; icon: IconSvgElement; label: string; desc: string }[] = [
  {
    key: "doctor",
    icon: StethoscopeIcon,
    label: "Doctor",
    desc: "See patients across borders, on your own schedule.",
  },
  {
    key: "pharmacist",
    icon: MedicineBottle01Icon,
    label: "Pharmacist",
    desc: "Refer patients and partner on fulfillment.",
  },
];

export function WaitlistFlow({ initialRole }: { initialRole?: string }) {
  const valid =
    initialRole && applyConfigs[initialRole]?.waitlist ? initialRole : null;
  const [role, setRole] = useState<string | null>(valid);

  if (role && applyConfigs[role]) {
    return <ApplyWizard config={applyConfigs[role]} onBack={() => setRole(null)} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-brand-50">
      {/* Top bar */}
      <div className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Logo />
          <Link
            href="/"
            className="text-sm font-medium text-brand-950/55 transition-colors hover:text-brand-950"
          >
            Back to site
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-16 sm:py-24">
        <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
          Join the waitlist
        </span>
        <h1 className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-brand-950 sm:text-4xl">
          I&apos;m joining sureCova as a…
        </h1>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-brand-950/60">
          One choice decides everything downstream — pick the path that fits you.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {roles.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setRole(r.key)}
              className="group flex flex-col items-start rounded-2xl border border-brand-100 bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand-400 hover:shadow-xl hover:shadow-brand-900/5"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                <HugeiconsIcon icon={r.icon} size={24} strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 text-lg font-bold text-brand-950">{r.label}</h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-brand-950/55">
                {r.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                Continue
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-sm text-brand-950/50">
          Representing a hospital?{" "}
          <Link
            href="/apply/hospital"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Apply to partner →
          </Link>
        </p>
      </div>
    </div>
  );
}
