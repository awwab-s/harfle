import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Rubik,
  Cairo,
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import "./globals.css";
import { arabicFont, englishFont } from "@/lib/fonts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harfle!",
  description: "Multilingual wordle game for Urdu & Farsi.",
  icons: {
    // icon: "/abjad.svg",
    icon: "/harf.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${arabicFont.className} bg-[#121213] text-white min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
