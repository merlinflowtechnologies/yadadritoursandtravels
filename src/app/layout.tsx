import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { mockReviews, siteInfo } from "@/data/siteData";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";
import { JsonLd } from "@/components/JsonLd";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://yadadritoursandtravels.com"),
  title: {
    default: `${siteInfo.fullBrand} – Best 24 Hours Taxi Service in Hyderabad, Outstation Cabs & Telangana Temple Tour Packages`,
    template: `%s | ${siteInfo.fullBrand}`,
  },
  description:
    "Book 24/7 doorstep taxi services in Hyderabad & Yadagirigutta: local & outstation cabs from Hyderabad, one-way & round-trip taxi with driver, RGIA airport transfers, Hyderabad sightseeing taxi, and Yadagirigutta, Srisailam, Tirupati, Warangal, Basara, Ramappa & Vijayawada tour packages.",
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
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yadadritoursandtravels.com",
    siteName: siteInfo.fullBrand,
    title: `${siteInfo.fullBrand} – 24/7 Hyderabad Taxi, Outstation Cabs & Temple Tour Packages`,
    description:
      "Affordable 24/7 doorstep cab booking in Hyderabad: private car rental with driver, one-way & round-trip outstation taxis, and Telangana temple tour packages to Yadagirigutta, Srisailam, Tirupati, Warangal, Basara, Ramappa & Vijayawada.",
    images: [
      {
        url: "/images/place-yadadri.jpg",
        width: 1000,
        height: 750,
        alt: "Sri Lakshmi Narasimha Swamy Temple at Yadagirigutta – Yadadri Tours & Travels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteInfo.fullBrand} – Hyderabad Taxi, Outstation Cabs & Temple Tours`,
    description:
      "24/7 cab booking in Hyderabad, one-way & round-trip outstation taxis with driver, and Telangana temple tour packages.",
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
  name: siteInfo.fullBrand,
  description:
    "24 hours doorstep taxi services in Hyderabad & Uppal: local cabs, one-way & round-trip outstation taxis with driver, RGIA airport pickups, Hyderabad sightseeing, and Yadagirigutta, Srisailam, Tirupati, Vijayawada, Warangal, Basara & Ramappa Temple tour packages.",
  url: "https://yadadritoursandtravels.com",
  telephone: "+91-63013-48083",
  email: siteInfo.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 11, New Shanthi Nagar, Uppal",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Hyderabad" },
    { "@type": "City", name: "Yadagirigutta" },
    { "@type": "City", name: "Warangal" },
    { "@type": "City", name: "Srisailam" },
    { "@type": "City", name: "Vijayawada" },
    { "@type": "City", name: "Tirupati" },
    { "@type": "City", name: "Basara" },
    { "@type": "State", name: "Telangana" },
    { "@type": "State", name: "Andhra Pradesh" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hyderabad Cab, Outstation Taxi & Temple Tour Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "24 Hours Local & Doorstep Cab Services in Hyderabad",
          description:
            "Affordable private family taxi service, local hourly rentals, car rental with driver, and sightseeing cabs in Hyderabad.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Outstation Cabs from Hyderabad (One-Way & Round Trip)",
          description:
            "Intercity, long-distance, and family outstation taxi service with driver from Hyderabad to Vijayawada, Warangal, Tirupati, Srisailam, Basara, Ramappa Temple, and Yadagirigutta.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Telangana Temple & Pilgrimage Tour Packages",
          description:
            "Dedicated Yadagirigutta tour packages, Srisailam tour packages from Hyderabad, Basara, Ramappa Temple, Bhadrachalam, and Tirupati packages.",
        },
      },
    ],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-navy">
        <JsonLd data={travelAgencyJsonLd} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingContactButtons />
      </body>
    </html>
  );
}
