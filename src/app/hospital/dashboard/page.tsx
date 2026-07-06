import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DashboardSquare01Icon,
  UserGroupIcon,
  StethoscopeIcon,
  Invoice01Icon,
  Settings01Icon,
  Notification01Icon,
  Search01Icon,
  Logout01Icon,
  Coins01Icon,
  Analytics01Icon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export const metadata: Metadata = {
  title: "Hospital Dashboard | sureCova",
};

const nav: { icon: IconSvgElement; label: string; active?: boolean }[] = [
  { icon: DashboardSquare01Icon, label: "Overview", active: true },
  { icon: UserGroupIcon, label: "Patients" },
  { icon: StethoscopeIcon, label: "Doctors" },
  { icon: Invoice01Icon, label: "Billing" },
  { icon: Settings01Icon, label: "Settings" },
];

const stats = [
  { icon: UserGroupIcon, label: "Enrolled patients", value: "1,284", delta: "+8.2%" },
  { icon: Analytics01Icon, label: "Active subscriptions", value: "1,102", delta: "+5.1%" },
  { icon: Coins01Icon, label: "Monthly revenue", value: "₦480,000", delta: "+12.4%" },
  { icon: StethoscopeIcon, label: "Staff", value: "38", delta: "+2" },
];

const revenue = [42, 55, 48, 63, 59, 72, 68, 81, 77, 88, 84, 96];

const patients = [
  { name: "Ada Nwosu", condition: "Hypertension", doctor: "Dr. Okoro", status: "Active" },
  { name: "James Bell", condition: "Diabetes", doctor: "Dr. Mensah", status: "Pending" },
  { name: "Mei Lin", condition: "Asthma", doctor: "Dr. Li Wei", status: "Active" },
  { name: "Kofi Asante", condition: "CKD", doctor: "Dr. Alabi", status: "Active" },
  { name: "Sara Bello", condition: "Thyroid", doctor: "Dr. Koch", status: "Paused" },
  { name: "Tunde Ade", condition: "Weight mgmt", doctor: "Dr. Bello", status: "Active" },
];

const statusStyles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600",
  Pending: "bg-amber-50 text-amber-600",
  Paused: "bg-brand-50 text-brand-600",
};

export default function HospitalDashboardPage() {
  return (
    <div className="min-h-screen bg-brand-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-brand-100 bg-white lg:flex">
        <div className="flex items-center gap-2 border-b border-brand-100 px-5 py-4">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-950 text-white">
            <HugeiconsIcon icon={DashboardSquare01Icon} size={18} strokeWidth={2} />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-brand-950">St. Mary&apos;s</p>
            <p className="text-[11px] text-brand-950/45">hospital.surecova.com</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {nav.map((n) => (
            <button
              key={n.label}
              type="button"
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                n.active
                  ? "bg-brand-950 text-white"
                  : "text-brand-950/60 hover:bg-brand-50 hover:text-brand-950"
              }`}
            >
              <HugeiconsIcon icon={n.icon} size={19} strokeWidth={1.9} />
              {n.label}
            </button>
          ))}
        </nav>

        <div className="border-t border-brand-100 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-950/60 transition-colors hover:bg-brand-50 hover:text-brand-950"
          >
            <HugeiconsIcon icon={Logout01Icon} size={19} strokeWidth={1.9} />
            Sign out
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-brand-100 bg-white/90 px-5 py-3.5 backdrop-blur sm:px-8">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-brand-950">Overview</h1>
            <p className="hidden text-xs text-brand-950/50 sm:block">
              Welcome back — here&apos;s your hospital at a glance.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-950/40">
                <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.9} />
              </span>
              <input
                placeholder="Search patients…"
                className="w-56 rounded-full border border-brand-100 bg-brand-50 py-2 pl-9 pr-3 text-sm text-brand-950 placeholder:text-brand-950/40 focus:border-brand-400 focus:outline-none"
              />
            </div>
            <button className="grid h-9 w-9 place-items-center rounded-full border border-brand-100 text-brand-950/60 hover:bg-brand-50">
              <HugeiconsIcon icon={Notification01Icon} size={18} strokeWidth={1.9} />
            </button>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-800">
              SM
            </span>
          </div>
        </header>

        <main className="px-5 py-6 sm:px-8 sm:py-8">
          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-brand-100 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <HugeiconsIcon icon={s.icon} size={20} strokeWidth={1.9} />
                  </span>
                  <span className="text-xs font-semibold text-emerald-600">{s.delta}</span>
                </div>
                <p className="mt-4 text-2xl font-bold tracking-tight text-brand-950">
                  {s.value}
                </p>
                <p className="text-xs text-brand-950/50">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {/* Revenue chart */}
            <div className="rounded-2xl border border-brand-100 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-brand-950">Revenue</h2>
                  <p className="text-xs text-brand-950/50">Last 12 months</p>
                </div>
                <button className="text-brand-950/40 hover:text-brand-950">
                  <HugeiconsIcon icon={MoreHorizontalIcon} size={20} strokeWidth={2} />
                </button>
              </div>
              <div className="mt-6 flex h-44 items-end gap-2">
                {revenue.map((v, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-md bg-brand-500/85 transition-all hover:bg-brand-600"
                      style={{ height: `${v}%` }}
                    />
                    <span className="text-[9px] text-brand-950/40">
                      {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Enrolment split */}
            <div className="rounded-2xl border border-brand-100 bg-white p-6">
              <h2 className="text-base font-bold text-brand-950">Care split</h2>
              <p className="text-xs text-brand-950/50">By condition group</p>
              <ul className="mt-5 space-y-4">
                {[
                  { label: "Cardio & BP", pct: 34, color: "bg-brand-500" },
                  { label: "Diabetes & endocrine", pct: 28, color: "bg-brand-700" },
                  { label: "Respiratory", pct: 20, color: "bg-brand-400" },
                  { label: "Other", pct: 18, color: "bg-brand-300" },
                ].map((c) => (
                  <li key={c.label}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-brand-950">{c.label}</span>
                      <span className="text-brand-950/50">{c.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-brand-100">
                      <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Patients table */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-brand-100 bg-white">
            <div className="flex items-center justify-between px-6 py-4">
              <h2 className="text-base font-bold text-brand-950">Recent patients</h2>
              <button className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                View all
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-y border-brand-100 bg-brand-50/50 text-xs uppercase tracking-wide text-brand-950/45">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Patient</th>
                    <th className="px-6 py-3 font-semibold">Condition</th>
                    <th className="px-6 py-3 font-semibold">Doctor</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100">
                  {patients.map((p) => (
                    <tr key={p.name} className="hover:bg-brand-50/50">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-800">
                            {p.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                          <span className="font-medium text-brand-950">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-brand-950/65">{p.condition}</td>
                      <td className="px-6 py-3.5 text-brand-950/65">{p.doctor}</td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[p.status]}`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
