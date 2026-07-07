import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { prescriptionPolicy } from "@/features/legal/policies";

export const metadata: Metadata = {
  title: "Prescription Policy | sureCova",
  description:
    "How SureCova issues prescriptions under a two-doctor compliance structure, what we do and do not prescribe, and how cross-border prescriptions stay legally valid.",
};

export default function PrescriptionsPage() {
  return <LegalPage policy={prescriptionPolicy} />;
}
