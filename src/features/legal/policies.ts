export type LegalSection = {
  title: string;
  body?: string[];
  bullets?: string[];
  table?: {
    headers: [string, string];
    rows: [string, string][];
  };
};

export type LegalPolicy = {
  eyebrow: string;
  title: string;
  description: string;
  effectiveDate: string;
  emergencyNotice?: string;
  sections: LegalSection[];
};

export const termsPolicy: LegalPolicy = {
  eyebrow: "Patient terms",
  title: "Terms of Service",
  description:
    "These Terms govern your use of the SureCova platform, including the mobile application, website, and all related services.",
  effectiveDate: "Version 1.0 - April 2026",
  emergencyNotice:
    "SureCova is not an emergency service. If you are experiencing a life-threatening emergency, chest pain, severe bleeding, difficulty breathing, or sudden loss of consciousness, call your national emergency number or go to the nearest emergency room immediately.",
  sections: [
    {
      title: "Introduction",
      body: [
        'These Terms of Service ("Terms") govern your use of the SureCova platform, including the mobile application, website, and all related services (collectively, the "Service"). By creating an account, you agree to these Terms. Please read them carefully.',
        "SureCova is operated by CareCova Technologies Limited, a company incorporated under the laws of the Federal Republic of Nigeria. Our services are currently available in Nigeria. Where legally permitted, eligible users residing outside Nigeria can access all services subject to applicable laws and licensing requirements.",
      ],
    },
    {
      title: "1. Nature of the Service",
      body: [
        "SureCova is a technology platform that connects patients with licensed medical practitioners for the purpose of chronic disease management and ongoing primary care. SureCova is not itself a medical provider.",
        "The prescribing doctor who issues your prescription is an independent licensed medical practitioner. They exercise independent clinical judgment when reviewing your record and authorising a prescription. SureCova does not direct or influence their clinical decisions.",
      ],
      bullets: [
        "SureCova is a platform connecting you to licensed doctors.",
        "SureCova is not a substitute for emergency care. If you are experiencing a medical emergency, call your national emergency number or go to your nearest emergency facility immediately.",
        "SureCova is not responsible for the clinical judgement or medical decisions of healthcare professionals using the platform.",
      ],
    },
    {
      title: "2. Eligibility",
      bullets: [
        "You must be 18 years of age or older to create an account in your own name.",
        "Accounts for children under 18 must be created by a parent or legal guardian as a Proxy Account.",
        "You must provide accurate and complete registration information.",
        "You must have a valid phone number and email address.",
      ],
    },
    {
      title: "3. Your Subscription",
      body: [
        "A SureCova subscription gives you access to ongoing chat-based consultation with your chosen personal doctor, clinical documentation of your consultations, prescription services through a locally licensed prescribing doctor, lab test ordering and result review, and your complete digital health record.",
        "If you subscribe to a doctor who is not licensed in your country, a cross-border service fee is added to your subscription. This fee funds a locally licensed prescribing doctor in your country who independently reviews and issues your prescriptions. Your subscription invoice will itemise this fee separately. You may cancel and choose a locally licensed doctor at any time.",
        "Subscriptions are billed monthly on the same date as your initial subscription. Payments are processed via Paystack (Nigeria/Ghana/Kenya) or Stripe (UK/International). Failed payments trigger a 7-day grace period during which your access continues. If payment is not resolved within 7 days, your account is suspended. Your medical records remain accessible throughout any suspension.",
        "SureCova may provide AI-assisted features, including health education, consultation summaries, and administrative support. These features are intended to assist users and healthcare providers and do not replace professional medical judgement.",
        "You may cancel your subscription at any time from your account settings. Cancellation takes effect at the end of your current billing cycle. SureCova does not provide prorated refunds for partial months, except where required by applicable consumer protection law. If a doctor becomes unavailable, SureCova will offer a prorated credit for the affected period.",
      ],
    },
    {
      title: "4. Medical Records",
      body: [
        "Your medical records are yours. SureCova maintains your records on your behalf and you have the right to access them at any time from within the app. You may request a complete export of your records in PDF format by contacting privacy@surecova.com.",
        "Prescriptions and healthcare records are retained in accordance with applicable legal and regulatory requirements.",
      ],
    },
    {
      title: "5. Patient Responsibilities",
      bullets: [
        "You must provide accurate health information to your doctor. Withholding information that affects clinical safety is a misuse of the Service.",
        "You must not use the Service for emergencies. Dial your emergency number or attend a hospital in urgent situations.",
        "You must not share your account credentials with others.",
        "You understand that your doctor's advice is based on the information you provide. If you provide inaccurate information, the clinical advice may be inappropriate.",
        "You must not seek prescriptions for controlled substances, substances of abuse, or medications for purposes other than your declared clinical need.",
      ],
    },
    {
      title: "6. Prohibited Conduct",
      body: [
        "You must not harass, threaten, or abuse any doctor or SureCova staff member; impersonate another person; use the Service to obtain prescriptions for third parties without a valid proxy relationship; attempt to circumvent our security systems; use automated tools to access the Service; or post offensive, fraudulent, or misleading content.",
        "SureCova reserves the right to suspend, restrict, or permanently terminate your account, with or without prior notice where permitted by applicable law, if you violate these Terms, engage in fraudulent, abusive, unlawful, or deceptive conduct, misuse the Service, attempt to compromise the security or integrity of the platform, or otherwise threaten the safety, rights, or wellbeing of other users, healthcare professionals, or SureCova. Where appropriate, SureCova may also report suspected unlawful activity to relevant law enforcement or regulatory authorities. Account termination does not affect any legal obligations or rights that have accrued before termination.",
      ],
    },
    {
      title: "7. Service Availability",
      body: [
        "SureCova strives to provide reliable and uninterrupted access to the Service. However, we do not guarantee that the Service will be available at all times or free from interruptions, delays, errors, or technical failures. Access to the Service may be temporarily unavailable due to scheduled maintenance, software updates, security incidents, telecommunications or internet outages, failures of third-party service providers, or events beyond our reasonable control. Where reasonably practicable, SureCova will provide advance notice of planned maintenance that is expected to significantly affect the availability of the Service.",
      ],
    },
    {
      title: "8. Limitation of Liability",
      body: [
        "To the extent permitted by law, SureCova's liability to you is limited to the total subscription fees paid by you in the three months before the event giving rise to the claim. SureCova is not liable for the clinical decisions of doctors on the platform. SureCova is not liable for indirect, consequential, or loss of opportunity claims.",
      ],
    },
    {
      title: "9. Dispute Resolution",
      body: [
        "If you have a dispute, concern, or claim relating to the Service or these Terms, you agree to first contact SureCova and make a good-faith effort to resolve the matter informally by emailing legal@surecova.com or another designated contact address provided by SureCova. If the dispute cannot be resolved through informal discussions within a reasonable period, either party may pursue any rights or remedies available under the applicable laws of the relevant jurisdiction. Nothing in this section limits either party's right to seek urgent legal or equitable relief where necessary or affects any statutory rights that cannot be excluded or limited by law.",
      ],
    },
    {
      title: "10. Governing Law",
      body: [
        "These Terms are governed by the laws of the jurisdiction in which you are resident. Nigerian residents are subject to Nigerian law. UK residents are subject to English and Welsh law. Nothing in these Terms affects your statutory consumer rights in your jurisdiction.",
      ],
    },
    {
      title: "11. Contact",
      body: [
        "SureCova takes concerns about the quality and safety of clinical care seriously. Complaints relating to healthcare services provided through the platform will be reviewed and investigated in accordance with applicable healthcare laws, regulatory requirements, and accepted professional standards. Where appropriate, complaints may be referred to the relevant treating healthcare professional, healthcare institution, or regulatory authority for further review or action.",
        "CareCova Limited. General: hello@surecova.com. Doctors: doctors@surecova.com. Patient Support: support@surecova.com. Privacy: privacy@surecova.com.",
      ],
    },
  ],
};

