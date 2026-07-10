"use server";

import { Prisma } from "@/generated/prisma/client";
import { uploadWaitlistDocument } from "@/lib/cloudinary";
import { getPrisma } from "@/lib/prisma";
import {
  parseWaitlistSubmission,
  type WaitlistActionState,
} from "./waitlist";

export async function submitWaitlist(
  formData: FormData
): Promise<WaitlistActionState> {
  const parsed = parseWaitlistSubmission(formData);

  if (!parsed.ok) {
    return parsed;
  }

  try {
    const documents = await Promise.all(
      parsed.files.map(({ field, file }) =>
        uploadWaitlistDocument(file, field.id)
      )
    );

    const prisma = getPrisma();

    await prisma.waitlistEntry.create({
      data: {
        role: parsed.role,
        fullName: parsed.fullName,
        email: parsed.email,
        phone: parsed.phone,
        metadata: parsed.metadata,
        documents,
      },
    });

    return {
      ok: true,
      message: "You're on the waitlist. We'll email you when your region opens.",
    };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        ok: false,
        message: "This email is already on the waitlist for this role.",
        fieldErrors: {
          email: "This email is already on the waitlist for this role.",
        },
      };
    }

    console.error("Waitlist submission failed", error);

    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "We couldn't submit your waitlist request. Please try again.",
    };
  }
}
