function normalizeHttpUrl(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function normalizeGaId(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return /^(G|AW|GT)-[A-Z0-9-]+$/i.test(trimmed) ? trimmed : undefined;
}

const googleMapsUrl = normalizeHttpUrl(
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL
);
const instagramUrl = normalizeHttpUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL);
const facebookUrl = normalizeHttpUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL);

export const socialLinks = [
  googleMapsUrl ? { label: "Google Maps", href: googleMapsUrl } : null,
  instagramUrl ? { label: "Instagram", href: instagramUrl } : null,
  facebookUrl ? { label: "Facebook", href: facebookUrl } : null,
].filter((item): item is { label: string; href: string } => item !== null);

export const seoConfig = {
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  gaMeasurementId: normalizeGaId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
  sameAsUrls: socialLinks.map((item) => item.href),
} as const;

export const DEFAULT_OG_IMAGE = {
  url: "/images/place-yadadri.jpg",
  width: 1000,
  height: 750,
  alt: "Sri Lakshmi Narasimha Swamy Temple at Yadagirigutta – Yadadri Tours & Travels",
} as const;
