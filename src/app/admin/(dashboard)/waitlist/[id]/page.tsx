import { getPrisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import StatusSelect from "./StatusSelect";

type UploadedDocument = {
  fieldId: string;
  originalName: string;
  publicId: string;
  secureUrl: string;
  resourceType: string;
  format?: string;
  bytes: number;
};

const friendlyLabels: Record<string, string> = {
  fullName: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  license: "Medical License Number",
  issuingBody: "Issuing Body",
  jurisdiction: "Licensure Jurisdiction/Country",
  specialty: "Specialty of Practice",
  years: "Years in Practice",
  crossBorder: "Has Cross-Border Experience",
  pharmacyName: "Pharmacy Name",
  registrationNumber: "Registration Number",
  hospitalName: "Hospital Name",
  address: "Street Address",
  city: "City",
  state: "State/Province",
  country: "Country",
  website: "Website URL",
};

function formatKey(key: string) {
  if (friendlyLabels[key]) return friendlyLabels[key];
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "numeric",
});

export default async function WaitlistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const prisma = getPrisma();
  
  const entry = await prisma.waitlistEntry.findUnique({
    where: { id },
  });

  if (!entry) {
    notFound();
  }

  // Pre-fill email action details
  const emailSubject = encodeURIComponent(`sureCova Waitlist Verification`);
  const emailBody = encodeURIComponent(
    `Hi ${entry.fullName},\n\nThank you for your interest in joining sureCova as a ${entry.role}. We are currently reviewing waitlist applications and wanted to reach out regarding your details...\n\nBest regards,\nThe sureCova Admin Team`
  );
  const mailtoLink = `mailto:${entry.email}?subject=${emailSubject}&body=${emailBody}`;

  // Parse Metadata & Documents
  const metadata = (entry.metadata as Record<string, any>) || {};
  const documents = (entry.documents as unknown as UploadedDocument[]) || [];

  // Filter out email/name/phone from extra metadata listing to avoid redundancy
  const extraMetadata = Object.entries(metadata).filter(
    ([key]) => !["email", "fullName", "phone"].includes(key)
  );

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/admin/waitlist" className="hover:text-brand-600 hover:underline transition-colors">
          Waitlist
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{entry.fullName}</span>
      </div>

      {/* Header Profile Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-700 text-xl font-bold font-heading shrink-0 uppercase">
            {entry.fullName.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 font-heading">{entry.fullName}</h1>
            <p className="text-sm text-gray-500 flex flex-wrap gap-x-3 gap-y-1 mt-1">
              <span className="capitalize font-semibold text-brand-700">{entry.role}</span>
              <span>•</span>
              <span>Joined {dateFormatter.format(entry.createdAt)}</span>
            </p>
          </div>
        </div>
        
        {/* Status Badge */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-medium">Current status:</span>
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset capitalize ${
            entry.status === "approved"
              ? "bg-green-50 text-green-700 ring-green-600/20"
              : entry.status === "rejected"
              ? "bg-red-50 text-red-700 ring-red-600/20"
              : entry.status === "contacted"
              ? "bg-yellow-50 text-yellow-700 ring-yellow-600/20"
              : "bg-blue-50 text-blue-700 ring-blue-600/20"
          }`}>
            {entry.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info Columns */}
        <div className="lg:col-span-2 space-y-8">
          {/* Base Info Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-900 font-heading">Application Information</h2>
            </div>
            <div className="p-6 divide-y divide-gray-100">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="text-sm font-semibold text-gray-500">Full Name</span>
                <span className="text-sm text-gray-900 sm:col-span-2 font-medium">{entry.fullName}</span>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="text-sm font-semibold text-gray-500">Email Address</span>
                <span className="text-sm text-gray-900 sm:col-span-2 font-medium">{entry.email}</span>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="text-sm font-semibold text-gray-500">Phone Number</span>
                <span className="text-sm text-gray-900 sm:col-span-2 font-medium">{entry.phone || "-"}</span>
              </div>
              {extraMetadata.map(([key, val]) => (
                <div key={key} className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="text-sm font-semibold text-gray-500">{formatKey(key)}</span>
                  <span className="text-sm text-gray-900 sm:col-span-2 font-medium">
                    {typeof val === "boolean" ? (val ? "Yes" : "No") : val || "-"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Uploaded Documents */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-900 font-heading">Uploaded Documents</h2>
            </div>
            <div className="p-6">
              {documents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {documents.map((doc) => (
                    <div
                      key={doc.publicId}
                      className="border border-gray-200 rounded-xl p-4 flex items-start justify-between gap-4 hover:border-brand-300 transition-colors bg-gray-50/20"
                    >
                      <div className="flex gap-3">
                        <div className="p-2 bg-brand-50 border border-brand-100 rounded-lg text-brand-600 shrink-0 mt-0.5">
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate" title={doc.originalName}>
                            {doc.originalName}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {doc.format?.toUpperCase() || "File"} • {formatBytes(doc.bytes)}
                          </p>
                        </div>
                      </div>
                      <a
                        href={doc.secureUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-brand-600 hover:text-brand-900 font-semibold shrink-0 cursor-pointer border border-brand-100 rounded-lg px-2.5 py-1.5 bg-white hover:bg-brand-50/50"
                      >
                        View file
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl text-gray-400">
                  <svg className="h-10 w-10 mx-auto text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-sm font-medium">No documents uploaded</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Actions Column */}
        <div className="space-y-8">
          {/* Admin Actions Status Selector */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <StatusSelect id={entry.id} initialStatus={entry.status} />
          </div>

          {/* Contact Direct Box */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Direct Contact</h3>
            <div className="space-y-3">
              <a
                href={mailtoLink}
                className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-brand-900 text-white hover:bg-brand-800 px-4 py-3 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Send Email
              </a>
              {entry.phone && (
                <a
                  href={`tel:${entry.phone}`}
                  className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 px-4 py-3 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <svg className="h-4.5 w-4.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call {entry.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
