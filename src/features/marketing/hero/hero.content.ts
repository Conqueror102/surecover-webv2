import {
  DollarCircleIcon,
  SecurityCheckIcon,
  ThumbsUpIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

/** Copy + data for the hero section (adapted from the sureCova content doc). */
export const heroContent = {
  eyebrow: "Chronic Care Platform",
  // Headline is split so one phrase can render in the accent (Caveat) font.
  headline: {
    lead: "A personal doctor for every patient,",
    accent: "anywhere on earth",
  },
  subtitle:
    "sureCova connects you to a specialist who fits your exact condition — not just the closest available option. One personal doctor, verified and cross-border, managing your care for good.",
  stats: [
    { value: "50+", label: "Countries served" },
    { value: "4.9", label: "Avg. patient rating" },
  ],
} as const;

type FeatureCard = {
  icon: IconSvgElement;
  title: string;
  description: string;
  /** Tailwind classes for the icon tile (bg + text), varied per card. */
  tile: string;
};

/** The three trust cards that sit at the base of the hero block. */
export const heroFeatureCards: FeatureCard[] = [
  {
    icon: DollarCircleIcon,
    title: "Fair, upfront pricing",
    description: "Doctors set clear monthly rates. No surprise bills, ever.",
    tile: "bg-brand-500 text-white",
  },
  {
    icon: SecurityCheckIcon,
    title: "HIPAA compliant",
    description: "Verified doctors and a legal, secure prescription system.",
    tile: "bg-brand-800 text-white",
  },
  {
    icon: ThumbsUpIcon,
    title: "Simple by design",
    description: "Pick a doctor, subscribe, and get care — in minutes.",
    tile: "bg-brand-300 text-brand-950",
  },
];
