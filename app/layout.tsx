import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Piyush Kumar — Full-Stack & AI Engineer",
  description:
    "Playful neo-brutalist portfolio of Piyush Kumar — building multi-agent AI systems, RAG pipelines, and full-stack web apps.",
  keywords: [
    "Piyush Kumar",
    "Full-Stack Engineer",
    "AI Engineer",
    "Next.js",
    "Langflow",
    "RAG",
    "FastAPI",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${plusJakartaSans.variable} h-full`}
    >
      <body className="min-h-full bg-[#F6EBD8] text-[#2E1C17] antialiased selection:bg-[#FFD400] selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
