import type { Metadata } from "next";
import { Josefin_Sans, Montserrat } from "next/font/google";
import "./globals.css";

const josefinSans = Josefin_Sans({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["100", "300", "400", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-secondary",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kyo Nails | Premium Nail & Brow Bar Frankfurt am Main",
  description: "Exklusives Nagelstudio und Beautysalon in Frankfurt am Main. Kyo Nails bietet professionelle Maniküre, Pediküre, Nageldesign und Wimpern-Styling in Oeder Weg / Nordend. Jetzt Termin buchen!",
  keywords: [
    "Nagelstudio Frankfurt",
    "Nagelstudio Oeder Weg",
    "Nageldesign Oeder Weg",
    "Nagelstudio Frankfurt Nordend",
    "Nageldesign Frankfurt Nordend",
    "Nägel machen lassen Oeder Weg",
    "Maniküre Frankfurt",
    "Pediküre Frankfurt",
    "Wimpern Frankfurt"
  ],
  authors: [{ name: "Kyo Nails Studio" }],
  robots: "index, follow",
  openGraph: {
    title: "Kyo Nails | Premium Nail & Brow Bar Frankfurt",
    description: "Professionelle Maniküre, Pediküre, Nageldesign und Wimpern-Styling in Frankfurt am Main (Oeder Weg / Nordend).",
    url: "https://www.kyonails.de",
    siteName: "Kyo Nails",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${josefinSans.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fff9f9] text-[#2a2424]">
        {children}
      </body>
    </html>
  );
}
