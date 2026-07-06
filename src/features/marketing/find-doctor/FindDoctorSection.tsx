import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { areas } from "@/features/find-a-doctor/areas";
import { doctors } from "@/features/find-a-doctor/doctors";

export function FindDoctorSection() {
  return (
    <section id="find" className="bg-brand-50 px-4 py-20 sm:py-24">
      <Container className="max-w-none px-0 sm:px-0 lg:px-0">
        <div className="px-5 sm:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
                Find a Doctor
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
                Start with{" "}
                <span className="font-accent text-[1.12em] font-semibold text-brand-500">
                  where it hurts.
                </span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brand-950/65">
                Tap the area that&apos;s troubling you and we&apos;ll match you to a
                verified specialist — or browse the full directory.
              </p>
            </div>
            <Link
              href="/find-a-doctor"
              className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Browse all doctors
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </Link>
          </div>

          {/* Area grid — links into the search */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {areas.map((a) => (
              <Link
                key={a.id}
                href={`/find-a-doctor?area=${encodeURIComponent(a.specialty)}`}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-brand-100 bg-white px-2 py-5 text-center transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <HugeiconsIcon icon={a.icon} size={22} strokeWidth={1.7} />
                </span>
                <span className="text-xs font-semibold text-brand-950">
                  {a.label}
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-brand-950/50">
            {doctors.length}+ verified specialists · new doctors added weekly
          </p>
        </div>
      </Container>
    </section>
  );
}
