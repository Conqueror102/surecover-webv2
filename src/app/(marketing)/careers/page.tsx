import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Careers | sureCova",
  description: "Join the sureCova team.",
};

export default function CareersPage() {
  return (
    <main className="min-h-[70vh] bg-white pt-32 pb-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
            Careers at sureCova
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-brand-950/70">
            No open roles at the moment. Follow our progress at our social media
            pages or email hello@surecova.com - we&apos;ll keep you in mind as we
            grow.
          </p>
        </div>
      </Container>
    </main>
  );
}
