"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Menu01Icon,
  Cancel01Icon,
  ArrowDown01Icon,
  StethoscopeIcon,
  HospitalLocationIcon,
  MedicineBottle01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const menuIcons: Record<string, IconSvgElement> = {
  "/for-doctors": StethoscopeIcon,
  "/for-pharmacies": MedicineBottle01Icon,
  "/for-hospitals": HospitalLocationIcon,
};

/**
 * Floating top navigation — a white pill bar that sits on the teal canvas.
 * Scroll links (Home/About/Contact) + a "Solutions" dropdown, auth actions,
 * and a working mobile menu.
 */
export function Navbar({ scrolled = false }: { scrolled?: boolean }) {
  const [open, setOpen] = useState(false);
  const menu = siteConfig.navMenu;

  return (
    <div className="relative z-50">
      <header
        className={cn(
          "grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-full border border-brand-100 bg-white px-4 py-2 transition-shadow duration-500 sm:px-6 lg:grid-cols-[1fr_auto_1fr]",
          scrolled ? "shadow-lg shadow-black/10" : "shadow-sm shadow-black/5"
        )}
      >
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center justify-self-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-brand-900/70 transition-colors hover:text-brand-950"
            >
              {item.label}
            </Link>
          ))}

          {/* Solutions dropdown (hover / focus) */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-brand-900/70 transition-colors group-hover:text-brand-950"
            >
              {menu.label}
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                size={14}
                strokeWidth={2.2}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </button>

            <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white p-2 shadow-xl shadow-black/10">
                {menu.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                      <HugeiconsIcon
                        icon={menuIcons[item.href] ?? UserIcon}
                        size={18}
                        strokeWidth={1.9}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-brand-950">
                        {item.label}
                      </span>
                      <span className="block text-xs leading-snug text-brand-950/55">
                        {item.desc}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <Button
            href="/login"
            variant="secondary"
            size="sm"
            className="hidden bg-transparent sm:inline-flex"
          >
            Sign in
          </Button>
          <Button
            href={siteConfig.ctas.getStarted.href}
            size="sm"
            className="hidden sm:inline-flex"
          >
            {siteConfig.ctas.getStarted.label}
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-brand-200 text-brand-900 transition-colors hover:bg-brand-50 lg:hidden"
          >
            <HugeiconsIcon
              icon={open ? Cancel01Icon : Menu01Icon}
              size={20}
              strokeWidth={1.8}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border border-brand-100 bg-white p-3 shadow-xl shadow-black/10 lg:hidden">
          <nav className="flex flex-col">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-[15px] font-medium text-brand-900 transition-colors hover:bg-brand-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-2 border-t border-brand-100 pt-2">
            <p className="px-4 pb-1 text-xs font-semibold uppercase tracking-wide text-brand-950/40">
              {menu.label}
            </p>
            {menu.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-[15px] font-medium text-brand-900 transition-colors hover:bg-brand-50"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <HugeiconsIcon
                    icon={menuIcons[item.href] ?? UserIcon}
                    size={16}
                    strokeWidth={1.9}
                  />
                </span>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-2 flex flex-col gap-2 border-t border-brand-100 pt-3">
            <Button
              href="/login"
              variant="secondary"
              size="md"
              className="w-full justify-center bg-transparent"
              onClick={() => setOpen(false)}
            >
              Sign in
            </Button>
            <Button
              href={siteConfig.ctas.getStarted.href}
              size="md"
              className="w-full justify-center"
              onClick={() => setOpen(false)}
            >
              {siteConfig.ctas.getStarted.label}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
