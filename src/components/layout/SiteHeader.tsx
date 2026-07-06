"use client";

import { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { cn } from "@/lib/utils";

/**
 * Fixed floating header. On scroll it shrinks its max-width (staying centered
 * via mx-auto) and lifts slightly, for a compact "condensed" pill.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-4 transition-[padding] duration-500 ease-out",
        scrolled ? "pt-2" : "pt-4"
      )}
    >
      <div
        className={cn(
          "mx-auto transition-[max-width] duration-500 ease-out",
          scrolled ? "max-w-5xl" : "max-w-[88rem]"
        )}
      >
        <Navbar scrolled={scrolled} />
      </div>
    </div>
  );
}
