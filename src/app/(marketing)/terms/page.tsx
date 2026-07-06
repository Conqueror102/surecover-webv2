import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { termsPolicy } from "@/features/legal/policies";

export const metadata: Metadata = {
  title: "Terms of Service | sureCova",
  description:
    "Patient Terms of Service for the SureCova platform, including subscriptions, medical records, patient responsibilities, and service availability.",
};

export default function TermsPage() {
  return <LegalPage policy={termsPolicy} />;
}
