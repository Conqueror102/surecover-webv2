import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { applyConfigs } from "@/features/apply/configs";
import { ApplyWizard } from "@/features/apply/ApplyWizard";

export function generateStaticParams() {
  return Object.keys(applyConfigs).map((role) => ({ role }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role } = await params;
  const config = applyConfigs[role];
  return {
    title: config ? `${config.title} | sureCova` : "Apply | sureCova",
  };
}

export default async function ApplyPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;
  const config = applyConfigs[role];
  if (!config) notFound();
  return <ApplyWizard config={config} />;
}
