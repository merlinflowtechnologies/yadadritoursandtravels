import type { MetadataRoute } from "next";
import {
  allTourAndPilgrimagePackages,
  fleetCategories,
  popularDestinations,
  servicesList,
} from "@/data/siteData";
import { LAST_CONTENT_UPDATE, SITE_URL } from "@/lib/seoConfig";

function toAbsoluteImages(paths: Array<string | undefined>): string[] {
  const unique = new Set<string>();
  for (const imgPath of paths) {
    if (imgPath && imgPath.startsWith("/")) {
      unique.add(`${SITE_URL}${imgPath}`);
    }
  }
  return Array.from(unique);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_CONTENT_UPDATE);

  const entries: Array<{
    path: string;
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
    priority: number;
    images?: string[];
  }> = [
    {
      path: "",
      changeFrequency: "daily",
      priority: 1.0,
      images: toAbsoluteImages([
        "/images/place-yadadri.jpg",
        "/images/hero-yadadri.jpg",
        "/images/fleet-crysta-sunset.jpg",
        "/images/logo.png",
      ]),
    },
    {
      path: "/services",
      changeFrequency: "weekly",
      priority: 0.9,
      images: toAbsoluteImages(servicesList.map((svc) => svc.image)),
    },
    {
      path: "/fleet",
      changeFrequency: "weekly",
      priority: 0.9,
      images: toAbsoluteImages(fleetCategories.map((cab) => cab.image)),
    },
    {
      path: "/packages",
      changeFrequency: "weekly",
      priority: 0.9,
      images: toAbsoluteImages(allTourAndPilgrimagePackages.map((pkg) => pkg.image)),
    },
    {
      path: "/destinations",
      changeFrequency: "weekly",
      priority: 0.9,
      images: toAbsoluteImages(popularDestinations.map((dest) => dest.image)),
    },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/gallery", changeFrequency: "weekly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    ...servicesList.map((svc) => ({
      path: svc.exploreHref,
      changeFrequency: "weekly" as const,
      priority: 0.85,
      images: toAbsoluteImages([svc.image]),
    })),
    ...fleetCategories.map((cab) => ({
      path: `/fleet/${cab.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: toAbsoluteImages([
        cab.image,
        ...(cab.galleryImages?.map((photo) => photo.src) ?? []),
      ]),
    })),
    ...allTourAndPilgrimagePackages.map((pkg) => ({
      path: `/packages/${pkg.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: toAbsoluteImages([pkg.image]),
    })),
    ...popularDestinations.map((dest) => ({
      path: `/destinations/${dest.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: toAbsoluteImages([dest.image]),
    })),
  ];

  return entries.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    ...(entry.images && entry.images.length > 0 ? { images: entry.images } : {}),
  }));
}
