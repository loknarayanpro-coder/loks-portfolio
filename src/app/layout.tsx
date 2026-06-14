import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: {
    template: "%s | M. Lok Narayan",
    default: "M. Lok Narayan | AI-Enhanced Full Stack Developer",
  },
  description: "Portfolio of M. Lok Narayan. Engineering systems that scale. Designing experiences that matter.",
  keywords: ["Full Stack Developer", "AI Integration", "Software Engineer", "React", "Next.js", "Portfolio"],
  openGraph: {
    title: "M. Lok Narayan | Developer Portfolio",
    description: "Engineering systems that scale. Designing experiences that matter.",
    url: "https://loknarayan.dev", // Update this when deployed
    siteName: "M. Lok Narayan Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "M. Lok Narayan | Developer Portfolio",
    description: "Engineering systems that scale. Designing experiences that matter.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
