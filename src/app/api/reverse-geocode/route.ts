import { SITE_URL } from "@/lib/seoConfig";

interface NominatimAddress {
  road?: string;
  neighbourhood?: string;
  suburb?: string;
  city_district?: string;
  city?: string;
  town?: string;
  village?: string;
  county?: string;
  state_district?: string;
  state?: string;
  postcode?: string;
}

interface NominatimResponse {
  display_name?: string;
  name?: string;
  address?: NominatimAddress;
}

interface KnownAnchor {
  label: string;
  lat: number;
  lon: number;
}

const KNOWN_ANCHORS: KnownAnchor[] = [
  { label: "Yadagirigutta, Telangana", lat: 17.5886, lon: 78.9438 },
  { label: "Swarnagiri, Bhuvanagiri", lat: 17.515, lon: 78.887 },
  { label: "Bhuvanagiri (Bhongir), Telangana", lat: 17.5133, lon: 78.8886 },
  { label: "Alair, Telangana", lat: 17.6486, lon: 79.0519 },
  { label: "Bibinagar, Telangana", lat: 17.4758, lon: 78.7958 },
  { label: "Ghatkesar, Hyderabad", lat: 17.4508, lon: 78.6819 },
  { label: "Uppal, Hyderabad", lat: 17.4058, lon: 78.5591 },
  { label: "LB Nagar, Hyderabad", lat: 17.3457, lon: 78.5522 },
  { label: "Dilsukhnagar, Hyderabad", lat: 17.3688, lon: 78.5247 },
  { label: "Secunderabad, Hyderabad", lat: 17.4399, lon: 78.4983 },
  { label: "Begumpet, Hyderabad", lat: 17.4447, lon: 78.4664 },
  { label: "Khairtabad, Hyderabad", lat: 17.4106, lon: 78.4609 },
  { label: "Ameerpet, Hyderabad", lat: 17.4375, lon: 78.4483 },
  { label: "Banjara Hills, Hyderabad", lat: 17.4156, lon: 78.4347 },
  { label: "Jubilee Hills, Hyderabad", lat: 17.4326, lon: 78.4071 },
  { label: "Madhapur, Hyderabad", lat: 17.4483, lon: 78.3915 },
  { label: "Hitech City, Hyderabad", lat: 17.4435, lon: 78.3772 },
  { label: "Kondapur, Hyderabad", lat: 17.4622, lon: 78.3568 },
  { label: "Gachibowli, Hyderabad", lat: 17.4401, lon: 78.3489 },
  { label: "Kukatpally, Hyderabad", lat: 17.4948, lon: 78.3996 },
  { label: "Miyapur, Hyderabad", lat: 17.4968, lon: 78.3614 },
  { label: "Kompally, Hyderabad", lat: 17.5409, lon: 78.4878 },
  { label: "RGIA Airport (Shamshabad), Hyderabad", lat: 17.2403, lon: 78.4294 },
  { label: "Shamshabad, Hyderabad", lat: 17.2602, lon: 78.3976 },
  { label: "Choutuppal, Telangana", lat: 17.2519, lon: 78.8981 },
  { label: "Charminar, Hyderabad", lat: 17.3616, lon: 78.4747 },
  { label: "Warangal, Telangana", lat: 17.9689, lon: 79.5941 },
  { label: "Karimnagar, Telangana", lat: 18.4386, lon: 79.1288 },
  { label: "Srisailam, Andhra Pradesh", lat: 16.0736, lon: 78.8686 },
  { label: "Vijayawada, Andhra Pradesh", lat: 16.5062, lon: 80.648 },
  { label: "Tirupati, Andhra Pradesh", lat: 13.6288, lon: 79.4192 },
  { label: "Bengaluru, Karnataka", lat: 12.9716, lon: 77.5946 },
  { label: "Pune, Maharashtra", lat: 18.5204, lon: 73.8567 },
  { label: "Chennai, Tamil Nadu", lat: 13.0827, lon: 80.2707 },
];

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const r = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * r * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestAnchor(lat: number, lon: number): string {
  let best: KnownAnchor | null = null;
  let bestDist = Infinity;
  for (const anchor of KNOWN_ANCHORS) {
    const d = haversineKm(lat, lon, anchor.lat, anchor.lon);
    if (d < bestDist) {
      bestDist = d;
      best = anchor;
    }
  }
  if (best && bestDist <= 18) {
    return bestDist <= 3 ? best.label : `Near ${best.label}`;
  }
  const latDir = lat >= 0 ? "N" : "S";
  const lonDir = lon >= 0 ? "E" : "W";
  return `Current Location (${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lon).toFixed(4)}°${lonDir})`;
}

function formatNominatimAddress(data: NominatimResponse): string | null {
  const addr = data.address;
  if (addr) {
    const local =
      addr.neighbourhood ||
      addr.suburb ||
      addr.road ||
      addr.village ||
      data.name;
    const city =
      addr.city ||
      addr.town ||
      addr.city_district ||
      addr.county ||
      addr.state_district;
    const state = addr.state;
    const parts: string[] = [];
    for (const part of [local, city, state]) {
      if (part && !parts.some((p) => p.toLowerCase() === part.toLowerCase())) {
        parts.push(part);
      }
    }
    if (parts.length > 0) {
      return parts.slice(0, 3).join(", ");
    }
  }
  if (data.display_name) {
    return data.display_name
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3)
      .join(", ");
  }
  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const latRaw = searchParams.get("lat");
  const lonRaw = searchParams.get("lon");

  const lat = Number(latRaw);
  const lon = Number(lonRaw);

  if (
    !latRaw ||
    !lonRaw ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    lat < -90 ||
    lat > 90 ||
    lon < -180 ||
    lon > 180
  ) {
    return Response.json(
      { error: "Valid lat and lon parameters are required." },
      { status: 400 }
    );
  }

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      lat
    )}&lon=${encodeURIComponent(lon)}&zoom=17&addressdetails=1`;

    const res = await fetch(url, {
      headers: {
        "User-Agent": `YadadriToursAndTravels/1.0 (${SITE_URL})`,
        "Accept-Language": "en",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });

    if (res.ok) {
      const data = (await res.json()) as NominatimResponse;
      const formatted = formatNominatimAddress(data);
      if (formatted) {
        return Response.json({
          label: formatted,
          source: "nominatim",
          lat,
          lon,
        });
      }
    }
  } catch {
    // Fall back to built-in nearest landmark lookup below
  }

  return Response.json({
    label: findNearestAnchor(lat, lon),
    source: "fallback",
    lat,
    lon,
  });
}
