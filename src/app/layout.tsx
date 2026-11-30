import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { mockReviews, siteInfo } from "@/data/siteData";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";
import { RoadScrollProgress } from "@/components/RoadScrollProgress";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yadadritoursandtravels.com"),
  title: {
    default: `${siteInfo.fullBrand} – Yadagirigutta Cabs, Pilgrimage Packages & Hyderabad Airport Taxi`,
    template: `%s | ${siteInfo.fullBrand}`,
  },
  description:
    "Book Yadadri Tours & Travels for Yadagirigutta Sri Lakshmi Narasimha Swamy darshan cabs, RGIA Hyderabad airport pickup & drop, Innova Crysta & Tempo Traveller rentals, South India outstation routes, and Srisailam, Tirupati, Shirdi, Badrinath, Kedarnath & Amarnath yatra packages.",
  keywords: [
    "Yadadri Tours and Travels",
    "Yadagirigutta cab booking",
    "Hyderabad to Yadadri taxi",
    "RGIA airport to Yadadri cab",
    "Yadadri temple tour package",
    "Srisailam cab package from Hyderabad",
    "Tirupati tour package from Hyderabad",
    "Hyderabad to Vijayawada Vizag Warangal cab",
    "Badrinath Kedarnath Amarnath Yatra package Hyderabad",
    "Swarnagiri temple cab",
    "Surendrapuri tour cab",
    "Tempo Traveller rental Yadagirigutta",
    "Innova Crysta rental Hyderabad",
    "Telangana pilgrimage tour operator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yadadritoursandtravels.com",
    siteName: siteInfo.fullBrand,
    title: `${siteInfo.fullBrand} – ${siteInfo.tagline}`,
    description:
      "Local & outstation cabs, RGIA airport transfers, Innova Crystas, Tempo Travellers, and sacred pilgrimage tours from Yadadri and Hyderabad.",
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
  name: siteInfo.fullBrand,
  description:
    "24/7 local & outstation cab services, RGIA Hyderabad airport pickups & drops, Tempo Travellers, 28+ Pan-India corridors, and Yadagirigutta, Srisailam, Tirupati, Shirdi, Varanasi, Puri, Rameswaram, Badrinath, Kedarnath & Amarnath pilgrimage tour packages.",
  url: "https://yadadritoursandtravels.com",
  telephone: "+91-63013-48083",
  email: siteInfo.email,
  priceRange: "₹₹",
  areaServed: [
    { "@type": "City", name: "Yadagirigutta" },
    { "@type": "City", name: "Hyderabad" },
    { "@type": "State", name: "Telangana" },
    { "@type": "State", name: "Andhra Pradesh" },
    { "@type": "State", name: "Karnataka" },
    { "@type": "State", name: "Maharashtra" },
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "State", name: "Uttarakhand" },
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
