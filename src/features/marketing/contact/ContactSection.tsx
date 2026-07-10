import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  StethoscopeIcon,
  CustomerSupportIcon,
  WhatsappIcon,
  Certificate01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

type Contact = {
  icon: IconSvgElement;
  label: string;
  value: string;
  href?: string;
};

const contacts: Contact[] = [
  {
    icon: Mail01Icon,
    label: "Email — General",
    value: "hello@surecova.com",
    href: "mailto:hello@surecova.com",
  },
  {
    icon: StethoscopeIcon,
    label: "Email — Doctors",
    value: "doctors@surecova.com",
    href: "mailto:doctors@surecova.com",
  },
  {
    icon: CustomerSupportIcon,
    label: "Patient Support",
    value: "support@surecova.com",
    href: "mailto:support@surecova.com",
  },
  {
    icon: WhatsappIcon,
    label: "WhatsApp — Fastest response",
    value: "09030095542 →",
    href: "https://wa.me/2349030095542",
  },
  {
    icon: Certificate01Icon,
    label: "Registered",
    value: "CareCova Limited · Nigeria",
  },
];

const fields = [
  { id: "name", label: "Full Name", type: "text", placeholder: "Enter your full name" },
  {
    id: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter your email address",
  },
  {
    id: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Enter your phone number",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="bg-white px-4 py-20 sm:py-24">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="grid gap-12 px-5 sm:px-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
          {/* Left: heading + contact details */}
          <Reveal>
            <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
              Contact Us
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-brand-950 sm:text-4xl lg:text-[3rem]">
              We&apos;re here
              <br />
              when you{" "}
              <span className="font-accent text-[1.1em] font-semibold text-brand-500">
                need us.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-brand-950/65">
              Whether you&apos;re a patient with a question, a doctor considering
              joining, a pharmacist, or a hospital looking to partner — reach out and
              we&apos;ll respond within 24 hours.
            </p>

            <ul className="mt-9 space-y-5">
              {contacts.map((c) => (
                <li key={c.label} className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <HugeiconsIcon icon={c.icon} size={18} strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-brand-950/45">
                      {c.label}
                    </p>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="text-[15px] font-semibold text-brand-950 transition-colors hover:text-brand-500"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-[15px] font-semibold text-brand-950">
                        {c.value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right: Direct Mail CTA */}
          <Reveal className="flex flex-col items-center justify-center rounded-[2rem] bg-brand-950 p-8 text-center text-white sm:p-12" delay={0.1}>
            <div className="grid h-20 w-20 place-items-center rounded-full bg-brand-800/40 ring-8 ring-brand-800/20">
              <HugeiconsIcon icon={Mail01Icon} size={36} className="text-brand-300" strokeWidth={1.5} />
            </div>
            <h3 className="mt-8 text-2xl font-bold tracking-tight sm:text-3xl">
              Drop us a line
            </h3>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-brand-100/70">
              Skip the forms. Click below to open your preferred email client and send us a direct message at <span className="font-semibold text-white">hello@surecova.com</span>.
            </p>
            <div className="mt-10 w-full sm:w-auto">
              <a
                href="mailto:hello@surecova.com"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-[15px] font-semibold text-white shadow-xl shadow-brand-500/20 transition-all hover:bg-brand-400 hover:shadow-brand-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-950 sm:w-auto"
              >
                Send Email Now
                <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={2} />
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
