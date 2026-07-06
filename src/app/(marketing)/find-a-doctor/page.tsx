import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { DoctorSearch } from "@/features/find-a-doctor/DoctorSearch";

export const metadata: Metadata = {
  title: "Find a Doctor | sureCova",
  description:
    "Search verified specialists anywhere in the world. Filter by specialty, see monthly rates, and subscribe to the doctor who fits your exact condition.",
};

export default async function FindADoctorPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string }>;
}) {
  const { area } = await searchParams;

  return (
    <main className="bg-white">
      {/* Header band */}
      <section className="bg-brand-950 px-4 pb-16 pt-28 text-white sm:pt-32">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-brand-400" />
              <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                Find a Doctor
              </span>
            </div>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
              Your personal doctor,{" "}
              <span className="font-accent text-[1.1em] font-semibold text-brand-400">
                anywhere on earth.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-brand-100/75">
              Browse verified specialists, compare monthly rates, and subscribe to
              the doctor who fits your exact condition — not just the closest
              available option.
            </p>
          </div>
        </Container>
      </section>

      {/* Search + results */}
      <section className="px-4 py-12 sm:py-16">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <DoctorSearch initialArea={area} />
          </div>
        </Container>
      </section>
    </main>
  );
}
