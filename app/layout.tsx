import type { Metadata } from "next";
import { Archivo, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { DaylightButton } from "@/components/ui/DaylightButton";
import { ViewTransitionProvider } from "@/components/motion/ViewTransitionProvider";
import { faqs, profile } from "@/lib/content";
import { faqJsonLd, personJsonLd, SITE_URL } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = `${profile.name} | Architect`;
const description =
  "Altamash Bari is an architect designing healthcare, transit, high-rise, and commercial architecture across India and the UAE. Explore selected works, from a 300-bed hospital to award-winning towers.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Altamash Bari",
    "Altamash Bari architect",
    "architect portfolio",
    "architecture portfolio",
    "Lucknow architect",
    "Mumbai architect",
    "India architect",
    "healthcare architecture",
    "high-rise architecture",
    "mixed-use architecture",
    "BIM architect",
    "Architect Hafeez Contractor",
    "Integral University architecture",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical: "/" },
  category: "Architecture",
  openGraph: {
    type: "profile",
    siteName: profile.name,
    title,
    description,
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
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
      className={`${cormorant.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Skip to content
        </a>
        <ViewTransitionProvider>
          <CustomCursor />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <DaylightButton />
        </ViewTransitionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
        />
      </body>
    </html>
  );
}
