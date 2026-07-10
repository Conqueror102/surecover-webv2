"use client";

import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { FlagsMarquee } from "./FlagsMarquee";
import { motion } from "framer-motion";

type Node = {
  initials: string;
  name: string;
  role: "doctor" | "patient";
  /** Optional headshot in /public; falls back to initials when absent. */
  img?: string;
  /** Position within the hub area, in percent (0–100). */
  x: number;
  y: number;
};

// Doctors radiate from the left, patients from the right; the hub sits at 50/50.
const nodes: Node[] = [
  { initials: "AO", name: "Dr. Adaeze Okoro", role: "doctor", img: "/doc1.jpg", x: 26, y: 18 },
  { initials: "KM", name: "Dr. Kwame Mensah", role: "doctor", img: "/doc2.jpg", x: 12, y: 46 },
  { initials: "SB", name: "Dr. Sara Bello", role: "doctor", img: "/doc4.jpg", x: 22, y: 76 },
  { initials: "JA", name: "Dr. John Ade", role: "doctor", img: "/doc5.jpg", x: 40, y: 88 },
  { initials: "MG", name: "Maria Gomez", role: "patient", img: "/user1.jpg", x: 74, y: 18 },
  { initials: "TA", name: "Tunde Alabi", role: "patient", img: "/user2.jpg", x: 88, y: 46 },
  { initials: "LW", name: "Li Wei", role: "patient", img: "/user3.jpg", x: 78, y: 76 },
  { initials: "SK", name: "Sam Koch", role: "patient", img: "/user4.jpg", x: 60, y: 88 },
];

const CENTER = { x: 50, y: 50 };

/** Build a gently bowed path from the hub to a node (viewBox coordinates 0–100). */
function linkPath(x: number, y: number) {
  const mx = (CENTER.x + x) / 2;
  const my = (CENTER.y + y) / 2;
  const dx = x - CENTER.x;
  const dy = y - CENTER.y;
  const len = Math.hypot(dx, dy) || 1;
  const bow = 5;
  const ox = (-dy / len) * bow;
  const oy = (dx / len) * bow;
  return `M${CENTER.x} ${CENTER.y} Q ${mx + ox} ${my + oy} ${x} ${y}`;
}

export function CrossBorderSection() {
  return (
    <section className="overflow-hidden bg-white px-4 py-12 sm:py-16">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        {/* Header — inner padding matches the hero text (px-9 / sm:px-14) */}
        <Reveal className="grid gap-6 px-5 sm:px-14 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
              Get your doctor
            </span>
            <h2 className="mt-2 text-[1.9rem] font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-[2.2rem] lg:text-[2.6rem]">
              2 doctor system.
              <br />
              <span className="text-brand-500">Cross-Border care</span>
            </h2>
          </div>
          <div className="lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-brand-950/65 lg:ml-auto">
              You can now subscribe to a specialist anywhere in the world.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 lg:justify-end">
              <Button href="/find-a-doctor" size="md">
                Get your doctor
              </Button>
              <Button href="#how-it-works" variant="secondary" size="md">
                How it works
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Network hub */}
        <div className="relative mt-8 mx-auto w-full max-w-[900px] h-[360px] sm:h-[480px] lg:h-[560px]">
          {/* World map backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-contain bg-center bg-no-repeat opacity-70"
            style={{ backgroundImage: "url('/map.png')" }}
          />
          {/* Soft glow behind the hub */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-200/50 blur-3xl"
          />

          {/* Connecting lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="linkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--brand-400)" stopOpacity="0.15" />
                <stop offset="50%" stopColor="var(--brand-400)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--brand-400)" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            {nodes.map((node) => (
              <path
                key={node.name}
                d={linkPath(node.x, node.y)}
                fill="none"
                stroke="url(#linkGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {nodes.map((node, i) => (
              <motion.path
                key={`pulse-${node.name}`}
                d={linkPath(node.x, node.y)}
                fill="none"
                stroke="var(--brand-400)"
                strokeWidth="2.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                animate={{ pathLength: 0.15, pathOffset: 1, opacity: [0, 1, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.3,
                }}
              />
            ))}
          </svg>

          {/* Avatars */}
          {nodes.map((node) => (
            <div
              key={node.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              title={node.name}
            >
              <div
                className={cn(
                  "relative grid h-11 w-11 place-items-center overflow-hidden rounded-full text-xs font-semibold shadow-lg ring-[3px] ring-white sm:h-14 sm:w-14 sm:text-sm lg:h-16 lg:w-16 lg:ring-4",
                  node.role === "doctor"
                    ? "bg-brand-100 text-brand-800"
                    : "bg-brand-50 text-brand-600"
                )}
              >
                {node.img ? (
                  <Image
                    src={node.img}
                    alt={node.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                ) : (
                  node.initials
                )}
              </div>
            </div>
          ))}

          {/* Center hub — sureCova mark */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative grid h-24 w-24 place-items-center rounded-full">
              <span className="absolute inset-0 rounded-full bg-brand-200/40" />
              <span className="absolute inset-2 rounded-full bg-brand-100/70" />
              <div className="relative h-14 w-14 overflow-hidden rounded-full shadow-xl shadow-brand-900/30 ring-4 ring-white sm:h-16 sm:w-16">
                <Image
                  src="/logo.png"
                  alt="sureCova"
                  fill
                  sizes="384px"
                  className="object-cover scale-[1.25]"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Cross-border reach — two flag rows scrolling in opposite directions */}
      <div className="-mx-4 mt-12 sm:mt-14">
        <FlagsMarquee />
      </div>
    </section>
  );
}
