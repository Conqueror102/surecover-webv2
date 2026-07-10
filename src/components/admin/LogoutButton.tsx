"use client";
import { signOut } from "next-auth/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Logout01Icon } from "@hugeicons/core-free-icons";

export default function LogoutButton() {
  return (
    <button 
      onClick={() => signOut({ callbackUrl: '/admin/login' })}
      className="text-gray-400 hover:text-red-600" 
      title="Logout"
    >
      <HugeiconsIcon icon={Logout01Icon} size={20} strokeWidth={1.9} />
    </button>
  );
}
