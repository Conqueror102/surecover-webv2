import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  NewTwitterIcon,
  Linkedin01Icon,
  InstagramIcon,
  WhatsappIcon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Find a Doctor", href: "/find-a-doctor" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Get Started", href: "/get-started" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Providers",
    links: [
      { label: "For Doctors", href: "/for-doctors" },
      { label: "For Pharmacies", href: "/for-pharmacies" },
      { label: "For Hospitals", href: "/for-hospitals" },
      { label: "Apply as a Doctor", href: "/for-doctors" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "HIPAA", href: "/hipaa" },
      { label: "Prescription Policy", href: "/prescriptions" },
    ],
  },
];

const socials: { icon: IconSvgElement; href: string; label: string }[] = [
  { icon: NewTwitterIcon, href: "https://x.com", label: "X / Twitter" },
  { icon: Linkedin01Icon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { icon: WhatsappIcon, href: "https://wa.me/", label: "WhatsApp" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-white">
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-brand-700/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(90% 70% at 70% 0%, #000, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(90% 70% at 70% 0%, #000, transparent 75%)",
        }}
      />

      {/* EKG heartbeat divider */}
      <div className="relative h-12 w-full">
        <svg
          viewBox="0 0 1200 48"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M0 24 H360 l14 -14 l9 26 l13 -32 l10 20 h10 H760 l14 -14 l9 26 l13 -32 l10 20 h10 H1200"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 24 H360 l14 -14 l9 26 l13 -32 l10 20 h10 H760 l14 -14 l9 26 l13 -32 l10 20 h10 H1200"
            fill="none"
            stroke="var(--brand-400)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            strokeDasharray="90 1900"
            className="animate-ekg"
            style={{ filter: "drop-shadow(0 0 6px var(--brand-400))" }}
          />
        </svg>
      </div>

      <Container className="relative">
        {/* Links */}
        <div className="grid gap-10 pb-14 pt-8 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          {/* Brand column */}
          <div className="lg:pr-6">
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-100/60">
              A personal doctor for every patient — anywhere on earth. Verified,
              cross-border care built on a compliance-first prescription system.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-brand-100/70 transition-colors hover:border-brand-400/50 hover:bg-white/5 hover:text-white"
                >
                  <HugeiconsIcon icon={s.icon} size={18} strokeWidth={1.9} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-brand-100/70 transition-colors hover:text-white"
                    >
                      {link.label}
                      <HugeiconsIcon
                        icon={ArrowUpRight01Icon}
                        size={13}
                        strokeWidth={2}
                        className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-brand-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} sureCova · CareCova Limited, Nigeria</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
              All systems operational
            </span>
          </div>
        </div>
      </Container>

      {/* Giant peeking wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative select-none px-4"
      >
        <span className="block bg-gradient-to-b from-white/[0.07] to-brand-400/[0.04] bg-clip-text text-center font-heading text-[23vw] font-extrabold leading-[0.7] tracking-tighter text-transparent">
          sureCova
        </span>
      </div>
    </footer>
  );
}
