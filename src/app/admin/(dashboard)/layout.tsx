import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { File01Icon, UserCircleIcon, UserGroupIcon } from "@hugeicons/core-free-icons";
import LogoutButton from "@/components/admin/LogoutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-100">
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
        <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
          <nav className="mt-5 flex-1 space-y-1 bg-white px-3">
            <Link
              href="/admin/waitlist"
              className="group flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            >
              <HugeiconsIcon icon={UserGroupIcon} size={20} strokeWidth={1.9} className="mr-3 flex-shrink-0 text-gray-400 group-hover:text-gray-500" />
              Waitlist
            </Link>
            <Link
              href="/admin/blog"
              className="group flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            >
              <HugeiconsIcon icon={File01Icon} size={20} strokeWidth={1.9} className="mr-3 flex-shrink-0 text-gray-400 group-hover:text-gray-500" />
              Blog Posts
            </Link>
          </nav>
        </div>
        <div className="flex flex-shrink-0 border-t border-gray-200 p-4">
          <div className="group block w-full flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="inline-block h-9 w-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                  <HugeiconsIcon icon={UserCircleIcon} size={20} strokeWidth={1.9} />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    {session.user?.name || "Admin"}
                  </p>
                </div>
              </div>
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
