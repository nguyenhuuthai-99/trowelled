import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { RevealObserver } from "@/components/RevealObserver";
import "./globals.css";

// One sharp sans family for everything; headings use its narrower width axis.
const sans = Archivo({ variable: "--font-sans-body", subsets: ["latin"], axes: ["wdth"], display: "swap" });

const title = `${site.name} | Fully Trowelled Tiling, Never Spot Fixed`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "tiler",
    "tiling",
    "bathroom tiling",
    "kitchen splashback",
    "floor tiling",
    "outdoor tiling",
    "waterproofing",
    "bathroom renovation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: "/images/placeholder/hero-stone-bath.jpg", width: 2400, height: 1600, alt: "Freestanding bath in a stone-tiled bathroom" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={sans.variable}
    >
      <head>
        {/* Marks JS as available so scroll-reveal styles only apply when they can be undone. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
        <RevealObserver />
      </body>
    </html>
  );
}
