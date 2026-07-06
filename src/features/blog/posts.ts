export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: { name: string; role: string; avatar: string };
  date: string; // ISO
  readTime: string;
  cover: string;
  content: Block[];
};

export const posts: Post[] = [
  {
    slug: "the-two-doctor-model-explained",
    title: "The two-doctor model, explained",
    excerpt:
      "How a specialist anywhere in the world can treat you — and how your prescription stays legally valid where you live.",
    category: "Care model",
    author: { name: "Dr. Henry N.", role: "Co-Founder & CEO", avatar: "/doc5.jpg" },
    date: "2026-06-28",
    readTime: "5 min read",
    cover: "/doc1.jpg",
    content: [
      { type: "p", text: "For most of history, the doctor who could help you and the doctor legally allowed to treat you had to be the same person. sureCova separates those two roles — and that changes everything." },
      { type: "h2", text: "One personal doctor, anywhere" },
      { type: "p", text: "You subscribe to a specialist who fits your exact condition, wherever they practise. They become your personal doctor: reviewing your history, managing your care, and recommending treatment continuously — not just at a single appointment." },
      { type: "h2", text: "A local doctor authorizes" },
      { type: "p", text: "For cross-border care, a licensed local doctor in your own country reviews your personal doctor's recommendation and signs off instantly. That authorization is what makes your prescription legally valid where you live." },
      { type: "quote", text: "The barrier was never supply. It was infrastructure — geography, licenses, borders, and prescription law." },
      { type: "p", text: "With both doctors in the loop, you can walk into any pharmacy near you and fill your prescription — no questions asked." },
    ],
  },
  {
    slug: "managing-diabetes-across-borders",
    title: "Managing diabetes across borders",
    excerpt:
      "Glucose management, HbA1c tracking, and dietary coaching — all with one doctor who actually knows your history.",
    category: "Chronic care",
    author: { name: "Sara Bello", role: "Dietician & Nutrition", avatar: "/doc4.jpg" },
    date: "2026-06-20",
    readTime: "4 min read",
    cover: "/doc2.jpg",
    content: [
      { type: "p", text: "Diabetes rarely fits into a single clinic visit. It's a daily condition that rewards continuity — and punishes fragmentation." },
      { type: "h2", text: "One doctor, not three clinics" },
      { type: "p", text: "Patients often bounce between a GP, an endocrinologist, and a dietician who never speak to each other. sureCova puts continuous management with one personal doctor who tracks your HbA1c, reviews medication, and coaches your diet over time." },
      { type: "h2", text: "Continuity beats intensity" },
      { type: "p", text: "Small, consistent adjustments made by someone who knows your trend line outperform dramatic interventions made by someone seeing your chart for the first time." },
    ],
  },
  {
    slug: "why-continuity-of-care-matters",
    title: "Why continuity of care matters",
    excerpt:
      "Starting over every visit is exhausting — and dangerous. Here's why keeping the same doctor changes outcomes.",
    category: "Chronic care",
    author: { name: "Dr. Adaeze Okoro", role: "Cardiologist", avatar: "/doc1.jpg" },
    date: "2026-06-12",
    readTime: "6 min read",
    cover: "/user1.jpg",
    content: [
      { type: "p", text: "Every time a patient re-explains their history to a new doctor, information is lost. For chronic conditions, that loss compounds." },
      { type: "h2", text: "The cost of starting over" },
      { type: "p", text: "Continuity means your doctor already knows what you've tried, what worked, and what to watch for. Decisions get faster and safer." },
      { type: "quote", text: "A personal doctor who follows your trend line is worth more than a specialist who sees your chart cold." },
      { type: "p", text: "That's why sureCova subscribers keep the same doctor — even across borders and country moves." },
    ],
  },
  {
    slug: "building-a-global-practice-as-a-doctor",
    title: "Building a global practice as a doctor",
    excerpt:
      "Set your own rate, keep your hospital role, and grow a subscriber base that follows you — not the platform.",
    category: "For doctors",
    author: { name: "Dr. Henry N.", role: "Co-Founder & CEO", avatar: "/doc5.jpg" },
    date: "2026-06-04",
    readTime: "5 min read",
    cover: "/doc5.jpg",
    content: [
      { type: "p", text: "sureCova gives licensed doctors a stable, predictable income stream from a global patient base — without becoming a second full-time job." },
      { type: "h2", text: "You set the terms" },
      { type: "p", text: "You decide your monthly rate, your response window, and your panel size. Most doctors keep their primary hospital or clinic role and treat sureCova as a complementary income stream." },
      { type: "h2", text: "Your patients are yours" },
      { type: "p", text: "Patients subscribe to you specifically. You own the relationship, and your subscriber base follows you. sureCova provides the infrastructure; the patients are yours." },
    ],
  },
  {
    slug: "telemedicine-and-chronic-conditions",
    title: "Telemedicine and chronic conditions",
    excerpt:
      "If it can be managed through conversation, history-taking, results review, and a prescription — it can be managed remotely.",
    category: "Product",
    author: { name: "sureCova Team", role: "Product", avatar: "/doc2.jpg" },
    date: "2026-05-26",
    readTime: "4 min read",
    cover: "/doc4.jpg",
    content: [
      { type: "p", text: "Not everything needs a waiting room. A large share of chronic and non-emergency care is conversation, monitoring, and prescription — exactly what remote care does well." },
      { type: "h2", text: "Beyond prescriptions" },
      { type: "p", text: "sureCova is home to psychologists, dieticians, and nutritionists too — because health is more than prescriptions. Mental health, weight management, and follow-up all fit the model." },
    ],
  },
  {
    slug: "hipaa-and-cross-border-care",
    title: "HIPAA and cross-border care",
    excerpt:
      "Compliance-first isn't a slogan. Here's how sureCova keeps cross-border care legal and your data secure.",
    category: "Compliance",
    author: { name: "sureCova Team", role: "Compliance", avatar: "/user2.jpg" },
    date: "2026-05-18",
    readTime: "5 min read",
    cover: "/user2.jpg",
    content: [
      { type: "p", text: "Cross-border care only works if it's legal and private by design. That's the part everyone else skipped — and the part we started with." },
      { type: "h2", text: "Compliance-first prescriptions" },
      { type: "p", text: "A local authorization step keeps prescriptions valid in your jurisdiction, while your records are handled under HIPAA-grade privacy and security." },
      { type: "quote", text: "A subscription model gives patients and doctors what they actually want: continuity — without cutting legal corners." },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
