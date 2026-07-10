import { applyConfigs, type ApplyConfig, type Field } from "./configs";

export type WaitlistSubmission = {
  role: string;
  fullName: string;
  email: string;
  phone?: string;
  metadata: Record<string, string>;
  files: { field: Field; file: File }[];
};

export type WaitlistActionState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getWaitlistConfig(role: string) {
  const config = applyConfigs[role];

  if (!config?.waitlist) {
    return null;
  }

  return config;
}

export function getConfigFields(config: ApplyConfig) {
  return config.steps.flatMap((step) => step.fields);
}

function readText(formData: FormData, id: string) {
  const value = formData.get(id);
  return typeof value === "string" ? value.trim() : "";
}

function readFile(formData: FormData, id: string) {
  const value = formData.get(id);

  if (!(value instanceof File) || value.size === 0) {
    return null;
  }

  return value;
}

export function parseWaitlistSubmission(formData: FormData) {
  const role = readText(formData, "role");
  const config = getWaitlistConfig(role);

  if (!config) {
    return {
      ok: false,
      message: "Choose a valid waitlist role.",
      fieldErrors: { role: "Choose a valid waitlist role." },
    } satisfies WaitlistActionState;
  }

  const fields = getConfigFields(config);
  const fieldErrors: Record<string, string> = {};
  const metadata: Record<string, string> = {};
  const files: WaitlistSubmission["files"] = [];

  for (const field of fields) {
    if (field.type === "file") {
      const file = readFile(formData, field.id);

      if (file) {
        files.push({ field, file });
      } else if (field.required) {
        fieldErrors[field.id] = `${field.label} is required.`;
      }

      continue;
    }

    const value = readText(formData, field.id);

    if (field.required !== false && !value) {
      fieldErrors[field.id] = `${field.label} is required.`;
    }

    if (value) {
      metadata[field.id] = value;
    }
  }

  const fullName = metadata.fullName ?? "";
  const email = metadata.email?.toLowerCase() ?? "";
  const phone = metadata.phone;

  if (email && !emailPattern.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Check the highlighted fields and try again.",
      fieldErrors,
    } satisfies WaitlistActionState;
  }

  return {
    ok: true,
    role,
    fullName,
    email,
    phone,
    metadata,
    files,
  } satisfies WaitlistSubmission & { ok: true };
}
