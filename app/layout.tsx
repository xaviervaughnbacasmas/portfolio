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
  title: "PLAYER 1 // Pixel Portfolio",
  description: "Retro game-themed developer portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${pressStart.variable} ${vt323.variable} scroll-smooth`}>
      <body className="bg-[#0d0d1a] text-[#e8e8ff] font-[family-name:var(--font-retro)] antialiased selection:bg-[#00f0ff] selection:text-[#0d0d1a]">
        {children}
      </body>
    </html>
  );
}