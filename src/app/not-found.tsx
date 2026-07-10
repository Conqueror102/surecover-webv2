import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/Icon";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Home01Icon,
  Search01Icon,
  StethoscopeIcon,
} from "@hugeicons/core-free-icons";

const routes = [
  {
    href: "/find-a-doctor",
    label: "Find a doctor",
    desc: "Search verified care",
    icon: Search01Icon,
  },
  {
    href: "/for-doctors",
    label: "For doctors",
    desc: "Join the network",
    icon: StethoscopeIcon,
  },
  {
    href: "/",
    label: "Homepage",
    desc: "Start again",
    icon: Home01Icon,
  },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#fbfdfc] text-brand-950">
      <Container className="flex min-h-screen flex-col">
        <header className="flex h-20 items-center justify-between border-b border-brand-100/80">
          <Logo />
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-100 bg-white px-4 text-sm font-medium text-brand-900 shadow-sm shadow-brand-950/5 hover:border-brand-200 hover:bg-brand-50"
          >
            <Icon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
            Home
          </Link>
        </header>

        <section className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-500">
              404 / route missing
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-none text-brand-950 sm:text-6xl lg:text-7xl">
              We lost this care path.
            </h1>
            <p className="mt-6 text-lg leading-8 text-brand-900/70">
              The page you opened is no longer available, but the main routes
              are still active and ready.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/" size="lg" className="shadow-xl shadow-brand-900/10">
                Return home
                <Icon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </Button>
              <Button href="/find-a-doctor" variant="secondary" size="lg">
                Find care
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-brand-100 bg-white shadow-2xl shadow-brand-950/10">
              <div className="flex items-center justify-between border-b border-brand-100 px-5 py-4">
                <div>
                  <p className="text-sm font-semibold text-brand-900">
                    Route monitor
                  </p>
                  <p className="text-xs text-brand-900/55">Status: not found</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon icon={Search01Icon} size={20} strokeWidth={2} />
                </div>
              </div>

              <div className="relative px-5 py-8 sm:px-8 sm:py-10">
                <div className="absolute inset-x-0 top-1/2 h-px bg-brand-100" />
                <svg
                  viewBox="0 0 720 260"
                  role="img"
                  aria-label="404 route line"
                  className="relative z-10 h-auto w-full"
                >
                  <path
                    d="M28 134 H86 L105 102 L132 176 L166 68 L198 134 H262"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-500"
                  />
                  <text
                    x="286"
                    y="164"
                    fill="currentColor"
                    className="text-[132px] font-semibold text-brand-950"
                  >
                    404
                  </text>
                  <path
                    d="M548 134 H591 L608 112 L630 154 L650 134 H692"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-500"
                  />
                </svg>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {routes.map((route) => (
                    <Link
                      key={route.href}
                      href={route.href}
                      className="group rounded-lg border border-brand-100 bg-[#fbfdfc] p-4 transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm shadow-brand-950/5">
                        <Icon icon={route.icon} size={18} strokeWidth={1.9} />
                      </span>
                      <span className="mt-4 block text-sm font-semibold text-brand-950">
                        {route.label}
                      </span>
                      <span className="mt-1 block text-sm text-brand-900/60">
                        {route.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
