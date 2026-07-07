/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import type { Doctor } from "./doctors";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Link
      href={`/find-a-doctor/${doctor.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
    >
      {/* Photo */}
      <div className="relative aspect-[5/4] w-full overflow-hidden">
        <Image
          src={doctor.img}
          alt={doctor.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        {/* Rate badge — top-left */}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-brand-950 shadow-sm backdrop-blur">
          ${doctor.rate}
          <span className="text-xs font-medium text-brand-950/50"> /mo</span>
        </span>
        {/* Availability — top-right */}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-brand-900 shadow-sm backdrop-blur">
          <span
            className={
              doctor.online
                ? "h-1.5 w-1.5 rounded-full bg-emerald-500"
                : "h-1.5 w-1.5 rounded-full bg-amber-400"
            }
          />
          {doctor.online ? "Online" : "Replies < 2h"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          <h3 className="min-w-0 flex-1 truncate text-base font-bold text-brand-950">
            {doctor.name}
          </h3>
          <span className="flex items-center gap-1 text-sm">
            <svg viewBox="0 0 20 20" className="h-4 w-4 text-amber-400" fill="currentColor" aria-hidden="true">
              <path d="M10 1.6l2.47 5 5.53.8-4 3.9.94 5.5L10 20.2 5.06 16.8 6 11.3l-4-3.9 5.53-.8z" />
            </svg>
            <span className="font-semibold text-brand-950">{doctor.rating}</span>
          </span>
        </div>
        <p className="mt-0.5 text-sm text-brand-600">{doctor.specialty}</p>

        <div className="mt-3 flex items-center gap-2 text-xs text-brand-950/55">
          <img src={`/flags/${doctor.flag}.svg`} alt="" className="h-4 w-4 rounded-full" />
          {doctor.country}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-100 pt-3">
          <span className="text-xs text-brand-950/50">
            {doctor.reviews} reviews · {doctor.experience}
          </span>
          <span className="flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors group-hover:text-brand-700">
            View
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={15}
              strokeWidth={2.2}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
