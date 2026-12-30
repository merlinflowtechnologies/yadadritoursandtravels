import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { hyderabadPickupAreas, mockReviews, siteInfo } from "@/data/siteData";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";
import { RoadScrollProgress } from "@/components/RoadScrollProgress";
import { JsonLd } from "@/components/JsonLd";
import {
  CANONICAL_HOST,
  DEFAULT_OG_IMAGE,
  ORG_ID,
  SITE_URL,
  seoConfig,
} from "@/lib/seoConfig";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/manrope-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: siteInfo.fullBrand,
  title: {
    default: `${siteInfo.fullBrand} – 24/7 Taxi Services in Hyderabad, Outstation Cabs & Telangana Temple Tours`,
    template: `%s | ${siteInfo.fullBrand}`,
  },
  description:
    "Best affordable 24-hour taxi & doorstep cab service in Hyderabad. Online cab booking for local hourly cabs, private car rental with driver, one-way & round-trip outstation cabs, RGIA airport pickups, and Telangana temple tour packages to Yadagirigutta, Srisailam, Tirupati, Basara & Ramappa.",
  keywords: [
    "taxi services in hyderabad",
    "best taxi service in hyderabad",
    "cab services in hyderabad",
    "cab booking hyderabad",
    "book taxi in hyderabad",
    "online cab booking hyderabad",
    "car rental with driver hyderabad",
    "local taxi service hyderabad",
    "24 hours taxi service hyderabad",
    "affordable taxi service hyderabad",
    "private taxi in hyderabad",
    "family cab service hyderabad",
    "one way taxi hyderabad",
    "round trip taxi hyderabad",
    "doorstep cab service hyderabad",
    "outstation cabs from hyderabad",
    "outstation taxi service hyderabad",
    "hyderabad outstation cab booking",
    "one way outstation taxi hyderabad",
    "round trip cab hyderabad",
    "intercity taxi service hyderabad",
    "family outstation cab hyderabad",
    "private car rental hyderabad",
    "long distance taxi hyderabad",
    "outstation car with driver hyderabad",
    "hyderabad to yadagirigutta cab",
    "hyderabad to srisailam taxi",
    "hyderabad to tirupati cab",
    "hyderabad to vijayawada taxi",
    "hyderabad to warangal cab",
    "hyderabad to basara taxi",
    "hyderabad to ramappa temple cab",
    "hyderabad sightseeing taxi",
    "yadagirigutta tour packages",
    "srisailam tour packages from hyderabad",
    "telangana temple tour packages",
    "RGIA airport taxi Hyderabad",
    "Innova Crysta rental Hyderabad",
    "Tempo Traveller hire Hyderabad",
  ],
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "48x48" }],
    shortcut: "/favicon.ico",
  },
  ...(seoConfig.googleSiteVerification
    ? { verification: { google: seoConfig.googleSiteVerification } }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: siteInfo.fullBrand,
    title: `${siteInfo.fullBrand} – ${siteInfo.tagline}`,
    description:
      "Local & outstation cabs, RGIA airport transfers, Innova Crystas, Tempo Travellers, and sacred pilgrimage tours from Yadadri and Hyderabad.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteInfo.fullBrand} – ${siteInfo.tagline}`,
    description:
      "Trusted Yadagirigutta & Hyderabad cab services, airport transfers, and South India pilgrimage packages.",
    images: ["/images/place-yadadri.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const travelAgencyJsonLd = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness"],
  "@id": ORG_ID,
  additionalType: "https://schema.org/TaxiService",
  name: siteInfo.fullBrand,
  alternateName: [CANONICAL_HOST, "YadadriToursAndTravels.com"],
  description:
    "24/7 cab service in Hyderabad, Secunderabad, Uppal, LB Nagar, RGIA Shamshabad Airport, Yadagirigutta & nearby Telangana hubs. Local hourly rentals, Innova Crystas, Tempo Travellers, 28+ outstation corridors, and All-India pilgrimage yatras.",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/logo.png`,
    width: 876,
    height: 464,
  },
  image: [
    `${SITE_URL}/images/place-yadadri.jpg`,
    `${SITE_URL}/images/hero-yadadri.jpg`,
    `${SITE_URL}/images/fleet-crysta-sunset.jpg`,
  ],
  telephone: "+91-63013-48083",
  email: siteInfo.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Temple Hill Road, Yadagirigutta",
    addressLocality: "Yadagirigutta",
    addressRegion: "Telangana",
    postalCode: "508115",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.5886,
    longitude: 78.9438,
  },
  ...(seoConfig.googleMapsUrl ? { hasMap: seoConfig.googleMapsUrl } : {}),
  knowsAbout: [
    "24/7 Hyderabad Taxi Service",
    "Yadagirigutta Temple Tour Packages",
    "RGIA Shamshabad Airport Cab Pickup and Drop",
    "Outstation Cabs and One-Way Drops",
    "Innova Crysta and Tempo Traveller Rentals",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-63013-48083",
    contactType: "reservations",
    areaServed: "IN",
    availableLanguage: ["English", "Telugu", "Hindi"],
  },
  areaServed: [
    ...hyderabadPickupAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    { "@type": "City", name: "Hyderabad" },
    { "@type": "State", name: "Telangana" },
    { "@type": "State", name: "Andhra Pradesh" },
    { "@type": "Country", name: "India" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: mockReviews.length,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hyderabad Cab, Outstation & Telangana Temple Taxi Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "24/7 Local & Doorstep Taxi Service in Hyderabad",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Outstation Cabs, One-Way & Round-Trip Car Rental with Driver Hyderabad",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Telangana Temple Tour Packages (Yadagirigutta, Srisailam, Basara, Ramappa)",
        },
      },
    ],
  },
  ...(seoConfig.sameAsUrls.length > 0 ? { sameAs: seoConfig.sameAsUrls } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-navy">
        {seoConfig.gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${seoConfig.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(seoConfig.gaMeasurementId)});`}
            </Script>
          </>
        )}
        <RoadScrollProgress />
        <JsonLd data={travelAgencyJsonLd} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingContactButtons />
      </body>
    </html>
  );
}
