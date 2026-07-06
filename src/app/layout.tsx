import type { Metadata } from "next";
import { Poppins, Bricolage_Grotesque, Caveat } from "next/font/google";
import "./globals.css";

// Body / normal text
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Main / display font for headings (variable: optical size 12–96, weight 200–800)
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

// Accent font for key words / highlighted text
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "sureCova — A personal doctor for every patient, anywhere on earth",
  description:
    "sureCova connects you to a personal doctor anywhere in the world — verified specialists, cross-border care, and legal prescriptions for chronic conditions and beyond.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${bricolage.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
