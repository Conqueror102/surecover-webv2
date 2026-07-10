import { HugeiconsIcon } from "@hugeicons/react";
import {
  Notification01Icon,
  GridViewIcon,
  Message01Icon,
  Video01Icon,
  File01Icon,
  MedicineBottle01Icon,
  ArrowRight01Icon,
  CheckmarkBadge01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { cn } from "@/lib/utils";

const actions: { icon: IconSvgElement; label: string }[] = [
  { icon: Message01Icon, label: "Message" },
  { icon: Video01Icon, label: "Chat" },
  { icon: File01Icon, label: "Records" },
  { icon: MedicineBottle01Icon, label: "Refill" },
];

const specialists: {
  initials: string;
  name: string;
  specialty: string;
  status: string;
  online: boolean;
}[] = [
  {
    initials: "AO",
    name: "Dr. Adaeze Okoro",
    specialty: "Heart Doctor",
    status: "Online",
    online: true,
  },
  {
    initials: "KM",
    name: "Dr. Kwame Mensah",
    specialty: "Diabetes Doctor",
    status: "Replies < 2h",
    online: false,
  },
  {
    initials: "SB",
    name: "Dr. Sara Bello",
    specialty: "Nutritionist",
    status: "Online",
    online: true,
  },
  {
    initials: "EI",
    name: "Dr. Ekaete Iwe",
    specialty: "Psychiatrist",
    status: "Online",
    online: true,
  },
];

/** Stylised sureCova app screen shown inside a phone frame in the hero. */
export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-[300px] rounded-[3rem] bg-brand-950 border-[6px] border-brand-800 p-3 shadow-2xl shadow-brand-900/30 sm:w-[340px] lg:w-[376px]",
        className
      )}
    >
      {/* Screen */}
      <div className="relative overflow-hidden rounded-[2.1rem] bg-brand-50/60 pb-4">
        {/* Notch */}
        <div className="absolute left-1/2 top-2 z-10 h-6 w-28 -translate-x-1/2 rounded-full bg-brand-950" />

        {/* Status bar */}
        <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-brand-900">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-900/70" />
            <span className="h-2.5 w-4 rounded-sm bg-brand-900/70" />
          </span>
        </div>

        <div className="space-y-4 p-4 pb-8">
          {/* Header */}
          <div className="flex items-center justify-between px-1 pt-2">
            <div>
              <p className="text-[11px] text-brand-700">Good morning</p>
              <p className="text-sm font-semibold text-brand-900">My Care</p>
            </div>
            <div className="flex items-center gap-2 text-brand-900">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
                <HugeiconsIcon icon={Notification01Icon} size={16} strokeWidth={1.8} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
                <HugeiconsIcon icon={GridViewIcon} size={16} strokeWidth={1.8} />
              </span>
            </div>
          </div>

          {/* Doctor card (brand gradient) */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-4 text-white">
            <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-brand-400/20 blur-xl" />
            <p className="text-[11px] text-brand-100/80">Your personal doctor</p>
            <p className="mt-1 text-lg font-semibold leading-tight">Dr. Adaeze Okoro</p>
            <p className="text-xs text-brand-100/80">Heart Doctor · Lagos ⇄ London</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[10px] font-medium">
                <HugeiconsIcon icon={CheckmarkBadge01Icon} size={12} strokeWidth={2} />
                Active
              </span>
              <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-brand-100/90">
                Next check-in · Aug 12
              </span>
            </div>
          </div>

          {/* Tab bar (Care / Records) */}
          <div className="flex items-center gap-1 rounded-full bg-brand-950 p-1">
            <span className="flex-1 rounded-full bg-white/15 py-1.5 text-center text-[11px] font-semibold text-white">
              Care plan
            </span>
            <span className="flex-1 rounded-full py-1.5 text-center text-[11px] font-medium text-brand-200/70">
              Records
            </span>
          </div>

          {/* Quick actions inside a white card */}
          <div className="grid grid-cols-4 gap-2 rounded-2xl bg-white p-3">
            {actions.map((action) => (
              <div key={action.label} className="flex flex-col items-center gap-1.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-900">
                  <HugeiconsIcon icon={action.icon} size={17} strokeWidth={1.8} />
                </span>
                <span className="text-[10px] font-medium text-brand-800">{action.label}</span>
              </div>
            ))}
          </div>

          {/* Specialist list */}
          <div className="rounded-2xl bg-white p-3">
            <div className="mb-1 flex items-center justify-between px-1">
              <p className="text-xs font-semibold text-brand-900">My specialists</p>
              <span className="flex items-center gap-0.5 text-[10px] font-medium text-brand-500">
                See all
                <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={2} />
              </span>
            </div>
            <ul className="space-y-1">
              {specialists.map((doc) => (
                <li
                  key={doc.name}
                  className="flex items-center gap-3 rounded-xl px-1 py-1.5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-800">
                    {doc.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-brand-900">
                      {doc.name}
                    </span>
                    <span className="block text-[10px] text-brand-600">{doc.specialty}</span>
                  </span>
                  <span
                    className={cn(
                      "flex items-center gap-1 text-[10px] font-medium",
                      doc.online ? "text-emerald-600" : "text-brand-500"
                    )}
                  >
                    {doc.online && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    )}
                    {doc.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
