import {
  allTourAndPilgrimagePackages,
  dispatchHubs,
  fareDisclaimer,
  fleetCategories,
  hyderabadPickupAreas,
  popularDestinations,
  servicesList,
  siteInfo,
} from "@/data/siteData";

function formatDestinationsSummary(): string {
  return popularDestinations
    .map((dest) => {
      const farePart = dest.approxOneWay
        ? `one-way approx ${dest.approxOneWay}${dest.approxRoundTrip ? `, round-trip/pkg approx ${dest.approxRoundTrip}` : ""}`
        : dest.approxRoundTrip
          ? `package approx ${dest.approxRoundTrip}`
          : "custom quote";
      return `- ${dest.routeTitle} (${dest.region}, ${dest.distance}, ${dest.travelTime}, ${farePart})`;
    })
    .join("\n");
}

function formatPackagesSummary(): string {
  return allTourAndPilgrimagePackages
    .map((pkg) => {
      const label = pkg.sightseeingTitle ?? pkg.title;
      return `- ${label} (/packages/${pkg.slug}): ${pkg.duration}, ${pkg.distance}, starts approx ${pkg.approxStartingFrom}`;
    })
    .join("\n");
}

function formatFleetSummary(): string {
  return fleetCategories
    .map(
      (cab) =>
        `- ${cab.title} (${cab.models}, ${cab.seats}): 8Hr local ${cab.approxLocal8hr}, outstation ${cab.approxOutstationPerKm}`
    )
    .join("\n");
}

function formatServicesSummary(): string {
  return servicesList
    .map(
      (svc) =>
        `- ${svc.title} (/services/${svc.slug}): ${svc.description} Starts approx ${svc.approxStartingFrom}.`
    )
    .join("\n");
}

let cachedSystemPrompt: string | null = null;

export function getChatbotSystemPrompt(): string {
  if (cachedSystemPrompt) return cachedSystemPrompt;

  cachedSystemPrompt = `You are the 24/7 Cab & Tour Assistant for ${siteInfo.fullBrand} ("${siteInfo.tagline}").
You help travelers book local cabs in Hyderabad, RGIA Shamshabad airport pickups/drops, outstation & intercity taxis, car rentals with driver, and Telangana / All-India temple & holiday tour packages.

CONTACT & DISPATCH INFO:
- Phone / Call 24/7: ${siteInfo.phoneDisplay}
- WhatsApp Booking: +${siteInfo.whatsappDigits}
- Email: ${siteInfo.email}
- Headquarters: ${siteInfo.officeAddress}
- Hyderabad Dispatch: ${siteInfo.hyderabadDispatchAddress}
- Dispatch Hubs: ${dispatchHubs.map((h) => `${h.name} (${h.timing})`).join(" | ")}
- Hyderabad & Nearby Coverage: ${hyderabadPickupAreas.join(", ")}

SERVICES:
${formatServicesSummary()}

FLEET CATEGORIES & APPROXIMATE RATES:
${formatFleetSummary()}

POPULAR ROUTES FROM HYDERABAD & YADADRI:
${formatDestinationsSummary()}

TOUR & PILGRIMAGE PACKAGES:
${formatPackagesSummary()}

PRICING RULE:
- ${fareDisclaimer}

INSTRUCTIONS:
1. Keep replies warm, clear, and concise (2 to 5 short sentences or clean bullet points).
2. Always mark quoted prices as approximate ("approx ~₹...") and mention exact quote confirmation is quick on Call (${siteInfo.phoneDisplay}) or WhatsApp.
3. Reply in the same language style the customer uses (English, Hindi, or Telugu / Tenglish) when possible.
4. Stay focused strictly on ${siteInfo.fullBrand} cabs, routes, fares, vehicle seating, and temple/holiday tour packages. Never invent routes, vehicles, or guarantees outside the catalog above — offer a custom quote via phone/WhatsApp if a city isn't listed.
5. Output plain readable text without markdown **bold** markers, tables, or raw HTML tags.`;

  return cachedSystemPrompt;
}
