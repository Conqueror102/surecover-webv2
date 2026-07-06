import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { privacyPolicy } from "@/features/legal/policies";

export const metadata: Metadata = {
  title: "Privacy Policy | sureCova",
  description:
    "Privacy Policy for SureCova patients, including data collection, data sharing, data security, retention, consent, and user rights.",
};

export default function PrivacyPage() {
  return <LegalPage policy={privacyPolicy} />;
}
