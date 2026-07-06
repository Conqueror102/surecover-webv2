import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";

const faqs = [
  {
    q: "What is sureCova?",
    a: "sureCova connects you to a personal doctor anywhere in the world — a verified specialist who fits your exact condition. You subscribe monthly and they manage your care continuously.",
  },
  {
    q: "How does the two-doctor model work?",
    a: "Your personal doctor (anywhere in the world) recommends treatment. For cross-border care, a licensed local doctor in your country reviews and signs off instantly — so your prescription is legally valid where you live.",
  },
  {
    q: "Is my prescription valid where I live?",
    a: "Yes. Because a licensed local doctor authorizes it, your prescription is valid in your country and you can walk into any pharmacy to fill it — no questions asked.",
  },
  {
    q: "How much does it cost?",
    a: "Doctors set their own monthly rates — in local currency and USD. You see the price up front and subscribe directly, with no surprise bills. You can cancel anytime.",
  },
  {
    q: "What conditions can sureCova manage?",
    a: "Chronic conditions like hypertension, diabetes, heart and kidney disease, asthma and thyroid disorders — plus mental health, nutrition, and any non-emergency concern that can be managed through consultation and prescription.",
  },
  {
    q: "Can I keep my doctor if I move countries?",
    a: "Yes. Your subscription follows you, not the platform. Keep the same personal doctor across borders for true continuity of care.",
  },
  {
    q: "Is my health data secure?",
    a: "sureCova is HIPAA-compliant with a compliance-first prescription system, verified doctors, and secure, private handling of your records.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-white px-4 py-20 sm:py-24">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="grid gap-10 px-5 sm:px-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
              Questions,{" "}
              <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                answered.
              </span>
            </h2>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-brand-950/60">
              Can&apos;t find what you&apos;re looking for?{" "}
              <a
                href="mailto:hello@surecova.com"
                className="font-semibold text-brand-600 hover:text-brand-700"
              >
                Talk to our team.
              </a>
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-brand-100 bg-white px-5 py-1 transition-colors open:border-brand-200 open:bg-brand-50/40 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-brand-950 marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 group-open:rotate-180 group-open:bg-brand-500 group-open:text-white">
                    <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2.2} />
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-[14px] leading-relaxed text-brand-950/65">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
