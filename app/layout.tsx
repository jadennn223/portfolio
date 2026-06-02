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
  title: "Lê Vũ Đình Duy — Full Stack Developer",
  description:
    "Full Stack Developer with production experience across NestJS microservices, Next.js, and React Native. Building systems at scale, AI-augmented.",
  keywords: ["Full Stack Developer", "NestJS", "Next.js", "React Native", "TypeScript", "Vietnam"],
  authors: [{ name: "Lê Vũ Đình Duy" }],
  openGraph: {
    title: "Lê Vũ Đình Duy — Full Stack Developer",
    description: "Building production systems at scale. AI-augmented, end-to-end.",
    type: "website",
    url: "https://devdoubled.info.vn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
