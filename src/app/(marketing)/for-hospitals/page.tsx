import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Hospital01Icon,
  UserGroupIcon,
  UserCheck01Icon,
  DashboardSquare01Icon,
  ShieldUserIcon,
  ChartDecreaseIcon,
  Coins01Icon,
  StethoscopeIcon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "For Hospitals — Partner with sureCova",
  description:
    "Bring continuous, cross-border chronic care to your patients. Patients register themselves or nurses register them, all managed from a hospital admin dashboard.",
};

const paths: { icon: IconSvgElement; title: string; desc: string }[] = [
  {
    icon: UserGroupIcon,
    title: "Patients register themselves",
    desc: "Patients scan and onboard on their own — matched to a personal doctor and a care plan in minutes.",
  },
  {
    icon: UserCheck01Icon,
    title: "Nurses register them",
    desc: "Your nursing staff can enrol patients on their behalf right at the point of care, with the same guided flow.",
  },
];

const adminFeatures = [
  "Enrolment and subscription overview",
  "Patient roster and care-plan status",
  "Staff roles and permissions",
  "Reporting under your hospital subdomain",
];

const benefits: { icon: IconSvgElement; title: string; desc: string }[] = [
  {
    icon: ChartDecreaseIcon,
    title: "Reduce readmissions",
    desc: "Patients with continuous post-discharge monitoring are significantly less likely to return.",
  },
  {
    icon: Coins01Icon,
    title: "New revenue stream",
    desc: "Your hospital earns a share of every subscription from patients you've already treated.",
  },
  {
    icon: StethoscopeIcon,
    title: "Retain your doctors",
    desc: "Specialists earn more. Seeing their own discharged patients via sureCova is a natural extension.",
  },
  {
    icon: SparklesIcon,
    title: "Zero admin complexity",
    desc: "sureCova handles registration, payments, routing, and remittance. Set the split once.",
  },
];

// Illustrative split (the hospital configures its own %)
const split = [
  { label: "sureCova", note: "20%", pct: 20, color: "bg-brand-300" },
  { label: "Your hospital", note: "you set this %", pct: 30, color: "bg-brand-500" },
  { label: "Doctor", note: "remainder", pct: 50, color: "bg-brand-800" },
];

