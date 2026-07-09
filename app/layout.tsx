import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { BUSINESS, SITE_URL } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Trexco — T-Rex Plumbings | Plumbing & Construction, Abuja",
    template: "%s | Trexco — T-Rex Plumbings",
  },
  description:
    "Trexco (T-Rex Plumbings) — plumbing fittings, plumbing construction, installations, maintenance and repairs in Abuja, Nigeria. Plumbing is the critical infrastructure that makes buildings sanitary and livable.",
  keywords: [
    "plumber Abuja",
    "plumbing company Abuja",
    "PPR piping",
    "concealed shower installation",
    "sanitary fittings Abuja",
    "plumbing repairs Abuja",
    "Trexco",
    "T-Rex Plumbings",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: "Trexco — T-Rex Plumbings",
    title: "Trexco — T-Rex Plumbings | Plumbing & Construction, Abuja",
    description:
      "Plumbing fittings, construction, installations, maintenance and repairs in Abuja, Nigeria.",
    images: [
      {
        url: "/images/brand/trex-logo-primary.jpg",
        width: 1280,
        height: 1280,
        alt: "Trex Plumbing logo — silver T-Rex on a navy shield",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Trexco — T-Rex Plumbings | Plumbing & Construction, Abuja",
    description:
      "Plumbing fittings, construction, installations, maintenance and repairs in Abuja, Nigeria.",
    images: ["/images/brand/trex-logo-primary.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * LocalBusiness / Plumber structured data for local SEO.
 * TODO: add "address" (streetAddress, postalCode) and "email" once the
 * owner supplies them — they were not in the company profile.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: BUSINESS.name,
  alternateName: BUSINESS.brandName,
  description: BUSINESS.specialization,
  url: SITE_URL,
  telephone: BUSINESS.phoneE164,
  image: `${SITE_URL}/images/brand/trex-logo-primary.jpg`,
  logo: `${SITE_URL}/images/brand/trex-logo-primary.jpg`,
  areaServed: {
    "@type": "City",
    name: "Abuja",
    containedInPlace: { "@type": "Country", name: "Nigeria" },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abuja",
    addressCountry: "NG",
  },
  sameAs: [BUSINESS.facebook.url],
  priceRange: "₦₦",
  knowsAbout: [
    "Plumbing installations",
    "PPR concealed piping",
    "Concealed shower systems",
    "Sanitary fittings",
    "Plumbing maintenance and repairs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
