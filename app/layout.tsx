import type { Metadata } from "next";
import {
  Playfair_Display,
  Libre_Franklin,
  Special_Elite,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";

// Big newspaper headline serif (masthead + headlines)
const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  style: ["normal", "italic"],
});

// Body copy serif (article text)
const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

// Sans for labels, kickers, nav (Franklin Gothic vibe)
const libreFranklin = Libre_Franklin({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

// Typewriter for datelines / classified stamps
const specialElite = Special_Elite({
  variable: "--font-typewriter",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "The Daily Press — Marcus Quill, Graphic Designer",
  description:
    "The Daily Press: services, packages and featured work from award-winning graphic designer Marcus Quill. Branding, identity, print and digital design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSerif.variable} ${libreFranklin.variable} ${specialElite.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
