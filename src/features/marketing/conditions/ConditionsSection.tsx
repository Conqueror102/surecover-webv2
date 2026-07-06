import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const points = [
  "Built for long-term conditions — hypertension, diabetes, heart disease, kidney disease, asthma, thyroid disorders, and more.",
  "But the scope doesn't stop there — far beyond chronic care alone.",
  "Any non-emergency health concern you bring to your doctor, they can address.",
  "A specialist matched to your exact condition — not just the closest available option.",
];

export function ConditionsSection() {
  return (
    <section className="bg-white px-4 py-16 sm:py-20">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="grid gap-12 px-5 sm:px-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          {/* Left: copy */}
          <div>
            <h2 className="text-[1.75rem] font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-[2.1rem] lg:text-[2.4rem]">
              Built for chronic conditions —
              <br />
              and every concern{" "}
              <span className="font-accent text-[1.15em] font-semibold text-brand-500">
                in between
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-950/65">
              You now have access to the world&apos;s doctors. Not just in your
              country. For the first time, you can subscribe to a specialist
              anywhere in the world who is the right fit for your exact condition —
              not just the closest available option.
            </p>

            <ul className="mt-8 space-y-4">
              {points.map((point) => (
                <li key={point} className="flex gap-3">
                  <HugeiconsIcon
                    icon={CheckmarkCircle01Icon}
                    size={22}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-brand-500"
                  />
                  <span className="text-[15px] leading-relaxed text-brand-950/70">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="/find-a-doctor" size="lg">
                Read More
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15">
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2.2} />
                </span>
              </Button>
            </div>
          </div>

          {/* Right: ONE image revealed through a shaped mask (rounded-rect clip-path) */}
          <div className="w-full">
            <svg
              viewBox="0 0 440 520"
              preserveAspectRatio="xMidYMid meet"
              className="h-auto w-full"
              role="img"
              aria-label="sureCova doctors caring for patients worldwide"
            >
              <defs>
                <clipPath id="conditionsImageClip">
                  {/* top wide */}
                  <rect x="0" y="0" width="440" height="238" rx="30" />
                  {/* mid-left tab */}
                  <rect x="0" y="262" width="196" height="120" rx="26" />
                  {/* bottom-left */}
                  <rect x="0" y="406" width="196" height="114" rx="26" />
                  {/* large bottom-right */}
                  <rect x="218" y="262" width="222" height="258" rx="30" />
                </clipPath>
              </defs>
              <image
                href="/doc1.jpg"
                x="0"
                y="0"
                width="440"
                height="520"
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#conditionsImageClip)"
              />
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}
