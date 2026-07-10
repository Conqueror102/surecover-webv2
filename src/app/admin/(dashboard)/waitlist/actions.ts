"use server";

import { getPrisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateWaitlistStatus(id: string, status: string) {
  const prisma = getPrisma();
  await prisma.waitlistEntry.update({
    where: { id },
    data: { status },
  });
  revalidatePath(`/admin/waitlist/${id}`);
  revalidatePath("/admin/waitlist");
}
