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
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";

type Condition = {
  icon: IconSvgElement;
  title: string;
  desc: string;
};

const conditions: Condition[] = [
  {
    icon: BloodPressureIcon,
    title: "Hypertension",
    desc: "Ongoing BP monitoring, medication adjustments, and lifestyle guidance.",
  },
  {
    icon: BloodIcon,
    title: "Diabetes",
    desc: "Glucose management, insulin review, HbA1c monitoring, and dietary coaching.",
  },
  {
    icon: Cardiogram01Icon,
    title: "Heart Disease",
    desc: "Post-procedure follow-up, cardiac medication management, and symptom review.",
  },
  {
    icon: KidneysIcon,
    title: "Kidney Disease",
    desc: "CKD monitoring, creatinine review, and medication & dietary guidance.",
  },
  {
    icon: LungsIcon,
    title: "Asthma & Respiratory",
    desc: "Inhaler review, trigger management, and acute episode guidance.",
  },
  {
    icon: TestTube01Icon,
    title: "Thyroid Disorders",
    desc: "TSH monitoring, Levothyroxine review, and symptom tracking.",
  },
  {
    icon: Brain01Icon,
    title: "Mental Health",
    desc: "Psychology & psychiatry — discreet, continuous, judgment-free care.",
  },
  {
    icon: WeightScale01Icon,
    title: "Nutrition & Weight",
    desc: "Medical-grade weight management, dietician-led plans, metabolic support.",
  },
  {
    icon: BoneIcon,
    title: "Arthritis & Joints",
    desc: "Chronic pain relief, mobility guidance, and anti-inflammatory review.",
  },
  {
    icon: LiverIcon,
    title: "Digestive Health",
    desc: "IBS, acid reflux, and gut conditions managed with diet and medication.",
  },
  {
    icon: Brain02Icon,
    title: "Migraine & Neurology",
    desc: "Trigger tracking, preventive therapy, and ongoing medication review.",
  },
  {
    icon: FemaleSymbolIcon,
    title: "Women's Health",
    desc: "PCOS, menopause, and hormonal care — continuous and discreet.",
  },
];

export function ManagesSection() {
  return (
    <section id="manages" className="bg-white px-4 py-20 sm:py-24">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="px-5 sm:px-14">
          {/* Header */}
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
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

            <div className="space-y-4 text-[15px] leading-relaxed text-brand-950/65">
              <p>
                sureCova is particularly powerful for patients managing long-term
                conditions — hypertension, diabetes, heart disease, kidney disease,
                asthma, thyroid disorders, and more.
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
          </div>

          {/* Condition grid */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:grid-cols-4">
            {conditions.map((c) => (
              <div
                key={c.title}
                className="group rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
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
        </div>
      </Container>
    </section>
  );
}
