"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { File01Icon, UserCircleIcon, UserGroupIcon } from "@hugeicons/core-free-icons";
import LogoutButton from "./LogoutButton";

type SessionType = {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
};

export default function AdminSidebar({ session }: { session: SessionType | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: "Waitlist", href: "/admin/waitlist", icon: UserGroupIcon },
    { name: "Blog Posts", href: "/admin/blog", icon: File01Icon },
  ];

  const isActive = (href: string) => {
    return pathname.startsWith(href);
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white">
      {/* Brand logo header */}
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-100 bg-white">
        <div className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-brand-100 bg-brand-50 mr-3">
          <Image
            src="/logo.png"
            alt="sureCova"
            fill
            className="object-cover scale-[1.25]"
          />
        </div>
        <span className="font-semibold text-lg text-brand-900 tracking-tight">Admin</span>
      </div>

      {/* Nav items */}
      <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
        <nav className="mt-5 flex-1 space-y-1 px-3">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 ${
                  active
                    ? "bg-brand-50 text-brand-900 shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <HugeiconsIcon
                  icon={item.icon}
                  size={20}
                  strokeWidth={1.9}
                  className={`mr-3 flex-shrink-0 transition-colors ${
                    active ? "text-brand-600" : "text-gray-400 group-hover:text-gray-500"
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile */}
      <div className="flex flex-shrink-0 border-t border-gray-200 p-4 bg-white">
        <div className="group block w-full flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="inline-block h-9 w-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                <HugeiconsIcon icon={UserCircleIcon} size={20} strokeWidth={1.9} />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700 max-w-[120px] truncate">
                  {session?.user?.name || "Admin"}
                </p>
              </div>
            </div>
            <LogoutButton />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Header Bar */}
      <div className="flex lg:hidden items-center justify-between h-16 px-4 bg-white border-b border-gray-200 w-full shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-1.5 -ml-1 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-100 cursor-pointer"
            aria-label="Open sidebar"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <div className="relative h-7 w-7 overflow-hidden rounded-full ring-1 ring-brand-100 bg-brand-50">
            <Image
              src="/logo.png"
              alt="sureCova"
              fill
              className="object-cover scale-[1.25]"
            />
          </div>
          <span className="font-semibold text-brand-900 tracking-tight">Admin Dashboard</span>
        </div>
        
        <div className="text-xs text-gray-500 font-semibold px-2.5 py-1 bg-brand-50 text-brand-700 rounded-full">
          Admin
        </div>
      </div>

      {/* Mobile Drawer (Sidebar Drawer Slide-out) */}
      <div
        className={`fixed inset-0 z-50 flex lg:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={`relative flex w-full max-w-xs flex-1 flex-col bg-white transform transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Close button inside drawer */}
          <div className="absolute right-4 top-4 z-50">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 cursor-pointer"
              aria-label="Close sidebar"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="h-full flex flex-col">{navContent}</div>
        </div>
      </div>

      {/* Desktop Sidebar (Permanent left panel) */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:h-full lg:shrink-0 border-r border-gray-200">
        {navContent}
      </div>
    </>
  );
}