export const privacyPolicy: LegalPolicy = {
  eyebrow: "Patient privacy",
  title: "Privacy Policy",
  description:
    "This Privacy Policy explains how SureCova collects, uses, stores, and protects your personal and health data.",
  effectiveDate: "Version 1.0 - April 2026",
  sections: [
    {
      title: "Introduction",
      body: [
        "This Privacy Policy explains how SureCova collects, uses, stores, and protects your personal and health data. We take data protection seriously. Your health data is among the most sensitive information in existence, and we treat it accordingly.",
        "This Policy is designed to comply with applicable data protection laws, including the Nigeria Data Protection Act 2023, the EU General Data Protection Regulation (GDPR), and the UK GDPR, where applicable.",
        "Your information may be processed or stored in countries other than your country of residence. Where required by law, SureCova implements appropriate safeguards to protect personal data transferred across borders.",
      ],
    },
    {
      title: "1. Data We Collect",
      body: ["We collect registration, health, transactional, and technical data needed to provide and protect the Service."],
      bullets: [
        "Registration data: full name, date of birth, gender, phone number, email address, country of residence, and optional profile photo.",
        "Health data: declared medical conditions, symptoms, complaints, consultation information, vitals, doctor consultation notes, prescriptions, lab test orders and results, allergies, and medications on record.",
        "Transactional data: subscription payment records, including amounts, dates, and payment method. Card numbers are held by our payment processor.",
        "Technical data: IP address, device type, browser, operating system, session logs, access times, unique user ID, device ID, and push notification tokens.",
      ],
    },
    {
      title: "2. How We Use Your Data",
      table: {
        headers: ["Purpose", "Legal basis"],
        rows: [
          ["Providing the telehealth service", "Contract performance"],
          ["Storing your medical records", "Contract performance + legal obligation"],
          ["Sharing records with your doctor and prescribing doctor", "Contract performance + your consent at onboarding"],
          ["Processing subscription payments", "Contract performance"],
          ["Sending appointment and prescription reminders", "Legitimate interest"],
          ["Improving the platform", "Legitimate interest (anonymised data only)"],
          ["Complying with regulatory requests", "Legal obligation"],
          ["Responding to complaints", "Legal obligation + legitimate interest"],
        ],
      },
    },
    {
      title: "3. Who We Share Your Data With",
      bullets: [
        "Your personal doctor: your full medical record is accessible to the doctor you subscribe to.",
        "Your prescribing doctor: when a prescription is requested, they receive access to your medical record scoped to what is clinically relevant. Every access is logged.",
        "Paystack / Stripe: payment processing only. They do not receive your health data.",
        "AWS: secure cloud storage of your encrypted records.",
        "Firebase: push notification delivery. Notification content is minimal and does not include clinical information.",
      ],
      body: [
        "We may disclose information where required by law, court order, or lawful requests from regulatory or public authorities.",
        "We do not sell your health data. We do not share your health data with advertisers, ad networks, or third-party analytics services.",
      ],
    },
    {
      title: "4. Data Security",
      bullets: [
        "All data is encrypted in transit (TLS 1.3) and at rest (AES-256).",
        "Clinical records are cryptographically hashed on creation, so any tampering is detectable.",
        "Access to patient records is logged in a tamper-evident audit trail.",
        "Doctors can only access records of their own subscribed patients.",
        "Prescribing doctors can only access records of patients whose prescriptions are routed to them.",
        "SureCova staff access to production data requires multi-factor authentication and is logged.",
      ],
      body: [
        "If a personal data breach occurs that is likely to result in a risk to your rights or freedoms, SureCova will investigate the incident and notify affected individuals and relevant regulatory authorities where required by applicable law.",
        "SureCova may use artificial intelligence to assist with functions such as clinical documentation, health education, appointment reminders, and other support services. AI-generated outputs are intended to support healthcare delivery and do not replace the independent professional judgment of licensed healthcare practitioners.",
      ],
    },
    {
      title: "5. Your Rights",
      body: [
        "Under applicable data protection law, you have the right to access, rectify, erase, port, restrict, and object to certain processing of your personal data. Clinical records may only be amended through your doctor, and deletion is subject to legal retention requirements.",
        "You also have the right to lodge a complaint with the relevant data protection authority in your country if you believe your personal data has been processed unlawfully.",
        "To exercise any right, email privacy@surecova.com. We will respond within 30 days.",
      ],
    },
    {
      title: "6. Data Retention",
      bullets: [
        "Active account data is retained for the duration of the subscription.",
        "Post-cancellation medical records remain accessible in read-only mode for 12 months.",
        "Prescriptions and other records are retained for the period required under applicable healthcare, tax, and data protection laws.",
        "Payment records are retained for 7 years for tax compliance.",
        "Deleted account personal data is anonymised within 90 days, except where legal retention applies.",
      ],
    },
    {
      title: "7. Consent",
      body: [
        "At registration, you provide explicit consent for SureCova to process your health data for the purposes described in this Policy. You may withdraw consent at any time by cancelling your subscription and requesting data deletion. Withdrawal of consent does not affect the lawfulness of prior processing.",
      ],
    },
    {
      title: "8. Cookies",
      body: [
        "The SureCova website uses essential cookies for session management and security. We do not use advertising or tracking cookies. Cookie preferences can be managed from your browser settings.",
      ],
    },
    {
      title: "9. Updates to This Policy",
      body: [
        "We will notify you by email and in-app notification at least 30 days before making material changes to this Policy. Continued use of the Service after the effective date constitutes acceptance of the updated Policy.",
      ],
    },
  ],
};
