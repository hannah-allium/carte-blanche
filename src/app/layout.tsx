import type { Metadata, Viewport } from "next";
import { Manrope, Platypi } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const platypi = Platypi({
  subsets: ["latin"],
  variable: "--font-platypi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "carte blanche",
  description: "42 cards · 2 minutes · discover what kind of work fits you",
  openGraph: {
    title: "carte blanche",
    description: "42 cards · 2 minutes · discover what kind of work fits you",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "carte blanche",
    description: "42 cards · 2 minutes · discover what kind of work fits you",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${platypi.variable}`}>
      <body className="antialiased">
        <div className="animated-bg" />
        {children}
      </body>
    </html>
  );
}
