"use client";

import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { doctors, specialties } from "./doctors";
import { areas } from "./areas";
import { DoctorCard } from "./DoctorCard";

const locations = Array.from(
  new Set(doctors.flatMap((d) => d.country.split("⇄").map((s) => s.trim())))
).sort();
const languages = Array.from(new Set(doctors.flatMap((d) => d.languages))).sort();

export function DoctorSearch({ initialArea }: { initialArea?: string }) {
  const [specialty, setSpecialty] = useState<string>(initialArea ?? "All");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [language, setLanguage] = useState("");

  const results = useMemo(() => {
    const q = name.trim().toLowerCase();
    return doctors.filter((d) => {
      const okSpecialty = specialty === "All" || d.specialtyKey === specialty;
      const okName =
        q === "" ||
        d.name.toLowerCase().includes(q) ||
        d.manages.some((m) => m.toLowerCase().includes(q));
      const okLocation = location === "" || d.country.includes(location);
      const okLanguage = language === "" || d.languages.includes(language);
      return okSpecialty && okName && okLocation && okLanguage;
    });
  }, [specialty, name, location, language]);

  const selectClass =
    "w-full rounded-xl border border-brand-100 bg-white px-3.5 py-2.5 text-sm text-brand-950 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/20";

  return (
    <div>
      {/* ── Search panel ─────────────────────────────── */}
      <div className="overflow-hidden rounded-[1.6rem] border border-brand-100 bg-white shadow-sm shadow-brand-900/5">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-950 to-brand-800 px-6 py-5 text-white sm:px-8">
          <h2 className="text-lg font-bold tracking-tight sm:text-xl">
            Where does it hurt?
          </h2>
          <p className="mt-1 text-xs text-brand-100/70 sm:text-sm">
            Tap any area · select one or more · we&apos;ll find the right match
          </p>
        </div>

        {/* Area grid */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {areas.map((a) => {
              const active = specialty === a.specialty;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setSpecialty(active ? "All" : a.specialty)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border px-2 py-4 text-center transition-all",
                    active
                      ? "border-brand-500 bg-brand-50 text-brand-700 shadow-sm"
                      : "border-brand-100 text-brand-950/70 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-sm"
                  )}
                >
                  <HugeiconsIcon icon={a.icon} size={24} strokeWidth={1.7} />
                  <span className="text-xs font-semibold">{a.label}</span>
                </button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <span className="h-px flex-1 bg-brand-100" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-950/40">
              Or search by
            </span>
            <span className="h-px flex-1 bg-brand-100" />
          </div>

          {/* Search-by fields */}
          <div className="grid gap-3 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto] lg:items-end">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-brand-950/45">
                Doctor name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Search by name…"
                className={selectClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-brand-950/45">
                Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={cn(selectClass, location ? "" : "text-brand-950/45")}
              >
                <option value="">Any Location</option>
                {locations.map((l) => (
                  <option key={l} value={l} className="text-brand-950">
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-brand-950/45">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className={cn(selectClass, language ? "" : "text-brand-950/45")}
              >
                <option value="">Any Language</option>
                {languages.map((l) => (
                  <option key={l} value={l} className="text-brand-950">
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-brand-950/45">
                Specialty
              </label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className={cn(selectClass, specialty !== "All" ? "" : "text-brand-950/45")}
              >
                {specialties.map((s) => (
                  <option key={s} value={s} className="text-brand-950">
                    {s === "All" ? "All Specialties" : s}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={2} />
              Search
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-1 border-t border-brand-100 bg-brand-50/50 px-6 py-3 text-[11px] text-brand-950/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>
            All Doctors ·{" "}
            <span className="font-semibold text-brand-600">Beta — Growing directory</span>
          </span>
          <span>Ranked by match · rating · response time</span>
        </div>
      </div>

      {/* ── Results ─────────────────────────────────── */}
      <p className="mt-8 text-sm text-brand-950/55">
        {results.length} doctor{results.length === 1 ? "" : "s"} available
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((d) => (
            <DoctorCard key={d.slug} doctor={d} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-brand-200 bg-white py-16 text-center">
          <p className="font-semibold text-brand-950">No doctors match your search</p>
          <p className="mt-1 text-sm text-brand-950/55">
            Try a different area, or clear your filters — the directory is growing.
          </p>
          <button
            type="button"
            onClick={() => {
              setSpecialty("All");
              setName("");
              setLocation("");
              setLanguage("");
            }}
            className="mt-4 rounded-full bg-brand-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
