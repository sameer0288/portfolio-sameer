import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";
import { ResumeModal } from "@/components/ResumeModal";
import { ResumeModalProvider } from "@/context/ResumeModalContext";
import { SEO, SITE_URL, personJsonLd } from "@/lib/site";
import { RevealObserver } from "@/components/motion/RevealObserver";

const display = Archivo({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SEO.title, template: "%s | Sameer Ali" },
  description: SEO.description,
  keywords: SEO.keywords,
  authors: [{ name: "Sameer Ali", url: SITE_URL }],
  creator: "Sameer Ali",
  category: "technology",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Sameer Ali",
    title: SEO.title,
    description: SEO.description,
    locale: "en_IN",
    firstName: "Sameer",
    lastName: "Ali",
  },
  twitter: { card: "summary_large_image", title: SEO.shortTitle, description: SEO.description },
  // Paste the code from Google Search Console into GOOGLE_SITE_VERIFICATION to verify ownership.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#f2f1ee",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script adds the "js" class before React hydrates.
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Flags that JS runs before first paint, so scroll-reveal styles never hide content without JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen font-sans">
        <RevealObserver />
        <script
          type="application/ld+json"
          // Static, trusted data; "<" is escaped so it can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
        />
        <ResumeModalProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-[var(--paper)]">
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <ResumeModal />
          <ChatAssistant />
        </ResumeModalProvider>
      </body>
    </html>
  );
}
