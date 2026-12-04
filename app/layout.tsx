import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-retro",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bacasmas-portfolio.vercel.app"),
  title: "PLAYER 1 // Xavier Vaughn Bacasmas",
  description:
    "Retro game-themed developer portfolio showcasing mobile apps, web projects, and CRUD-centered interfaces.",
  openGraph: {
    title: "PLAYER 1 // Xavier Vaughn Bacasmas",
    description:
      "Mobile & Web Developer building Android apps, Next.js web projects, and clean CRUD-centered interfaces.",
    url: "https://bacasmas-portfolio.vercel.app",
    siteName: "XAVIER.DEV",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PLAYER 1 // Xavier Vaughn Bacasmas",
    description:
      "Mobile & Web Developer building Android apps, Next.js web projects, and clean CRUD-centered interfaces.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${pressStart.variable} ${vt323.variable} scroll-smooth`}
    >
      <body className="bg-[#0d0d1a] text-[#e8e8ff] font-[family-name:var(--font-retro)] antialiased selection:bg-[#00f0ff] selection:text-[#0d0d1a]">
        {children}
      </body>
    </html>
  );
}