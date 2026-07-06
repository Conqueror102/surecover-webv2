/**
 * Central site configuration — brand, navigation, and contact details.
 * Keep copy/links here so they stay consistent across the app and are easy to update.
 */
export const siteConfig = {
  name: "sureCova",
  tagline: "Chronic Care Platform",
  description:
    "A personal doctor for every patient — anywhere on earth. sureCova connects you to a specialist who fits your exact condition.",
  url: "https://surecova.com",
  contact: {
    doctors: "doctors@surecova.com",
  },
  // Primary nav (home-page anchors are absolute so they work from any page)
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],
  // Dropdown menu grouping the audience pages
  navMenu: {
    label: "Solutions",
    items: [
      {
        label: "For Doctors",
        href: "/for-doctors",
        desc: "Build a global practice on your own schedule.",
      },
      {
        label: "For Pharmacies",
        href: "/for-pharmacies",
        desc: "Refer patients and earn monthly commission.",
      },
      {
        label: "For Hospitals",
        href: "/for-hospitals",
        desc: "Register and manage patients at scale.",
      },
    ],
  },
  ctas: {
    getStarted: { label: "Get Started", href: "/login" },
    getDoctor: { label: "Get your doctor", href: "/find-a-doctor" },
    howItWorks: { label: "How it works", href: "#how-it-works" },
  },
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
