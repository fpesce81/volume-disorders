import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Volume Disorders Core Curriculum 2025",
  description: "Comprehensive learning platform for nephrologists covering volume disorders, physiology, and clinical management strategies.",
  keywords: ["nephrology", "volume disorders", "fluid management", "kidney", "medical education", "core curriculum"],
  authors: [{ name: "Nayan Arora" }, { name: "Sarah F. Sanghavi" }],
  openGraph: {
    title: "Volume Disorders Core Curriculum 2025",
    description: "Comprehensive learning platform for nephrologists covering volume disorders, physiology, and clinical management strategies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
