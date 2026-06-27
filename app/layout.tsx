import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Akshat Kumar — ML & Deep Learning Engineer",
  description:
    "Portfolio of Akshat Kumar, B.Tech CSE student at NIT Patna specializing in Machine Learning, Deep Learning, and AI systems engineering.",
  keywords: [
    "Akshat Kumar",
    "Machine Learning",
    "Deep Learning",
    "NIT Patna",
    "AI Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Akshat Kumar" }],
  openGraph: {
    title: "Akshat Kumar — ML & Deep Learning Engineer",
    description:
      "Portfolio of Akshat Kumar, B.Tech CSE student at NIT Patna specializing in Machine Learning and Deep Learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body style={{ fontFamily: "var(--font-inter, Inter, system-ui, sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}
