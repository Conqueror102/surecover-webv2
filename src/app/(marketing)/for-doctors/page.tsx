import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkBadge01Icon,
  ChartUpIcon,
  Coins01Icon,
  Clock01Icon,
  UserGroupIcon,
  AiBrain01Icon,
  DocumentValidationIcon,
  ShieldUserIcon,
  Rocket01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { IncomeCalculator } from "@/features/for-doctors/IncomeCalculator";

export const metadata: Metadata = {
  title: "For Doctors — Your own private practice, online | sureCova",
  description:
    "sureCova gives licensed doctors a stable, predictable income from a global patient base. Set your own rate, manage your panel, respond on your schedule.",
};

const values: { icon: IconSvgElement; title: string; desc: string }[] = [
  {
    icon: Coins01Icon,
    title: "You set your subscription rate",
    desc: "sureCova does not set prices. You decide what you charge per month — in your local currency and USD for international patients. We take a platform fee; patients subscribe directly.",
  },
  {
    icon: Clock01Icon,
    title: "Respond on your own schedule",
    desc: "You set your response window. Most sureCova doctors keep their primary hospital or clinic role and treat sureCova as a complementary income stream — not a second full-time job.",
  },
  {
    icon: UserGroupIcon,
    title: "Your patients. Your relationships.",
    desc: "Patients subscribe to you specifically. You own the relationship, and your subscriber base follows you — not the platform. We provide the infrastructure; the patients are yours.",
  },
  {
    icon: AiBrain01Icon,
    title: "AI-assisted documentation",
    desc: "SOAP notes are generated automatically from consultations via AI. Less time on paperwork, more time on patients.",
  },
];

const steps: { icon: IconSvgElement; title: string; desc: string }[] = [
  {
    icon: DocumentValidationIcon,
    title: "Apply in 10 minutes",
    desc: "The application feels thorough because your profile completeness directly affects how many patients subscribe. But the process is fast.",
  },
  {
    icon: ShieldUserIcon,
    title: "Credential verification",
    desc: "We verify your license and credentials. Free to join — no subscription fee, no hidden costs.",
  },
  {
    icon: Rocket01Icon,
    title: "Go live in 48–72 hours",
    desc: "From application to first patient, you can be live within 48 to 72 hours of verification.",
  },
];

export default function ForDoctorsPage() {
  return (
    <main className="bg-white">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-brand-950 px-4 pb-16 pt-28 text-white sm:pb-24 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand-700/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(80% 80% at 20% 0%, #000, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(80% 80% at 20% 0%, #000, transparent 70%)",
          }}
        />

        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Copy */}
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-brand-400" />
                <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                  For Doctors
                </span>
              </div>
              <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                Your own private practice.
                <br />
                <span className="font-accent text-[1.1em] font-semibold text-brand-400">
                  Online.
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-100/75">
                sureCova gives licensed doctors a stable, predictable income stream
                from a global patient base. You set your own rate, manage your own
                panel, and respond on your own schedule.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/waitlist?role=doctor"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-100"
                >
                  Join the Doctors Waitlist
                  <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
                </Link>
                <a
                  href="mailto:doctors@surecova.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Ask a Question
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
                {[
                  { value: "48–72h", label: "To go live" },
                  { value: "80%", label: "You keep" },
                  { value: "Global", label: "Patient base" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold tracking-tight">{s.value}</p>
                    <p className="text-xs text-brand-200/70">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image + floating cards */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/10">
                <Image
                  src="/doc1.jpg"
                  alt="A sureCova doctor"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent" />
              </div>

              {/* Floating earnings card */}
              <div className="absolute -bottom-5 -left-3 w-52 rounded-2xl border border-white/15 bg-brand-900/70 p-4 shadow-xl backdrop-blur sm:-left-5">
                <div className="flex items-center gap-2 text-xs text-brand-200/70">
                  <HugeiconsIcon icon={ChartUpIcon} size={14} strokeWidth={2} className="text-brand-300" />
                  This month
                </div>
                <p className="mt-1 text-2xl font-bold text-white">$4,250</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-brand-400" />
                </div>
              </div>

              {/* Verified badge */}
              <div className="absolute -right-3 top-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-brand-900/70 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur sm:-right-5">
                <HugeiconsIcon icon={CheckmarkBadge01Icon} size={14} strokeWidth={2} className="text-brand-300" />
                Verified
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Value props ────────────────────────────────────── */}
      <section className="px-4 py-20 sm:py-24">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <div className="max-w-2xl">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
                Why doctors join
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
                Built around{" "}
                <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                  your
                </span>{" "}
                practice.
              </h2>
            </div>

            <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5" stagger={0.08}>
              {values.map((v) => (
                <StaggerItem key={v.title}>
                  <div className="group h-full rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5 sm:p-8">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                      <HugeiconsIcon icon={v.icon} size={24} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-brand-950">{v.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-brand-950/60">
                      {v.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* ── Income calculator ──────────────────────────────── */}
      <IncomeCalculator />

      {/* ── Process ────────────────────────────────────────── */}
      <section className="px-4 py-20 sm:py-24">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <div className="max-w-2xl">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
                From application to first patient
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
                You can be live in{" "}
                <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                  48 to 72 hours.
                </span>
              </h2>
            </div>

            <Stagger className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.1}>
              {steps.map((step, i) => (
                <StaggerItem key={step.title}>
                  <div className="group relative h-full rounded-2xl border border-brand-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
                    <span className="text-sm font-bold text-brand-300">
                      0{i + 1}
                    </span>
                    <span className="mt-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-950 text-white transition-transform duration-300 group-hover:scale-110">
                      <HugeiconsIcon icon={step.icon} size={20} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-brand-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-brand-950/60">
                      {step.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* ── Final CTA ──────────────────────────────────────── */}
      <section className="px-4 pb-24">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="mx-4 overflow-hidden rounded-[2rem] bg-brand-950 px-6 py-14 text-center text-white sm:mx-10 sm:px-10 sm:py-20">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
              Ready to build your practice?{" "}
              <span className="font-accent text-[1.12em] font-semibold text-brand-400">
                Apply in 10 minutes.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-brand-100/75">
              Free to join. No subscription fee. No hidden costs. You go live in
              48–72 hours after credential verification.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/waitlist?role=doctor"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-100"
              >
                Join the Doctors Waitlist
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </Link>
              <a
                href="mailto:doctors@surecova.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Ask a Question
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
