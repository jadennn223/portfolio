import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { PROFILE } from "@/lib/content";
import "./globals.css";

const barlow = Barlow({ variable: "--font-barlow", weight: ["400", "500", "600", "700"], subsets: ["latin", "vietnamese"] });
const condensed = Barlow_Condensed({ variable: "--font-condensed", weight: ["600", "700"], subsets: ["latin", "vietnamese"] });

const title = `${PROFILE.name} — ${PROFILE.role}`;
const description = "Ride a delivery bike through Saigon to see the work of a full-stack developer: payments, sign-in and AI features shipped to production.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.url),
  title,
  description,
  authors: [{ name: PROFILE.name }],
  openGraph: { title, description, type: "website", url: PROFILE.url },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${condensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
