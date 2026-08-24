import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://john-doe-unreal-dev.vercel.app";
const title = "John Doe | Senior Unreal Engine Developer";
const description =
  "Senior Unreal Engine developer with 10 years of experience shipping high-fidelity games and enterprise simulations. Game development and technical consulting for enterprise teams.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Unreal Engine developer",
    "game development consulting",
    "Unreal Engine consultant",
    "enterprise simulation",
    "C++ game developer",
  ],
  authors: [{ name: "John Doe" }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "John Doe — Unreal Engine Developer",
    type: "website",
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
