import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  MedicineBottle01Icon,
  StethoscopeIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const roles: {
  title: string;
  eyebrow: string;
  desc: string;
  href: string;
  icon: IconSvgElement;
  bullets: string[];
}[] = [
  {
    title: "Doctors",
    eyebrow: "Clinical partners",
    desc: "Join the early access list for personal doctor and prescribing doctor roles.",
    href: "/waitlist?role=doctor",
    icon: StethoscopeIcon,
    bullets: ["Flexible availability", "Cross-border care", "Chronic care focus"],
  },
  {
    title: "Pharmacists",
    eyebrow: "Pharmacy partners",
    desc: "Join the waitlist for referral and fulfillment partnerships.",
    href: "/waitlist?role=pharmacist",
    icon: MedicineBottle01Icon,
    bullets: ["Referral program", "Fulfillment partner", "Recurring commission"],
  },
];

export function WaitlistSection() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:py-20">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-brand-950 px-5 py-8 text-white sm:px-10 sm:py-10 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "36px 36px",
              maskImage:
                "radial-gradient(80% 95% at 80% 20%, #000 0%, transparent 68%)",
              WebkitMaskImage:
                "radial-gradient(80% 95% at 80% 20%, #000 0%, transparent 68%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-brand-400/25 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-white/12 bg-white/7 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-200">
                Provider waitlist
              </span>
              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.15rem]">
                Join the network before your city opens.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-brand-100/70">
                Doctors and pharmacists can reserve a place now. Pick your role,
                answer the essentials, and full onboarding happens later in the app.
              </p>

              <Link
                href="/waitlist"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-100"
              >
                Choose your role
                <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={2.1} />
              </Link>
            </Reveal>

            <Stagger className="grid gap-4 md:grid-cols-2" stagger={0.1} delayChildren={0.1}>
              {roles.map((role) => (
                <StaggerItem key={role.title}>
                  <Link
                    href={role.href}
                    className="group block h-full rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-300/45 hover:bg-white/[0.09]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-400 text-brand-950 transition-transform duration-300 group-hover:scale-105">
                        <HugeiconsIcon icon={role.icon} size={24} strokeWidth={1.8} />
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-200">
                        Join
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={15}
                          strokeWidth={2.2}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>

                    <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.15em] text-brand-300">
                      {role.eyebrow}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-white">{role.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-brand-100/68">
                      {role.desc}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {role.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2 text-[13px] font-medium text-brand-100/75"
                        >
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10 text-brand-300">
                            <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.4} />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}
