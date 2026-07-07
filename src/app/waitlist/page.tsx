import type { Metadata } from "next";
import { WaitlistFlow } from "@/features/apply/WaitlistFlow";

export const metadata: Metadata = {
  title: "Join the Waitlist | sureCova",
  description:
    "Join the sureCova waitlist as a doctor or pharmacist. Be first in line when we open in your region.",
};

export default async function WaitlistPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;
  return <WaitlistFlow initialRole={role} />;
}
