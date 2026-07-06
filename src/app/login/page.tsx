import type { Metadata } from "next";
import { AuthScreen } from "@/features/auth/AuthScreen";

export const metadata: Metadata = {
  title: "Sign in · Create account | sureCova",
  description:
    "Sign in or create your sureCova account as a patient, doctor, hospital, or pharmacist.",
};

export default function LoginPage() {
  return <AuthScreen />;
}
