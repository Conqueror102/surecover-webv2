"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  SquareLockPasswordIcon,
  UserIcon,
  ViewIcon,
  ViewOffSlashIcon,
  GoogleIcon,
  ArrowRight01Icon,
  StethoscopeIcon,
  HospitalLocationIcon,
  MedicineBottle01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/Logo";

type Mode = "signin" | "signup";
type Role = "patient" | "doctor" | "hospital" | "pharmacist";

const roles: { id: Role; label: string; icon: IconSvgElement }[] = [
  { id: "patient", label: "Patient", icon: UserIcon },
  { id: "doctor", label: "Doctor", icon: StethoscopeIcon },
  { id: "hospital", label: "Hospital", icon: HospitalLocationIcon },
  { id: "pharmacist", label: "Pharmacist", icon: MedicineBottle01Icon },
];

// Where "Create account" routes each provider role (patients just onboard).
const applyRoute: Record<Role, string> = {
  patient: "/get-started",
  doctor: "/apply/doctor",
  hospital: "/apply/hospital",
  pharmacist: "/apply/pharmacist",
};

function Field({
  icon,
  type,
  placeholder,
  autoComplete,
  value,
  onChange,
}: {
  icon: IconSvgElement;
  type: string;
  placeholder: string;
  autoComplete?: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-950/35">
        <HugeiconsIcon icon={icon} size={18} strokeWidth={1.8} />
      </span>
      <input
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        className="w-full rounded-xl border border-brand-100 bg-white py-3 pl-11 pr-4 text-[15px] text-brand-950 placeholder:text-brand-950/35 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/25"
      />
    </div>
  );
}

export function AuthScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [role, setRole] = useState<Role>("patient");
  const [showPw, setShowPw] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isSignup = mode === "signup";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      if (isSignup) {
        // Call the signup API route
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, role }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Failed to create account.");
          return;
        }

        // Auto sign-in after successful registration
        const signInRes = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (signInRes?.ok) {
          router.push("/admin/waitlist");
          router.refresh();
          return;
        }

        // Registration succeeded but auto-login failed — redirect to sign in
        setMode("signin");
        setError("Account created! Please sign in.");
      } else {
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (res?.ok) {
          router.push("/admin/waitlist");
          router.refresh();
          return;
        }

        setError("Invalid email or password.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/admin/waitlist" });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-50 px-4 py-10">
      <div className="mb-6">
        <Logo />
      </div>

      <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-brand-900/10 ring-1 ring-brand-100">
        <div className="relative">
          {/* ── Form panel (in flow — the card grows to fit it) ── */}
          <div
            className={cn(
              "flex flex-col justify-center p-7 sm:p-10 lg:w-1/2 lg:p-12 lg:transition-transform lg:duration-700 lg:ease-in-out",
              isSignup ? "lg:translate-x-full" : "lg:translate-x-0"
            )}
          >
            <div className="mx-auto w-full max-w-sm">
              <h1 className="text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
                {isSignup ? "Create your account" : "Welcome back"}
              </h1>
              <p className="mt-2 text-sm text-brand-950/55">
                {isSignup
                  ? "Join sureCova as a patient, doctor, hospital, or pharmacist."
                  : "Sign in to continue to your sureCova account."}
              </p>

              {/* Role selector */}
              <div className="mt-6">
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-brand-950/45">
                  I am a
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-medium transition-colors",
                        role === r.id
                          ? "border-brand-500 bg-brand-50 text-brand-700"
                          : "border-brand-100 text-brand-950/60 hover:border-brand-200"
                      )}
                    >
                      <HugeiconsIcon icon={r.icon} size={20} strokeWidth={1.8} />
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fields */}
              <form
                className="mt-5 space-y-3"
                onSubmit={handleSubmit}
              >
                {isSignup && (
                  <Field
                    icon={UserIcon}
                    type="text"
                    placeholder="Full name"
                    autoComplete="name"
                    value={name}
                    onChange={setName}
                  />
                )}
                <Field
                  icon={Mail01Icon}
                  type="email"
                  placeholder="Email address"
                  autoComplete="email"
                  value={email}
                  onChange={setEmail}
                />
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-950/35">
                    <HugeiconsIcon icon={SquareLockPasswordIcon} size={18} strokeWidth={1.8} />
                  </span>
                  <input
                    type={showPw ? "text" : "password"}
                    placeholder="Password"
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded-xl border border-brand-100 bg-white py-3 pl-11 pr-11 text-[15px] text-brand-950 placeholder:text-brand-950/35 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-950/40 transition-colors hover:text-brand-700"
                  >
                    <HugeiconsIcon
                      icon={showPw ? ViewOffSlashIcon : ViewIcon}
                      size={18}
                      strokeWidth={1.8}
                    />
                  </button>
                </div>

                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {!isSignup && (
                  <div className="flex justify-end">
                    <Link
                      href="/forgot-password"
                      className="text-xs font-medium text-brand-600 hover:text-brand-700"
                    >
                      Forgot password?
                    </Link>
                  </div>
                )}

                {isSignup && role !== "patient" ? (
                  <Link
                    href={applyRoute[role]}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                  >
                    Continue application
                    <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
                  </Link>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading
                      ? (isSignup ? "Creating account…" : "Signing in…")
                      : (isSignup ? "Create account" : "Sign in")}
                    {!loading && <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />}
                  </button>
                )}
              </form>

              {/* Social */}
              <div className="my-5 flex items-center gap-3 text-xs text-brand-950/40">
                <span className="h-px flex-1 bg-brand-100" />
                or
                <span className="h-px flex-1 bg-brand-100" />
              </div>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="flex w-full items-center justify-center gap-2.5 rounded-full border border-brand-100 bg-white py-3 text-sm font-medium text-brand-900 transition-colors hover:bg-brand-50"
              >
                <HugeiconsIcon icon={GoogleIcon} size={18} strokeWidth={1.8} />
                Continue with Google
              </button>

              {/* Switch mode */}
              <p className="mt-6 text-center text-sm text-brand-950/55">
                {isSignup ? "Already have an account?" : "New to sureCova?"}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode(isSignup ? "signin" : "signup");
                    setError("");
                  }}
                  className="font-semibold text-brand-600 hover:text-brand-700"
                >
                  {isSignup ? "Sign in" : "Create account"}
                </button>
              </p>
            </div>
          </div>

          {/* ── Sliding image panel (desktop) ──────────── */}
          <div
            className={cn(
              "hidden lg:absolute lg:inset-y-0 lg:left-1/2 lg:block lg:w-1/2 lg:transition-transform lg:duration-700 lg:ease-in-out",
              isSignup ? "lg:-translate-x-full" : "lg:translate-x-0"
            )}
          >
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/doc1.jpg"
                alt=""
                fill
                sizes="50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-brand-900/40" />
              <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
                <p className="font-accent text-3xl font-semibold text-brand-300">
                  {isSignup ? "Care without borders." : "A doctor who knows you."}
                </p>
                <h2 className="mt-2 text-2xl font-bold leading-tight">
                  {isSignup
                    ? "Join a platform built for continuity."
                    : "Pick up right where you left off."}
                </h2>
                <p className="mt-3 max-w-xs text-sm text-brand-100/75">
                  A personal doctor for every patient — verified, cross-border, and
                  compliant by design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-brand-950/45">
        By continuing you agree to our{" "}
        <Link href="/terms" className="underline hover:text-brand-700">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-brand-700">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
