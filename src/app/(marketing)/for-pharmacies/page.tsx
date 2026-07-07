import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Certificate01Icon,
  QrCode01Icon,
  UserGroupIcon,
  PercentCircleIcon,
  MedicineBottle01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "For Pharmacists — Pharmacy Referral Program | sureCova",
  description:
    "Refer patients, earn recurring monthly commission for every active subscriber you bring. Open exclusively to licensed pharmacists and pharmacy technicians.",
};

const steps: { icon: IconSvgElement; title: string; desc: string }[] = [
  {
    icon: Certificate01Icon,
    title: "Verification first",
    desc: "Apply with your pharmacy registration certificate. Verified within 48 hours.",
  },
  {
    icon: QrCode01Icon,
    title: "Get your referral code",
    desc: "Share it with patients at the counter. When they subscribe, the code links to you.",
  },
  {
    icon: UserGroupIcon,
    title: "Refer naturally",
    desc: "Patients picking up chronic-disease medications are already managing a condition — sureCova is a natural next step.",
  },
];

export default function ForPharmaciesPage() {
  return (
    <main className="bg-white">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-brand-950 px-4 pb-20 pt-28 text-white sm:pb-28 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-brand-700/30 blur-3xl"
        />
        <Container className="relative">
          <div className="grid items-center gap-12 md:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="max-w-3xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-100">
                <HugeiconsIcon icon={MedicineBottle01Icon} size={15} strokeWidth={1.9} className="text-brand-300" />
                Pharmacy Referral Program
              </div>
              <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Refer patients. Earn a{" "}
                <span className="font-accent text-[1.1em] font-semibold text-brand-400">
                  monthly commission.
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-100/75 md:mx-0">
                Open exclusively to licensed pharmacists and pharmacy technicians.
                Refer patients and earn recurring commission for every active
                subscriber you bring.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <Link
                  href="/waitlist?role=pharmacist"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-100"
                >
                  Join the Waitlist
                  <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
                </Link>
                <a
                  href="mailto:hello@surecova.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Ask a Question
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-2xl md:justify-self-end">
              <div className="absolute -inset-4 rounded-[2rem] bg-brand-400/20 blur-2xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/25">
                <Image
                  src="/phamacy.jpg"
                  alt="Pharmacist helping a patient at a pharmacy counter"
                  width={960}
                  height={720}
                  priority
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-white/5" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── How it works ───────────────────────────────────── */}
      <section className="px-4 py-20 sm:py-24">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <div className="max-w-2xl">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
                How it works
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
                Three steps to recurring{" "}
                <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                  income.
                </span>
              </h2>
            </div>

            <Stagger className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.1}>
              {steps.map((step, i) => (
                <StaggerItem key={step.title}>
                  <div className="group h-full rounded-2xl border border-brand-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                        <HugeiconsIcon icon={step.icon} size={22} strokeWidth={1.8} />
                      </span>
                      <span className="text-2xl font-bold text-brand-100">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-brand-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-brand-950/60">
                      {step.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            {/* Commission highlight */}
            <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-brand-50 p-8 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                  <HugeiconsIcon icon={PercentCircleIcon} size={24} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-brand-950">
                    Recurring, not one-off
                  </h3>
                  <p className="mt-1 max-w-md text-[14px] leading-relaxed text-brand-950/60">
                    You earn a commission every month a patient you referred stays
                    subscribed — not just once.
                  </p>
                </div>
              </div>
              <Link
                href="/waitlist?role=pharmacist"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-950 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Join the Waitlist
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
