export type Doctor = {
  slug: string;
  name: string;
  specialty: string;
  specialtyKey: string;
  country: string;
  flag: string; // /flags/xx.svg code
  rate: number; // USD / month
  rating: number;
  reviews: number;
  img: string;
  languages: string[];
  experience: string;
  online: boolean;
  bio: string;
  manages: string[];
};

export const specialties = [
  "All",
  "Cardiology",
  "Endocrinology",
  "General Practice",
  "Mental Health",
  "Nephrology",
  "Nutrition",
  "Respiratory",
] as const;

export const doctors: Doctor[] = [
  {
    slug: "adaeze-okoro",
    name: "Dr. Adaeze Okoro",
    specialty: "Cardiologist",
    specialtyKey: "Cardiology",
    country: "Nigeria ⇄ UK",
    flag: "ng",
    rate: 30,
    rating: 4.9,
    reviews: 128,
    img: "/doc1.jpg",
    languages: ["English", "Igbo"],
    experience: "14 yrs",
    online: true,
    bio: "Consultant cardiologist focused on hypertension and post-procedure follow-up. Adaeze manages long-term cardiac patients across borders with a calm, thorough approach.",
    manages: ["Hypertension", "Heart disease", "Arrhythmia", "Cholesterol"],
  },
  {
    slug: "kwame-mensah",
    name: "Dr. Kwame Mensah",
    specialty: "Endocrinologist",
    specialtyKey: "Endocrinology",
    country: "Ghana",
    flag: "gh",
    rate: 25,
    rating: 4.8,
    reviews: 96,
    img: "/doc2.jpg",
    languages: ["English", "Twi"],
    experience: "11 yrs",
    online: true,
    bio: "Endocrinologist specialising in diabetes and thyroid care. Kwame pairs medication review with practical, sustainable lifestyle coaching.",
    manages: ["Diabetes", "Thyroid disorders", "PCOS", "Metabolic health"],
  },
  {
    slug: "sara-bello",
    name: "Dr. Sara Bello",
    specialty: "Dietician & Nutrition",
    specialtyKey: "Nutrition",
    country: "United Kingdom",
    flag: "gb",
    rate: 20,
    rating: 4.9,
    reviews: 204,
    img: "/doc4.jpg",
    languages: ["English"],
    experience: "8 yrs",
    online: true,
    bio: "Registered dietician leading medical-grade weight management and nutrition plans for chronic-condition patients.",
    manages: ["Weight management", "Nutrition", "Diabetes diet", "Gut health"],
  },
  {
    slug: "henry-adeyemi",
    name: "Dr. Henry Adeyemi",
    specialty: "General Practitioner",
    specialtyKey: "General Practice",
    country: "Nigeria",
    flag: "ng",
    rate: 18,
    rating: 4.7,
    reviews: 74,
    img: "/doc5.jpg",
    languages: ["English", "Yoruba"],
    experience: "16 yrs",
    online: false,
    bio: "Family physician handling everyday and non-emergency concerns, with a steady hand for follow-up and referrals.",
    manages: ["Primary care", "Follow-up", "Prescriptions", "Referrals"],
  },
  {
    slug: "maria-gomez",
    name: "Dr. Maria Gomez",
    specialty: "Clinical Psychologist",
    specialtyKey: "Mental Health",
    country: "Spain",
    flag: "es",
    rate: 28,
    rating: 4.9,
    reviews: 152,
    img: "/user1.jpg",
    languages: ["English", "Spanish"],
    experience: "12 yrs",
    online: true,
    bio: "Clinical psychologist offering discreet, continuous mental-health support — no waitlist, judgment-free.",
    manages: ["Anxiety", "Depression", "Stress", "Therapy"],
  },
  {
    slug: "tunde-alabi",
    name: "Dr. Tunde Alabi",
    specialty: "Nephrologist",
    specialtyKey: "Nephrology",
    country: "Nigeria ⇄ Canada",
    flag: "ng",
    rate: 32,
    rating: 4.8,
    reviews: 88,
    img: "/user2.jpg",
    languages: ["English"],
    experience: "15 yrs",
    online: true,
    bio: "Nephrologist monitoring chronic kidney disease with careful creatinine review, medication and dietary guidance.",
    manages: ["Kidney disease", "CKD monitoring", "Hypertension", "Dialysis support"],
  },
  {
    slug: "li-wei",
    name: "Dr. Li Wei",
    specialty: "Pulmonologist",
    specialtyKey: "Respiratory",
    country: "China",
    flag: "cn",
    rate: 26,
    rating: 4.9,
    reviews: 110,
    img: "/user3.jpg",
    languages: ["English", "Mandarin"],
    experience: "13 yrs",
    online: false,
    bio: "Respiratory specialist managing asthma and chronic respiratory conditions with proactive trigger and inhaler review.",
    manages: ["Asthma", "COPD", "Respiratory care", "Inhaler review"],
  },
  {
    slug: "sam-koch",
    name: "Dr. Sam Koch",
    specialty: "Endocrinologist",
    specialtyKey: "Endocrinology",
    country: "Germany",
    flag: "de",
    rate: 30,
    rating: 4.8,
    reviews: 67,
    img: "/user4.jpg",
    languages: ["English", "German"],
    experience: "10 yrs",
    online: true,
    bio: "Diabetes-focused endocrinologist with a data-driven approach to glucose management and HbA1c control.",
    manages: ["Diabetes", "Insulin management", "HbA1c control", "Thyroid"],
  },
];

export function getDoctor(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug);
}
