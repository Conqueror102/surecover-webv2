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
    value: "Chat with us on WhatsApp →",
    href: "https://wa.me/",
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

          {/* Right: form card */}
          <Reveal className="rounded-[2rem] bg-brand-50 p-6 sm:p-9" delay={0.1}>
            <form className="space-y-5">
              {fields.map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="mb-2 block text-sm font-medium text-brand-950"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-[15px] text-brand-950 placeholder:text-brand-950/35 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-brand-950"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Write your message here"
                  className="w-full resize-none rounded-xl border border-brand-100 bg-white px-4 py-3 text-[15px] text-brand-950 placeholder:text-brand-950/35 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Send Message
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
