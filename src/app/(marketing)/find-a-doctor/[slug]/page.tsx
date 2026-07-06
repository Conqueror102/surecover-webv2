import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Message01Icon,
  GlobalIcon,
  Time04Icon,
  CheckmarkBadge01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { doctors, getDoctor } from "@/features/find-a-doctor/doctors";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return { title: "Doctor not found | sureCova" };
  return {
    title: `${doctor.name} — ${doctor.specialty} | sureCova`,
    description: doctor.bio,
  };
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={i < Math.round(rating) ? "h-4 w-4 text-amber-400" : "h-4 w-4 text-brand-200"}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1.6l2.47 5 5.53.8-4 3.9.94 5.5L10 20.2 5.06 16.8 6 11.3l-4-3.9 5.53-.8z" />
        </svg>
      ))}
    </span>
  );
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  return (
    <main className="bg-white pb-24">
      <section className="px-4 pt-28 sm:pt-32">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <Link
              href="/find-a-doctor"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-950/60 transition-colors hover:text-brand-950"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
              Back to doctors
            </Link>

            <div className="mt-6 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              {/* Left: photo + subscribe card */}
              <div className="lg:sticky lg:top-28 lg:self-start">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                  <Image
                    src={doctor.img}
                    alt={doctor.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    priority
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-brand-900 shadow-sm backdrop-blur">
                    <span
                      className={
                        doctor.online
                          ? "h-1.5 w-1.5 rounded-full bg-emerald-500"
                          : "h-1.5 w-1.5 rounded-full bg-amber-400"
                      }
                    />
                    {doctor.online ? "Online now" : "Replies < 2h"}
                  </span>
                </div>

                <div className="mt-4 rounded-2xl border border-brand-100 bg-white p-5">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-3xl font-bold tracking-tight text-brand-950">
                        ${doctor.rate}
                      </span>
                      <span className="text-sm text-brand-950/50"> / month</span>
                    </div>
                    <span className="text-xs text-brand-950/50">Cancel anytime</span>
                  </div>
                  <Link
                    href="/login"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                  >
                    Subscribe to {doctor.name.split(" ")[1]}
                    <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
                  </Link>
                  <Link
                    href="/login"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-brand-200 px-6 py-3.5 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-50"
                  >
                    <HugeiconsIcon icon={Message01Icon} size={17} strokeWidth={1.9} />
                    Send a message
                  </Link>
                </div>
              </div>

              {/* Right: details */}
              <div>
                <div className="flex items-center gap-2 text-sm text-brand-500">
                  <HugeiconsIcon icon={CheckmarkBadge01Icon} size={16} strokeWidth={2} />
                  Verified doctor
                </div>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
                  {doctor.name}
                </h1>
                <p className="mt-1 text-lg text-brand-600">{doctor.specialty}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-brand-950/60">
                  <span className="flex items-center gap-2">
                    <Stars rating={doctor.rating} />
                    <span className="font-semibold text-brand-950">{doctor.rating}</span>
                    ({doctor.reviews})
                  </span>
                  <span className="flex items-center gap-1.5">
                    <HugeiconsIcon icon={Time04Icon} size={15} strokeWidth={1.9} />
                    {doctor.experience} experience
                  </span>
                  <span className="flex items-center gap-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/flags/${doctor.flag}.svg`} alt="" className="h-4 w-4 rounded-full" />
                    {doctor.country}
                  </span>
                </div>

                <div className="mt-8 border-t border-brand-100 pt-8">
                  <h2 className="text-lg font-bold text-brand-950">About</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-brand-950/65">
                    {doctor.bio}
                  </p>
                </div>

                <div className="mt-8">
                  <h2 className="text-lg font-bold text-brand-950">Conditions managed</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {doctor.manages.map((m) => (
                      <span
                        key={m}
                        className="rounded-full bg-brand-50 px-3.5 py-1.5 text-[13px] font-medium text-brand-700"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <h2 className="text-lg font-bold text-brand-950">Languages</h2>
                  <div className="mt-3 flex items-center gap-2 text-[15px] text-brand-950/65">
                    <HugeiconsIcon icon={GlobalIcon} size={18} strokeWidth={1.9} className="text-brand-500" />
                    {doctor.languages.join(", ")}
                  </div>
                </div>

                <div className="mt-10 rounded-2xl bg-brand-50 p-6">
                  <h2 className="text-base font-bold text-brand-950">
                    How the two-doctor model works
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-brand-950/60">
                    {doctor.name} becomes your personal doctor and recommends
                    treatment. For cross-border care, a licensed local doctor in your
                    country reviews and signs off — so your prescription is valid
                    where you live.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
