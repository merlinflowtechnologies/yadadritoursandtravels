import type { MetadataRoute } from "next";
import {
  allTourAndPilgrimagePackages,
  fleetCategories,
  popularDestinations,
  servicesList,
} from "@/data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://yadadritoursandtravels.com";
  const lastModified = new Date("2026-12-09T00:00:00Z");

  const entries: Array<{
    path: string;
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
    priority: number;
  }> = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/fleet", changeFrequency: "weekly", priority: 0.9 },
    { path: "/packages", changeFrequency: "weekly", priority: 0.9 },
    { path: "/destinations", changeFrequency: "weekly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/gallery", changeFrequency: "weekly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    ...servicesList.map((svc) => ({
      path: svc.exploreHref,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...fleetCategories.map((cab) => ({
      path: `/fleet/${cab.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...allTourAndPilgrimagePackages.map((pkg) => ({
      path: `/packages/${pkg.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...popularDestinations.map((dest) => ({
      path: `/destinations/${dest.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  return entries.map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
