import type { Metadata } from "next";
import { Poppins, Bricolage_Grotesque, Caveat } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "sureCova - A personal doctor for every patient, anywhere on earth";
const description =
  "sureCova connects you to a personal doctor anywhere in the world - verified specialists, cross-border care, and legal prescriptions for chronic conditions and beyond.";

const appUrl = process.env.NEXT_PUBLIC_APP_URL 
  ? new URL(process.env.NEXT_PUBLIC_APP_URL)
  : process.env.VERCEL_URL
  ? new URL(`https://${process.env.VERCEL_URL}`)
  : new URL("http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: appUrl,
  title,
  description,
  keywords: [
    "telemedicine",
    "online doctor",
    "cross-border healthcare",
    "virtual healthcare",
    "chronic condition management",
    "international doctor app",
    "digital health",
    "online prescriptions",
    "telehealth platform",
    "medical consultations",
    "global healthcare",
  ],
  authors: [{ name: "CareCova Limited" }],
  creator: "sureCova",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "ADD_YOUR_GOOGLE_CONSOLE_VERIFICATION_KEY_HERE",
  },
  openGraph: {
    title,
    description,
    url: "https://surecova.com",
    siteName: "sureCova",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "sureCova social preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${poppins.variable} ${bricolage.variable} ${caveat.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="flex min-h-full flex-col overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
