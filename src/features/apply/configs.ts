export type Field = {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "number" | "select" | "textarea" | "file";
  placeholder?: string;
  options?: string[];
  full?: boolean;
};

export type Step = {
  title: string;
  subtitle?: string;
  fields: Field[];
};

export type ApplyConfig = {
  role: string;
  title: string;
  intro: string;
  contactEmail: string;
  steps: Step[];
};

export const applyConfigs: Record<string, ApplyConfig> = {
  doctor: {
    role: "doctor",
    title: "Apply as a Doctor",
    intro:
      "Build your own private practice online. This takes about 10 minutes — you go live in 48–72 hours after verification.",
    contactEmail: "doctors@surecova.com",
    steps: [
      {
        title: "Personal details",
        subtitle: "How patients and our team will reach you.",
        fields: [
          { id: "fullName", label: "Full name", type: "text", placeholder: "Dr. Jane Doe" },
          { id: "email", label: "Email address", type: "email", placeholder: "you@email.com" },
          { id: "phone", label: "Phone number", type: "tel", placeholder: "+234 …" },
          { id: "country", label: "Country of practice", type: "text", placeholder: "Nigeria" },
        ],
      },
      {
        title: "Credentials",
        subtitle: "We verify every doctor before going live.",
        fields: [
          { id: "license", label: "Medical license number", type: "text", placeholder: "License no." },
          {
            id: "specialty",
            label: "Primary specialty",
            type: "select",
            options: [
              "Cardiology",
              "Endocrinology",
              "General Practice",
              "Mental Health",
              "Nephrology",
              "Nutrition",
              "Respiratory",
              "Other",
            ],
          },
          { id: "experience", label: "Years of experience", type: "number", placeholder: "12" },
          { id: "licenseFile", label: "Upload license / certificate", type: "file", full: true },
        ],
      },
      {
        title: "Your practice",
        subtitle: "You set your rate and your schedule.",
        fields: [
          { id: "rate", label: "Monthly rate (USD)", type: "number", placeholder: "25" },
          { id: "languages", label: "Languages", type: "text", placeholder: "English, Igbo" },
          {
            id: "response",
            label: "Response window",
            type: "select",
            options: ["Within 2 hours", "Within 6 hours", "Within 24 hours"],
          },
          {
            id: "bio",
            label: "Short bio",
            type: "textarea",
            placeholder: "Tell patients about your focus and approach…",
            full: true,
          },
        ],
      },
    ],
  },

  pharmacist: {
    role: "pharmacist",
    title: "Pharmacist Referral Application",
    intro:
      "Open exclusively to licensed pharmacists and pharmacy technicians. Verified within 48 hours.",
    contactEmail: "hello@surecova.com",
    steps: [
      {
        title: "Your details",
        fields: [
          { id: "fullName", label: "Full name", type: "text", placeholder: "Jane Doe" },
          { id: "email", label: "Email address", type: "email", placeholder: "you@email.com" },
          { id: "phone", label: "Phone number", type: "tel", placeholder: "+234 …" },
          {
            id: "role",
            label: "Role",
            type: "select",
            options: ["Pharmacist", "Pharmacy technician"],
          },
        ],
      },
      {
        title: "Pharmacy & verification",
        subtitle: "We verify with your registration certificate.",
        fields: [
          { id: "pharmacy", label: "Pharmacy name", type: "text", placeholder: "City Pharmacy" },
          { id: "regNo", label: "Registration certificate no.", type: "text", placeholder: "Reg no." },
          { id: "country", label: "Country", type: "text", placeholder: "Ghana" },
          { id: "certFile", label: "Upload registration certificate", type: "file", full: true },
        ],
      },
    ],
  },

  hospital: {
    role: "hospital",
    title: "Hospital Partnership Application",
    intro:
      "Become the continuity-of-care infrastructure for your discharged patients. Our team will follow up to configure your subdomain.",
    contactEmail: "hello@surecova.com",
    steps: [
      {
        title: "Primary contact",
        fields: [
          { id: "fullName", label: "Full name", type: "text", placeholder: "Jane Doe" },
          { id: "role", label: "Your role / title", type: "text", placeholder: "Medical Director" },
          { id: "email", label: "Work email", type: "email", placeholder: "you@hospital.com" },
          { id: "phone", label: "Phone number", type: "tel", placeholder: "+234 …" },
        ],
      },
      {
        title: "Hospital details",
        fields: [
          { id: "hospital", label: "Hospital name", type: "text", placeholder: "St. Mary's Hospital" },
          { id: "country", label: "Country", type: "text", placeholder: "Nigeria" },
          { id: "beds", label: "Number of beds", type: "number", placeholder: "250" },
          { id: "website", label: "Website", type: "text", placeholder: "https://…" },
        ],
      },
      {
        title: "Partnership",
        subtitle: "You configure the revenue split later — this is a starting point.",
        fields: [
          { id: "hospitalShare", label: "Preferred hospital share (%)", type: "number", placeholder: "30" },
          {
            id: "notes",
            label: "Anything we should know?",
            type: "textarea",
            placeholder: "Volume, departments, timelines…",
            full: true,
          },
        ],
      },
    ],
  },
};
