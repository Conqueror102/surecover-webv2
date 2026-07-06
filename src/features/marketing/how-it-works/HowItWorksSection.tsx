import { HugeiconsIcon } from "@hugeicons/react";
import {
  SecurityCheckIcon,
  StethoscopeIcon,
  File01Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Step = {
  num: string;
  title: string;
  desc: string;
  /** CSS background (dark-teal gradient mesh + texture) poured into the numeral. */
  fill: string;
};

const steps: Step[] = [
  {
    num: "01",
    title: "Pick your doctor",
    desc: "Anywhere in the world — the one who is right for your condition. They become your personal doctor and manage your care.",
    fill: "radial-gradient(circle at 22% 18%, #2f958e 0%, transparent 42%), radial-gradient(circle at 82% 72%, #257e78 0%, transparent 45%), repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1.5px, transparent 1.5px, transparent 15px), linear-gradient(150deg, #0d3b3a 0%, #062725 100%)",
  },
  {
    num: "02",
    title: "They prescribe. A local doctor authorizes",
    desc: "Your personal doctor recommends treatment. A licensed local doctor in your country reviews and signs off instantly.",
    fill: "radial-gradient(circle at 78% 22%, #52b0a9 0%, transparent 40%), radial-gradient(circle at 18% 82%, #1c6763 0%, transparent 48%), repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1.5px, transparent 1.5px, transparent 15px), linear-gradient(150deg, #14514e 0%, #062725 100%)",
  },
  {
    num: "03",
    title: "Walk into any pharmacy",
    desc: "Your prescription is valid where you live. Fill it at any pharmacy near you — no questions asked.",
    fill: "radial-gradient(circle at 50% 12%, #2f958e 0%, transparent 44%), radial-gradient(circle at 28% 88%, #257e78 0%, transparent 46%), repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1.5px, transparent 1.5px, transparent 18px), linear-gradient(150deg, #0d3b3a 0%, #041d1c 100%)",
  },
];

const badges: { icon: IconSvgElement; label: string }[] = [
  { icon: SecurityCheckIcon, label: "HIPAA Compliant" },
  { icon: StethoscopeIcon, label: "Verified Doctors" },
  { icon: File01Icon, label: "Legal Prescription System" },
  { icon: Wallet01Icon, label: "Paystack · Flutterwave" },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-brand-50 px-4 py-16 sm:py-20">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="px-5 sm:px-14">
          {/* Intro */}
          <div className="max-w-xl">
            <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
              Our two doctor model
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
              How it{" "}
              <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                works
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-brand-950/65">
              For the first time, you can subscribe to a specialist anywhere in the
              world who is the right fit for your exact condition — not just the
              closest available option.
            </p>
          </div>

          {/* Alternating rows: text ↔ image-filled number */}
          <div className="mt-16 space-y-14 lg:mt-20 lg:space-y-6">
            {steps.map((step, i) => {
              const numberFirst = i % 2 === 1;
              return (
                <div
                  key={step.num}
                  className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16"
                >
                  {/* Big number filled with an image */}
                  <div
                    className={cn(
                      "flex justify-center",
                      numberFirst
                        ? "lg:order-1 lg:justify-start"
                        : "lg:order-2 lg:justify-end"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="select-none font-heading text-[7rem] font-extrabold leading-none tracking-tighter sm:text-[9.5rem] lg:text-[13rem]"
                      style={{
                        backgroundImage: step.fill,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                        WebkitTextFillColor: "transparent",
                        filter: "drop-shadow(0 14px 18px rgba(15,59,58,0.22))",
                      }}
                    >
                      {step.num}
                    </span>
                  </div>

                  {/* Text */}
                  <div
                    className={cn(
                      "text-center lg:text-left",
                      numberFirst ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    <h3 className="text-2xl font-bold tracking-tight text-brand-950 sm:text-[1.75rem]">
                      {step.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-brand-950/60 lg:mx-0">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap items-center gap-3">
            {badges.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-4 py-2 text-[13px] font-medium text-brand-900 shadow-sm"
              >
                <HugeiconsIcon
                  icon={badge.icon}
                  size={16}
                  strokeWidth={1.9}
                  className="text-brand-500"
                />
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
