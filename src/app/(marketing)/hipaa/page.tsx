import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { hipaaPolicy } from "@/features/legal/policies";

export const metadata: Metadata = {
  title: "Data Privacy & Security (HIPAA) | sureCova",
  description:
    "SureCova's data privacy and security standards — encryption, access controls, audit trails, and HIPAA-, GDPR-, and NDPR-aligned safeguards for patient data.",
};

export default function HipaaPage() {
  return <LegalPage policy={hipaaPolicy} />;
}
