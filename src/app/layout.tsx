import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans, Outfit } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MotionProvider from "@/motion/MotionProvider";
import { site } from "@/lib/site";
import "./globals.css";

const display = Alexandria({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const logo = Outfit({ subsets: ["latin"], weight: "500", variable: "--font-logo", display: "swap" });

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Cloudrika | Patient growth for dental and aesthetic clinics",
    template: "%s | Cloudrika",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Cloudrika | Patient growth for dental and aesthetic clinics",
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${logo.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-curing focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}.cell{scale:1!important}"}</style>
        </noscript>
        <MotionProvider>
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
