import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import { SITE_URL } from "./_components/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Resolved at build time (on each request in dev); drop a logo into public/ to swap out the text wordmark.
const hasLogo = existsSync(path.join(process.cwd(), "public", "logo.png"));

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Jennifer's rule: the full name, with "Travel Co.", in every page title.
    default: "Catch Us on Main Street Travel Co. | Elevated Family Travel",
    template: "%s | Catch Us on Main Street Travel Co.",
  },
  description: "Elevated family travel, thoughtfully designed.",
  // "./" resolves to each page's own address.
  alternates: { canonical: "./" },
  // Sharing previews (texts, Facebook, Instagram, LinkedIn). Title and description are left out on
  // purpose: Next fills them from each page's own. The picture is app/opengraph-image.jpg.
  openGraph: {
    type: "website",
    siteName: "Catch Us on Main Street Travel Co.",
    locale: "en_US",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader hasLogo={hasLogo} />
        {children}
        <SiteFooter hasLogo={hasLogo} />
      </body>
    </html>
  );
}
