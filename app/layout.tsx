import type { Metadata } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Cottage Playhouse | Preschool in Montclair, Oakland",
  description:
    "A family-owned preschool in the heart of Montclair, Oakland. Nurturing early education for children ages 2–5 in a home-like environment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${nunito.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
