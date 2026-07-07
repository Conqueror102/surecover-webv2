"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BloodPressureIcon,
  BloodIcon,
  Cardiogram01Icon,
  KidneysIcon,
  LungsIcon,
  TestTube01Icon,
  Brain01Icon,
  WeightScale01Icon,
  BoneIcon,
  LiverIcon,
  Brain02Icon,
  FemaleSymbolIcon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type Condition = { icon: IconSvgElement; title: string; desc: string };

const conditions: Condition[] = [
  { icon: BloodPressureIcon, title: "Hypertension", desc: "Ongoing BP monitoring, medication adjustments, and lifestyle guidance." },
  { icon: BloodIcon, title: "Diabetes", desc: "Glucose management, insulin review, HbA1c monitoring, and dietary coaching." },
  { icon: Cardiogram01Icon, title: "Heart Disease", desc: "Post-procedure follow-up, cardiac medication management, and symptom review." },
  { icon: KidneysIcon, title: "Kidney Disease", desc: "CKD monitoring, creatinine review, and medication & dietary guidance." },
  { icon: LungsIcon, title: "Asthma & Respiratory", desc: "Inhaler review, trigger management, and acute episode guidance." },
  { icon: TestTube01Icon, title: "Thyroid Disorders", desc: "TSH monitoring, Levothyroxine review, and symptom tracking." },
  { icon: Brain01Icon, title: "Mental Health", desc: "Psychology & psychiatry — discreet, continuous, judgment-free care." },
  { icon: WeightScale01Icon, title: "Nutrition & Weight", desc: "Medical-grade weight management, dietician-led plans, metabolic support." },
  { icon: BoneIcon, title: "Arthritis & Joints", desc: "Chronic pain relief, mobility guidance, and anti-inflammatory review." },
  { icon: LiverIcon, title: "Digestive Health", desc: "IBS, acid reflux, and gut conditions managed with diet and medication." },
  { icon: Brain02Icon, title: "Migraine & Neurology", desc: "Trigger tracking, preventive therapy, and ongoing medication review." },
  { icon: FemaleSymbolIcon, title: "Women's Health", desc: "PCOS, menopause, and hormonal care — continuous and discreet." },
];

// Collapsed view: 3 cards on mobile · 4 on tablet · 6 on laptop · 8 on desktop (2 rows).
function collapsedVisibility(i: number) {
  if (i < 3) return "";
  if (i === 3) return "hidden sm:block";
  if (i < 6) return "hidden lg:block";
  if (i < 8) return "hidden xl:block";
  return "hidden";
}

export function ManagesSection() {
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="manages" className="bg-white px-4 py-20 sm:py-24">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="px-5 sm:px-14">
          {/* Header */}
          <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
                What sureCova Manages
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
                Care for every
                <br />
                condition you{" "}
                <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                  carry.
                </span>
              </h2>
            </div>

            <div className="text-[15px] leading-relaxed text-brand-950/65">
              <p>
                sureCova is particularly powerful for patients managing long-term
                conditions like hypertension, diabetes, heart disease, kidney
                disease, asthma, thyroid disorders, and more.
              </p>
              <p className="mt-4">
                Our AI turns every consultation into structured medical records,
                surfaces trends across your health over time, and prepares your
                clinical history before your doctor sees you.
              </p>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
              >
                Read more
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </Reveal>

          {/* Condition grid */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:grid-cols-4">
            {conditions.map((c, i) => (
              <div
                key={c.title}
                className={cn(
                  "group h-full rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5",
                  !showAll && collapsedVisibility(i)
                )}
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                  <HugeiconsIcon icon={c.icon} size={24} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-base font-bold text-brand-950">
                  {c.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-brand-950/60">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>

          {/* See more / less */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:border-brand-300 hover:bg-brand-50"
            >
              {showAll ? "See less" : "See more conditions"}
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                size={17}
                strokeWidth={2.2}
                className={cn("transition-transform duration-300", showAll && "rotate-180")}
              />
            </button>
          </div>
        </div>
      </Container>

      {/* ── Read more modal ────────────────────────────────── */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-default bg-brand-950/50 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="manages-modal-title"
            className="relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-t-[1.5rem] bg-white p-6 shadow-2xl sm:max-w-lg sm:rounded-[1.5rem] sm:p-8"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-brand-950/50 transition-colors hover:bg-brand-50 hover:text-brand-950"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={2} />
            </button>

            <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
              What sureCova Manages
            </span>
            <h3
              id="manages-modal-title"
              className="mt-2 text-2xl font-bold tracking-tight text-brand-950"
            >
              More than a list of conditions.
            </h3>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-brand-950/70">
              <p>
                sureCova is particularly powerful for patients managing long-term
                conditions — but the scope doesn&apos;t stop there.
              </p>
              <p>
                Our AI turns every consultation into structured medical records,
                surfaces trends across your health over time, reviews laboratory and
                imaging results in context, prepares your complete clinical history
                before your doctor sees you, and intelligently flags when follow-up,
                monitoring, or preventive care is due.
              </p>
              <p>
                Beyond medical specialists, sureCova is home to psychologists,
                dieticians, nutritionists, and weight-loss specialists — because
                health is more than prescriptions.
              </p>
              <p className="font-medium text-brand-900">
                If it can be managed through conversation, history-taking, review of
                results, and a prescription — sureCova handles it.
              </p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
