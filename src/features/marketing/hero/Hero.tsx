import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import { AppleIcon, PlayStoreIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { heroContent, heroFeatureCards } from "./hero.content";
import { PhoneMockup } from "./PhoneMockup";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="home" className="bg-brand-950 px-4 pb-4 pt-[5.5rem] lg:pt-[5.25rem]">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        {/* Content zone: white text card + cards on the left, phone on the right */}
        <div className="relative">
          {/* Hero card — white surface holding the copy */}
          <div className="relative z-10 w-full overflow-hidden rounded-[1.6rem] bg-white px-5 pb-8 pt-6 shadow-sm shadow-black/5 sm:px-14 sm:pb-9 sm:pt-7 lg:min-h-[26rem] lg:pr-[34rem]">
            {/* Teal grid emerging from the bottom-left corner, fading into the white */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--brand-300) 1.5px, transparent 1.5px), linear-gradient(to bottom, var(--brand-300) 1.5px, transparent 1.5px)",
                backgroundSize: "30px 30px",
                backgroundPosition: "left bottom",
                maskImage:
                  "radial-gradient(75% 85% at 0% 100%, #000 0%, transparent 55%)",
                WebkitMaskImage:
                  "radial-gradient(75% 85% at 0% 100%, #000 0%, transparent 55%)",
              }}
            />

            {/* Soft teal gradient glow in the top-right corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                backgroundImage:
                  "radial-gradient(95% 105% at 100% 0%, var(--brand-300) 0%, transparent 68%)",
              }}
            />

            <Stagger className="relative z-10" stagger={0.1}>
              <StaggerItem>
                <h1 className="text-[2.6rem] font-bold leading-[1.03] tracking-tight text-brand-950 sm:text-[3.25rem] lg:text-[3.85rem]">
                  A{" "}
                  <span className="relative inline-block">
                    personal
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 12"
                      preserveAspectRatio="none"
                      fill="none"
                      className="absolute -bottom-2 left-0 h-3 w-full text-brand-400"
                    >
                      <path
                        d="M2 8c26-6 90-6 116-1"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  doctor
                  <br />
                  for every patient,
                  <br />
                  <span className="font-accent text-[1.1em] font-semibold leading-none text-brand-700">
                    anywhere on earth
                  </span>
                </h1>
              </StaggerItem>

              <StaggerItem className="mt-6">
                <p className="max-w-2xl text-base leading-relaxed text-brand-950/70">
                  sureCova connects you to a personal doctor.
                  <br />
                  Anywhere in the world.
                </p>
              </StaggerItem>

              <StaggerItem className="mt-7">
                <div className="grid max-w-[22rem] grid-cols-2 gap-2 sm:max-w-none sm:inline-grid sm:gap-3">
                  <StoreButton
                    href="#app-store"
                    icon={AppleIcon}
                    top="Coming soon on"
                    bottom="App Store"
                  />
                  <StoreButton
                    href="#google-play"
                    icon={PlayStoreIcon}
                    top="Coming soon on"
                    bottom="Google Play"
                  />
                </div>
              </StaggerItem>

              <StaggerItem className="mt-9">
                <div className="flex items-center gap-8">
                  {heroContent.stats.map((stat) => (
                    <div key={stat.label} className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold tracking-tight text-brand-950">
                        {stat.value}
                      </span>
                      <span className="text-xs font-medium text-brand-950/60">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </StaggerItem>
            </Stagger>
          </div>

          {/* Phone — BEFORE the cards on mobile; absolute on lg (over the hero card, out to the right) */}
          <Reveal
            className="mt-8 flex justify-center lg:absolute lg:right-10 lg:top-3 lg:z-20 lg:mt-0 lg:block"
            y={30}
            delay={0.2}
          >
            <PhoneMockup className="w-[92vw] max-w-[380px] sm:w-[420px] sm:max-w-[420px] lg:w-[430px] lg:max-w-[430px]" />
          </Reveal>

          {/* Three cards — bottom-left, separated by teal gaps */}
          <Stagger
            className="mt-8 grid gap-4 sm:grid-cols-3 lg:mt-4 lg:w-[62%]"
            stagger={0.1}
            delayChildren={0.15}
          >
            {heroFeatureCards.map((card) => (
              <StaggerItem key={card.title}>
                <div className="h-full rounded-2xl bg-white p-5 shadow-sm shadow-black/5 transition-shadow duration-300 hover:shadow-lg hover:shadow-brand-900/10">
                  <span
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-full",
                      card.tile
                    )}
                  >
                    <HugeiconsIcon icon={card.icon} size={20} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-brand-950">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-900/55">
                    {card.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

/** App-store style download button: platform logo + two-line label. */
function StoreButton({
  href,
  icon,
  top,
  bottom,
}: {
  href: string;
  icon: IconSvgElement;
  top: string;
  bottom: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full bg-brand-950 px-3 py-2.5 text-white transition-colors hover:bg-brand-900 sm:gap-3 sm:px-6"
    >
      <HugeiconsIcon icon={icon} size={24} strokeWidth={1.6} className="shrink-0" />
      <span className="flex min-w-0 flex-col text-left leading-none">
        <span className="text-[10px] font-medium text-white/70">{top}</span>
        <span className="-mt-0.5 text-[15px] font-semibold">{bottom}</span>
      </span>
    </a>
  );
}
