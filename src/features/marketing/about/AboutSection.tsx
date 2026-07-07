import { HugeiconsIcon } from "@hugeicons/react";
import {
  GlobalIcon,
  SecurityCheckIcon,
  InfinityIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const principles: { icon: IconSvgElement; title: string; desc: string }[] = [
  {
    icon: GlobalIcon,
    title: "Infrastructure, not supply",
    desc: "The barrier was never a shortage of doctors — it's geography, licenses, borders, and prescription law.",
  },
  {
    icon: SecurityCheckIcon,
    title: "Compliance-first",
    desc: "A prescription system that makes cross-border care legally valid, everywhere it's used.",
  },
  {
    icon: InfinityIcon,
    title: "Built for continuity",
    desc: "A subscription model that gives both patients and doctors what they actually want.",
  },
];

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
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-brand-400" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-300">
              About sureCova
            </span>
          </div>
          <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Built by a doctor,
            <br />
            for every{" "}
            <span className="font-accent text-[1.1em] font-semibold text-brand-400">
              patient.
            </span>
          </h2>
        </Reveal>

        {/* Body: mission text + principle cards */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Mission text */}
          <Reveal delay={0.1}>
            <p className="text-xl font-medium leading-relaxed text-white sm:text-2xl">
              sureCova believes there are enough doctors in the world to give every
              chronic patient access to a personal doctor. The barrier isn&apos;t
              supply. It&apos;s infrastructure: geography, licenses, borders and
              prescription law.
            </p>

            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-brand-100/75">
              <p>
                We built the infrastructure layer that removes those barriers with a
                compliance-first prescription system that makes cross-border care
                legally valid, and a subscription model that gives both patients and
                doctors what they actually want:{" "}
                <span className="font-semibold text-brand-300">continuity.</span>
              </p>
              <p>
                We started with chronic care patients in developing markets and the
                diaspora communities connected to them because that&apos;s where the
                gap is largest. But the platform was built to scale to every patient,
                everywhere.
              </p>
            </div>
          </Reveal>

          {/* Principle cards (replaces the founder photo) */}
          <Stagger className="flex flex-col gap-4" stagger={0.1} delayChildren={0.15}>
            {principles.map((p) => (
              <StaggerItem key={p.title}>
                <div className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/[0.07]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-300 transition-transform duration-300 group-hover:scale-110">
                    <HugeiconsIcon icon={p.icon} size={22} strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{p.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-brand-100/65">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