export default function ForHospitalsPage() {
  return (
    <main className="bg-white">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-brand-950 px-4 pb-20 pt-28 text-white sm:pb-28 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-brand-700/30 blur-3xl"
        />
        <Container className="relative">
          <div className="grid items-center gap-12 md:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-100">
              <HugeiconsIcon icon={Hospital01Icon} size={15} strokeWidth={1.9} className="text-brand-300" />
              For Hospitals
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Continuous chronic care,{" "}
              <span className="font-accent text-[1.1em] font-semibold text-brand-400">
                for your patients.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-100/75">
              Extend your patients&apos; care beyond discharge. sureCova connects
              them to a personal doctor and a compliant, cross-border prescription
              system — managed from a dashboard built for your hospital.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/apply/hospital"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-100"
              >
                Partner with us
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </Link>
              <a
                href="mailto:hello@surecova.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Talk to our team
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-2xl md:justify-self-end">
            <div className="absolute -inset-4 rounded-[2rem] bg-brand-400/20 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/25">
              <Image
                src="/hospital.jpg"
                alt="Hospital care team reviewing patient information"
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

      {/* ── For Hospital Leadership ────────────────────────── */}
      <section id="leadership" className="bg-brand-50 px-4 py-20 sm:py-24">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <div className="max-w-3xl">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
                For Hospital Leadership
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
                Your patients don&apos;t disappear after discharge.{" "}
                <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                  Now neither do you.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-brand-950/65">
                Partner with sureCova to become the continuity-of-care
                infrastructure for your discharged patients. You earn a share of
                every active subscription — passively, monthly, with zero extra
                overhead.
              </p>
            </div>

            {/* Benefits */}
            <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
              {benefits.map((b) => (
                <StaggerItem key={b.title}>
                  <div className="group h-full rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                      <HugeiconsIcon icon={b.icon} size={22} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-brand-950">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-brand-950/60">
                      {b.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            {/* Revenue split */}
            <div className="mt-6 grid gap-8 rounded-[1.75rem] bg-white p-8 ring-1 ring-brand-100 items-start sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <h3 className="text-xl font-bold text-brand-950">
                  How revenue is split
                </h3>
                <p className="mt-2 text-sm text-brand-950/55">
                  sureCova takes a flat 20%. You decide how the remainder splits
                  between your hospital and its doctors.
                </p>

                {/* Stacked bar */}
                <div className="mt-6 flex h-4 w-full overflow-hidden rounded-full">
                  {split.map((s) => (
                    <div
                      key={s.label}
                      className={s.color}
                      style={{ width: `${s.pct}%` }}
                      title={`${s.label} — ${s.note}`}
                    />
                  ))}
                </div>

                {/* Legend */}
                <ul className="mt-6 space-y-3">
                  {split.map((s) => (
                    <li
                      key={s.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-brand-950">
                        <span className={`h-3 w-3 rounded-full ${s.color}`} />
                        {s.label}
                      </span>
                      <span className="text-brand-950/55">{s.note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Worked example */}
              <div className="rounded-2xl bg-brand-950 p-7 text-white">
                <p className="text-xs font-medium uppercase tracking-wide text-brand-200/70">
                  Worked example
                </p>
                <p className="mt-2 text-sm text-brand-100/75">
                  200 subscribers at ₦30,000 / month
                </p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight sm:text-4xl">
                    ₦6,000,000
                  </span>
                  <span className="text-sm text-brand-200/70">collected / mo</span>
                </div>
                <div className="mt-5 rounded-xl bg-white/5 p-4 text-[13px] leading-relaxed text-brand-100/80">
                  After sureCova&apos;s 20%,{" "}
                  <span className="font-semibold text-white">₦4,800,000</span> splits
                  between your hospital and doctors at whatever percentages you
                  configure.
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Registration flow ──────────────────────────────── */}
      <section className="px-4 py-20 sm:py-24">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <div className="max-w-2xl">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
                Two ways to enrol
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
                A flow that fits{" "}
                <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                  your ward.
                </span>
              </h2>
            </div>

            <Stagger className="mt-12 grid gap-5 md:grid-cols-2" stagger={0.1}>
              {paths.map((p) => (
                <StaggerItem key={p.title}>
                  <div className="group h-full rounded-2xl border border-brand-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                      <HugeiconsIcon icon={p.icon} size={24} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-brand-950">{p.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-brand-950/60">
                      {p.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* ── Admin dashboard ────────────────────────────────── */}
      <section className="px-4 pb-24">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="mx-4 overflow-hidden rounded-[2rem] bg-brand-950 text-white sm:mx-10">
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-9 bg-brand-400" />
                  <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                    Admin dashboard
                  </span>
                </div>
                <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
                  Run it all from one place.
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brand-100/70">
                  Your hospital administration dashboard lives under your own
                  sureCova hospital subdomain — a secure home for enrolment,
                  patients, and staff.
                </p>
                <ul className="mt-6 space-y-3">
                  {adminFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-brand-100/85">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-300">
                        <HugeiconsIcon icon={ShieldUserIcon} size={13} strokeWidth={2} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dashboard mock */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-white">
                    <HugeiconsIcon icon={DashboardSquare01Icon} size={16} strokeWidth={2} />
                  </span>
                  <span className="text-sm font-semibold">hospital.surecova.com</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { k: "Enrolled", v: "1,284" },
                    { k: "Active", v: "1,102" },
                    { k: "Staff", v: "38" },
                  ].map((s) => (
                    <div key={s.k} className="rounded-xl bg-white/5 p-3">
                      <p className="text-[11px] text-brand-200/60">{s.k}</p>
                      <p className="mt-1 text-lg font-bold">{s.v}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 space-y-2">
                  {["Ada Nwosu · Active", "James Bell · Pending", "Mei Lin · Active"].map((r) => (
                    <div
                      key={r}
                      className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 text-xs"
                    >
                      <span className="text-brand-100/85">{r.split(" · ")[0]}</span>
                      <span className="text-brand-300">{r.split(" · ")[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
