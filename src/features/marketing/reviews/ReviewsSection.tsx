/* eslint-disable @next/next/no-img-element */
import { Container } from "@/components/ui/Container";

type Review = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

const rowOne: Review[] = [
  {
    quote:
      "For the first time I have a cardiologist who actually knows my history. No more starting over every single visit.",
    name: "Amara O.",
    role: "Patient · Lagos",
    avatar: "/user1.jpg",
  },
  {
    quote:
      "My prescription was valid at my local pharmacy the same day. I didn't believe it until it actually happened.",
    name: "David M.",
    role: "Patient · Accra",
    avatar: "/user2.jpg",
  },
  {
    quote:
      "Managing my diabetes used to mean three different clinics. Now it's one doctor who genuinely knows me.",
    name: "Priya S.",
    role: "Patient · London",
    avatar: "/user3.jpg",
  },
  {
    quote:
      "I moved countries and kept the same doctor. That continuity completely changed how I manage my health.",
    name: "Chen W.",
    role: "Patient · Toronto",
    avatar: "/user4.jpg",
  },
  {
    quote:
      "Discreet, continuous mental-health support without the endless waitlist. It's honestly been life-changing.",
    name: "Fatima B.",
    role: "Patient · Abuja",
    avatar: "/user1.jpg",
  },
];

const rowTwo: Review[] = [
  {
    quote:
      "sureCova lets me keep my hospital role and build a global panel entirely on my own schedule.",
    name: "Dr. Sofia R.",
    role: "Cardiologist",
    avatar: "/doc5.jpg",
  },
  {
    quote:
      "The two-doctor model is genius — I recommend, a local doctor signs off, the patient walks into any pharmacy.",
    name: "Dr. Kwame M.",
    role: "Endocrinologist",
    avatar: "/doc2.jpg",
  },
  {
    quote:
      "Setup took a single weekend. My subscribers followed me — not the platform. That's how it should be.",
    name: "Dr. Henry A.",
    role: "General Practitioner",
    avatar: "/doc1.jpg",
  },
  {
    quote:
      "Cross-border care that's actually legal and compliant. That's the part nobody else managed to solve.",
    name: "Dr. Lena K.",
    role: "Nephrologist",
    avatar: "/doc4.jpg",
  },
  {
    quote:
      "HbA1c tracking, medication reviews, dietary coaching — all in one place, all with the same doctor.",
    name: "Tunde A.",
    role: "Patient · Ibadan",
    avatar: "/user2.jpg",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-4 w-4 text-amber-400"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1.6l2.47 5 5.53.8-4 3.9.94 5.5L10 20.2 5.06 16.8 6 11.3l-4-3.9 5.53-.8z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex w-[340px] shrink-0 flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:w-[380px]">
      <Stars />
      <p className="mt-4 flex-1 text-[14px] leading-relaxed text-brand-950/75">
        &ldquo;{review.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3">
        <img
          src={review.avatar}
          alt=""
          aria-hidden="true"
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-brand-950">{review.name}</p>
          <p className="text-xs text-brand-950/50">{review.role}</p>
        </div>
      </div>
    </article>
  );
}

function ReviewRow({
  reviews,
  reverse = false,
  duration,
}: {
  reviews: Review[];
  reverse?: boolean;
  duration: number;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className="flex w-max animate-marquee gap-5 pr-5"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[...reviews, ...reviews].map((review, i) => (
          <ReviewCard key={`${review.name}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="overflow-hidden bg-brand-50 py-20 sm:py-24">
      <Container className="px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[13px] font-semibold uppercase tracking-wide text-brand-500">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-4xl">
            Real care,{" "}
            <span className="font-accent text-[1.12em] font-semibold text-brand-500">
              real stories.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-brand-950/60">
            Rated 4.9 out of 5 by patients and doctors across 50+ countries.
          </p>
        </div>
      </Container>

      {/* Two rows sliding in opposite directions */}
      <div
        className="mt-14 space-y-5"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
        }}
      >
        <ReviewRow reviews={rowOne} duration={48} />
        <ReviewRow reviews={rowTwo} duration={60} reverse />
      </div>
    </section>
  );
}
