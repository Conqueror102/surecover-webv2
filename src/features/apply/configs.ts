export type Field = {
  id: string;
  label: string;
  type:
    | "text"
    | "email"
    | "tel"
    | "number"
    | "select"
    | "textarea"
    | "file"
    | "checkbox";
  placeholder?: string;
  options?: string[];
  full?: boolean;
  required?: boolean;
  accept?: string;
};

export type Step = {
  title: string;
  subtitle?: string;
  fields: Field[];
};

export type ApplyConfig = {
  role: string;
  /** Short label for the role selector (e.g. "Doctor"). */
  label: string;
  title: string;
  intro: string;
  contactEmail: string;
  /** Waitlist flows show waitlist-appropriate confirmation copy. */
  waitlist?: boolean;
  steps: Step[];
};

export const applyConfigs: Record<string, ApplyConfig> = {
  doctor: {
    role: "doctor",
    label: "Doctor",
    waitlist: true,
    title: "Join the Doctor Waitlist",
    intro:
      "Be first in line when sureCova opens to doctors in your region. Takes about 3 minutes — full onboarding happens in the app.",
    contactEmail: "doctors@surecova.com",
    steps: [
      {
        title: "Core details",
        subtitle: "The essentials to verify your practice.",
        fields: [
          { id: "fullName", label: "Full name", type: "text", placeholder: "Dr. Jane Doe" },
          { id: "email", label: "Email", type: "email", placeholder: "you@email.com" },
          { id: "phone", label: "Phone number", type: "tel", placeholder: "+234 …" },
          { id: "license", label: "Medical license number", type: "text", placeholder: "License no." },
          {
            id: "issuingBody",
            label: "Issuing body (MDCN or equivalent)",
            type: "text",
            placeholder: "MDCN",
          },
          {
            id: "jurisdiction",
            label: "Country / jurisdiction of licensure",
            type: "text",
            placeholder: "Nigeria",
          },
          {
            id: "specialty",
            label: "Specialty of practice",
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
          { id: "years", label: "Years in practice", type: "number", placeholder: "12" },
          {
            id: "licenseDocument",
            label: "License document",
            type: "file",
            accept: ".pdf,.jpg,.jpeg,.png,.webp",
            required: false,
            full: true,
          },
        ],
      },
      {
        title: "Your practice",
        fields: [
          {
            id: "crossBorder",
            label:
              "Do you currently see patients who travel or live across borders?",
            type: "select",
            options: ["Yes", "No"],
            full: true,
          },
          {
            id: "interest",
            label: "Interested in",
            type: "select",
            options: [
              "Personal Doctor role",
              "Prescribing Doctor role",
              "Both",
            ],
          },
          {
            id: "setting",
            label: "Practice setting",
            type: "select",
            options: [
              "Private clinic",
              "Hospital",
              "Existing telemedicine",
              "NGO / locum",
            ],
          },
          {
            id: "availability",
            label: "Availability",
            type: "select",
            options: ["Full-time", "Part-time", "Weekends only"],
          },
        ],
      },
      {
        title: "A little more",
        fields: [
          {
            id: "why",
            label: "Why sureCova?",
            type: "select",
            options: [
              "Extra income",
              "Flexible hours",
              "Interest in chronic care",
              "Other",
            ],
          },
          {
            id: "referral",
            label: "How did you hear about us?",
            type: "text",
            placeholder: "LinkedIn, a colleague…",
            full: true,
          },
        ],
      },
    ],
  },

  pharmacist: {
    role: "pharmacist",
    label: "Pharmacist",
    waitlist: true,
    title: "Join the Pharmacist Waitlist",
    intro:
      "Be first in line for the sureCova referral & fulfillment program. Takes about 3 minutes.",
    contactEmail: "hello@surecova.com",
    steps: [
      {
        title: "Core details",
        fields: [
          { id: "fullName", label: "Full name", type: "text", placeholder: "Jane Doe" },
          { id: "email", label: "Email", type: "email", placeholder: "you@email.com" },
          { id: "phone", label: "Phone", type: "tel", placeholder: "+234 …" },
          { id: "pcnNo", label: "PCN license number", type: "text", placeholder: "PCN/…" },
          { id: "pcnExpiry", label: "PCN license expiry", type: "text", placeholder: "MM/YYYY" },
          { id: "pharmacy", label: "Pharmacy name", type: "text", placeholder: "City Pharmacy" },
          {
            id: "address",
            label: "Pharmacy address",
            type: "text",
            placeholder: "Street, city",
            full: true,
          },
          {
            id: "pharmacyType",
            label: "Pharmacy type",
            type: "select",
            options: ["Community", "Hospital-affiliated", "Chain", "Independent"],
          },
          {
            id: "premisesNo",
            label: "PCN premises registration number",
            type: "text",
            placeholder: "Premises no.",
          },
          {
            id: "pcnDocument",
            label: "PCN certificate or license document",
            type: "file",
            accept: ".pdf,.jpg,.jpeg,.png,.webp",
            required: false,
            full: true,
          },
        ],
      },
      {
        title: "Your pharmacy",
        fields: [
          {
            id: "chronic",
            label:
              "Do you serve a lot of chronic-disease patients (diabetic, hypertensive, etc.)?",
            type: "select",
            options: ["Yes", "No"],
            full: true,
          },
          {
            id: "volume",
            label: "Estimated daily patient volume",
            type: "number",
            placeholder: "80",
          },
          {
            id: "interest",
            label: "Interested in",
            type: "select",
            options: ["Referral program", "Fulfillment partner", "Both"],
          },
        ],
      },
      {
        title: "A little more",
        fields: [
          {
            id: "why",
            label: "Why sureCova?",
            type: "select",
            options: [
              "Extra income via referrals",
              "Partnership opportunity",
              "Other",
            ],
          },
          {
            id: "referral",
            label: "How did you hear about us?",
            type: "text",
            placeholder: "A colleague, social media…",
            full: true,
          },
        ],
      },
    ],
  },

  hospital: {
    role: "hospital",
    label: "Hospital",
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
