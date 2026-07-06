"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Coins01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";

const PLATFORM_FEE = 0.15;
const fmt = (n: number) => "$" + Math.round(n).toLocaleString();

function SliderRow({
  icon,
  label,
  display,
  min,
  max,
  step,
  value,
  onChange,
}: {
  icon: typeof Coins01Icon;
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-brand-900">
          <HugeiconsIcon icon={icon} size={18} strokeWidth={1.9} className="text-brand-500" />
          {label}
        </span>
        <span className="text-base font-bold text-brand-950">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-brand-600"
      />
    </div>
  );
}

export function IncomeCalculator() {
  const [rate, setRate] = useState(25);
  const [subs, setSubs] = useState(120);

  const gross = rate * subs;
  const fee = gross * PLATFORM_FEE;
  const net = gross - fee;

  return (
    <section id="calculator" className="bg-brand-50 px-4 py-20 sm:py-24">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="grid gap-10 px-5 sm:px-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Copy */}
          <div>
            <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
              Income calculator
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
              See what your practice could{" "}
              <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                earn.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brand-950/65">
              You set the rate, you keep {Math.round((1 - PLATFORM_FEE) * 100)}%.
              Drag the sliders to estimate your recurring monthly income from a
              global subscriber base.
            </p>
            <p className="mt-6 text-xs text-brand-950/45">
              Estimates only. sureCova charges a {Math.round(PLATFORM_FEE * 100)}%
              platform fee; you set prices in your local currency and USD.
            </p>
          </div>

          {/* Calculator card */}
          <div className="rounded-[1.75rem] bg-white p-6 shadow-xl shadow-brand-900/5 ring-1 ring-brand-100 sm:p-8">
            <div className="space-y-7">
              <SliderRow
                icon={Coins01Icon}
                label="Monthly rate per patient"
                display={fmt(rate)}
                min={5}
                max={150}
                step={1}
                value={rate}
                onChange={setRate}
              />
              <SliderRow
                icon={UserGroupIcon}
                label="Active subscribers"
                display={subs.toLocaleString()}
                min={10}
                max={1000}
                step={10}
                value={subs}
                onChange={setSubs}
              />
            </div>

            {/* Result */}
            <div className="mt-8 overflow-hidden rounded-2xl bg-brand-950 p-6 text-white">
              <p className="text-xs font-medium uppercase tracking-wide text-brand-200/70">
                Your estimated monthly income
              </p>
              <p className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
                {fmt(net)}
              </p>
              <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
                <div className="flex items-center justify-between text-brand-100/80">
                  <span>Gross ({subs.toLocaleString()} × {fmt(rate)})</span>
                  <span className="font-medium text-white">{fmt(gross)}</span>
                </div>
                <div className="flex items-center justify-between text-brand-100/80">
                  <span>Platform fee ({Math.round(PLATFORM_FEE * 100)}%)</span>
                  <span className="font-medium text-brand-300">−{fmt(fee)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
