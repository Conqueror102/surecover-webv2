import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkBadge01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-brand-950 px-4 py-20 text-white sm:py-28"
    >
      {/* Atmosphere: radial glow + faint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand-700/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(80% 80% at 30% 100%, #000 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(80% 80% at 30% 100%, #000 0%, transparent 70%)",
        }}
      />

      <Container className="relative">
        {/* Eyebrow */}
        <div className="flex items-center gap-3">
          <span className="h-px w-9 bg-brand-400" />
          <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-300">
            About sureCova
          </span>
        </div>

        {/* Heading */}
        <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
          Built by a doctor,
          <br />
          for every{" "}
          <span className="font-accent text-[1.1em] font-semibold text-brand-400">
            patient.
          </span>
        </h2>

        {/* Body: founder card + mission text */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-stretch lg:gap-16">
          {/* Founder card */}
          <figure className="relative overflow-hidden rounded-[2rem] bg-brand-900 ring-1 ring-white/10">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="/doc5.jpg"
                alt="Dr. Henry N., Co-Founder & CEO of sureCova"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              {/* gradient scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/30 to-transparent" />
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <div>
                <p className="text-lg font-semibold text-white">Dr. Henry N.</p>
                <p className="mt-0.5 text-sm text-brand-200">
                  Co-Founder &amp; CEO
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
                <HugeiconsIcon
                  icon={CheckmarkBadge01Icon}
                  size={14}
                  strokeWidth={2}
                  className="text-brand-300"
                />
                Verified doctor
              </span>
            </figcaption>
          </figure>

          {/* Mission text */}
          <div className="flex flex-col justify-center">
            <p className="text-xl font-medium leading-relaxed text-white sm:text-2xl">
              sureCova believes there are enough doctors in the world to give every
              chronic patient access to a personal doctor. The barrier isn&apos;t
              supply — it&apos;s infrastructure. Geography. Licenses. Borders and
              prescription laws.
            </p>

            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-brand-100/75">
              <p>
                sureCova is the infrastructure layer that removes those barriers. A
                compliance-first prescription system that makes cross-border care
                legally valid. A subscription model that gives both patients and
                doctors what they actually want:{" "}
                <span className="font-semibold text-brand-300">continuity.</span>
              </p>
              <p>
                We started with chronic care patients in developing markets and the
                diaspora communities connected to them. That&apos;s where the gap is
                largest — but this platform was built to scale to every patient,
                everywhere.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
