export const siteInfo = {
  brandTop: "Yadadri",
  brandBottom: "TOURS & TRAVELS",
  fullBrand: "Yadadri Tours & Travels",
  tagline: "Your Journey, Our Responsibility",
  phoneDisplay: "+91 63013 48083",
  phoneHref: "tel:+916301348083",
  whatsappDigits: "916301348083",
  email: "kemidi.upendar@gmail.com",
  officeAddress:
    "Temple Hill Road, Yadagirigutta, Yadadri Bhuvanagiri, Telangana 508115",
  hyderabadDispatchAddress:
    "Uppal, LB Nagar, Secunderabad, Khairtabad & RGIA Shamshabad Dispatch Network, Hyderabad",
  footerTagline:
    "Clean AC cabs, 24/7 RGIA airport transfers, local hourly packages, and Pan-India pilgrimage & outstation journeys across Telangana, South, West, East & North India.",
} as const;

export const fareDisclaimer =
  "Fares are approximate and subject to change based on pickup location, travel dates, tolls, parking & permits. Final quote confirmed on booking.";

export interface DispatchHub {
  name: string;
  badge: string;
  address: string;
  timing: string;
  coverage: string;
}

export const dispatchHubs: DispatchHub[] = [
  {
    name: "Yadagirigutta Main Hub",
    badge: "Headquarters",
    address:
      "Main Temple Approach Road, Yadagirigutta, Yadadri Bhuvanagiri Dist., Telangana 508115",
    timing: "24/7 Darshan & Local Cab Dispatch",
    coverage: "Yadadri Hill Shrine, Swarnagiri, Surendrapuri, Bhongir",
  },
  {
    name: "Hyderabad City Dispatch",
    badge: "Metro Pickup",
    address:
      "Active Chauffeur Hubs at Uppal, LB Nagar, Secunderabad, Khairtabad & Hitech City",
    timing: "15–30 Min Citywide Pickup",
    coverage: "All GHMC Zones, Railway Stations, IT Corridor & Hotels",
  },
  {
    name: "RGIA Airport Express Desk",
    badge: "Airport 24/7",
    address:
      "Rajiv Gandhi International Airport (RGIA) Arrivals Zone, Shamshabad, Hyderabad 500409",
    timing: "Flight-Tracked Meet & Greet",
    coverage: "Direct Airport ⇄ Yadadri, Hyderabad & Outstation Drops",
  },
];

export const hyderabadPickupAreas = [
  "Yadagirigutta",
  "RGIA Airport (Shamshabad)",
  "Uppal",
  "LB Nagar",
  "Secunderabad",
  "Hitech City",
  "Gachibowli",
  "Madhapur",
  "Jubilee Hills",
  "Banjara Hills",
  "Khairtabad",
  "Kukatpally",
  "Miyapur",
  "Dilsukhnagar",
  "Kompally",
  "Ghatkesar",
  "Bhuvanagiri (Bhongir)",
  "Bibinagar",
  "Choutuppal",
  "Alair",
] as const;

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${siteInfo.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export const defaultWhatsAppUrl = buildWhatsAppEnquiryUrl(
  "Hello Yadadri Tours & Travels, I'd like to enquire about cab availability and rates."
);

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Tour Packages", href: "/packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const bookingServiceTabs = [
  "Local Travel",
  "Airport Transfer",
  "Outstation",
  "Pilgrimage Tours",
  "Tour Packages",
  "Hourly Rentals",
] as const;

export const hourlyPackageOptions = [
  "4 Hrs / 40 Km",
  "8 Hrs / 80 Km",
  "12 Hrs / 120 Km",
] as const;

export const quickRoutePresets = [
  {
    label: "Hyderabad ⇄ Yadagirigutta",
    service: "Pilgrimage Tours",
    tripType: "Round Trip",
    pickup: "Hyderabad",
    destination: "Yadagirigutta Temple",
  },
  {
    label: "RGIA Airport ⇄ Yadadri",
    service: "Airport Transfer",
    tripType: "One Way",
    pickup: "RGIA Airport, Shamshabad",
    destination: "Yadagirigutta",
  },
  {
    label: "8 Hr / 80 Km Local",
    service: "Hourly Rentals",
    tripType: "Round Trip",
    pickup: "Hyderabad City",
    destination: "Local 8 Hrs / 80 Km Package",
  },
  {
    label: "Hyderabad ⇄ Srisailam",
    service: "Pilgrimage Tours",
    tripType: "Round Trip",
    pickup: "Hyderabad",
    destination: "Srisailam Mallikarjuna Temple",
  },
] as const;

export const tripTypes = [
  "One Way",
  "Round Trip",
  "Multi-Day Trip",
] as const;

export const vehiclePreferences = [
  "Any vehicle",
  "Maruti Suzuki Vitara Brezza",
  "Maruti Suzuki Swift",
  "Maruti Suzuki Dzire",
  "Maruti Suzuki Ertiga",
  "Toyota Innova Crysta",
  "Toyota Camry",
  "Force Motors Urbania",
  "Force Tempo Traveller (12–17 Seater)",
] as const;

export interface ServiceRateRow {
  label: string;
  approxRate: string;
  detail: string;
}

export interface ServiceQuickLink {
  label: string;
  href: string;
  sublabel: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  exploreHref: string;
  tag: string;
  approxStartingFrom: string;
  billingModel: string;
  highlights: string[];
  rateBreakdown: ServiceRateRow[];
  relatedLinks: ServiceQuickLink[];
}

export const servicesList: ServiceItem[] = [
  {
    slug: "local-cab-services",
    title: "Local Cab Services",
    description:
      "24/7 doorstep local taxi service in Hyderabad (4Hr/40Km, 8Hr/80Km, 12Hr/120Km) for affordable family errands, office travel & temple visits.",
    image: "/images/fleet-brezza-threequarter.jpg",
    alt: "Maruti Suzuki Vitara Brezza compact SUV parked for 24/7 local cab rides in Hyderabad",
    exploreHref: "/services/local-cab-services",
    tag: "24Hr Doorstep Taxi",
    approxStartingFrom: "~₹1,400",
    billingModel: "24/7 Local Taxi Service Hyderabad • 4Hr, 8Hr & 12Hr Slabs",
    highlights: [
      "Doorstep cab service in Hyderabad with 15–30 min GHMC & Yadadri pickup",
      "Affordable private & family taxi in Hyderabad across multiple daily stops",
      "Chauffeur stays with you across shopping malls, hospitals, offices & temples",
      "Instant online cab booking across Hatchbacks, Sedans, Ertiga, Innova Crysta & Tempo Travellers",
    ],
    rateBreakdown: [
      {
        label: "4 Hours / 40 Km Mini Slab",
        approxRate: "~₹1,400 – ₹3,000",
        detail: "Hatchback ~₹1,400 • Sedan ~₹1,600 • Ertiga ~₹2,200 • Crysta ~₹3,000",
      },
      {
        label: "8 Hours / 80 Km Popular Slab",
        approxRate: "~₹2,100 – ₹5,500",
        detail: "Hatchback ~₹2,100 • Sedan ~₹2,400 • Ertiga ~₹3,200 • Crysta ~₹4,500",
      },
      {
        label: "12 Hours / 120 Km Full-Day Slab",
        approxRate: "~₹2,900 – ₹7,200",
        detail: "Hatchback ~₹2,900 • Sedan ~₹3,200 • Ertiga ~₹4,200 • Crysta ~₹5,800",
      },
      {
        label: "Extra Km / Extra Hour Overtime",
        approxRate: "Shared Upfront",
        detail: "Flexible extensions billed transparently per vehicle tier",
      },
    ],
    relatedLinks: [
      { label: "Vitara Brezza", href: "/fleet/hatchbacks", sublabel: "Approx ~₹2,100 (8Hr)" },
      { label: "Maruti Suzuki Dzire", href: "/fleet/sedans", sublabel: "Approx ~₹2,400 (8Hr)" },
      { label: "Hyderabad City Sightseeing", href: "/packages/city-sightseeing", sublabel: "8Hr / 12Hr Loops" },
      { label: "Full Fleet & Slabs", href: "/fleet", sublabel: "Compare all 8 vehicles" },
    ],
  },
  {
    slug: "airport-pickup-and-drop",
    title: "Airport Pickup and Drop",
    description:
      "24/7 flight-tracked pickups and drops between RGIA Shamshabad, Hyderabad city, and Yadagirigutta.",
    image: "/images/fleet-crysta-front.jpg",
    alt: "Toyota Innova Crysta silver AC SUV ready for 24/7 RGIA Shamshabad airport pickups and drops",
    exploreHref: "/services/airport-pickup-and-drop",
    tag: "24/7 Flight-Tracked",
    approxStartingFrom: "~₹1,200",
    billingModel: "Flight-Tracked Point Transfers • Early Morning & Late Night Desk",
    highlights: [
      "Real-time flight tracking so your chauffeur adjusts for early or delayed landings",
      "Direct Arrivals zone meet-and-greet at RGIA Shamshabad with spacious luggage boot",
      "Non-stop transfers to Yadagirigutta temple hill, Hitech City, Secunderabad & Uppal",
      "24/7 phone & WhatsApp coordinator support for families and NRI visitors",
    ],
    rateBreakdown: [
      {
        label: "RGIA Airport ⇄ Hyderabad City (Sedan)",
        approxRate: "~₹1,200",
        detail: "Direct point-to-point pickup or drop across GHMC neighborhoods",
      },
      {
        label: "RGIA Airport ⇄ Yadagirigutta (Sedan)",
        approxRate: "~₹1,800",
        detail: "ORR express route (~88 km) straight to temple hill or hotel",
      },
      {
        label: "Airport Ertiga / Innova Crysta Transfers",
        approxRate: "~₹1,600 – ₹2,800",
        detail: "6–7 passenger family MPVs & SUVs with extra suitcase capacity",
      },
      {
        label: "Group Tempo Traveller Airport Shuttle",
        approxRate: "~₹3,500+",
        detail: "12–17 seater AC vans with roof carriers for family delegations",
      },
    ],
    relatedLinks: [
      { label: "RGIA ⇄ Hyderabad City", href: "/destinations/hyderabad", sublabel: "Approx from ~₹1,200" },
      { label: "RGIA ⇄ Yadagirigutta", href: "/destinations/yadagirigutta", sublabel: "Direct Shrine Drop" },
      { label: "Maruti Suzuki Dzire", href: "/fleet/sedans", sublabel: "2–3 Large Suitcases" },
      { label: "Toyota Innova Crysta", href: "/fleet/suvs-innova-crysta", sublabel: "VIP Airport Comfort" },
    ],
  },
  {
    slug: "outstation-cab-services",
    title: "Outstation Cab Services",
    description:
      "24/7 outstation cabs from Hyderabad for one-way, round-trip, and long-distance intercity car rentals with driver across India.",
    image: "/images/fleet-tempo-12seater.jpg",
    alt: "12-Seater Force Tempo Traveller AC van ready for outstation family & group highway journeys",
    exploreHref: "/services/outstation-cab-services",
    tag: "Intercity & Highway Cabs",
    approxStartingFrom: "~₹11/km",
    billingModel: "Outstation Car with Driver Hyderabad • One-Way & Round-Trip",
    highlights: [
      "Family outstation cabs & intercity taxi service from Hyderabad with doorstep pickup",
      "Highway-tested AC cabs and long-distance chauffeurs on Nallamala, NH44 & NH65 corridors",
      "Same car and driver retained across multi-day outstation trips and pilgrimage tours",
      "Transparent per-km tariff, state permits, toll estimates & driver allowance upfront",
    ],
    rateBreakdown: [
      {
        label: "Hatchbacks & Sedans (Outstation)",
        approxRate: "~₹11 – ₹12/km",
        detail: "Economical AC highway rides for 1–4 passengers + luggage",
      },
      {
        label: "Ertiga MUV (Outstation)",
        approxRate: "~₹15/km",
        detail: "Spacious 6–7 seater family MPV for weekend and multi-day highways",
      },
      {
        label: "Toyota Innova Crysta (Outstation)",
        approxRate: "~₹19/km",
        detail: "Captain seats & plush ghat suspension for long family trips",
      },
      {
        label: "Force Urbania / Tempo Traveller",
        approxRate: "~₹24 – ₹28/km",
        detail: "12–17 seater luxury & pushback group vans across South & Central India",
      },
    ],
    relatedLinks: [
      { label: "Hyderabad to Srisailam", href: "/destinations/srisailam", sublabel: "215 km • 5 Hrs" },
      { label: "Hyderabad to Tirupati", href: "/destinations/tirupati", sublabel: "560 km • ~₹7,000+" },
      { label: "Hyderabad to Bangalore", href: "/destinations/bangalore", sublabel: "570 km • NH44" },
      { label: "Hyderabad to Shirdi", href: "/destinations/shirdi", sublabel: "600 km • ~₹7,500+" },
    ],
  },
  {
    slug: "one-way-taxi-services",
    title: "One-Way Taxi Services",
    description:
      "Affordable one-way taxi in Hyderabad and one-way outstation intercity cabs — pay only for your drop distance.",
    image: "/images/fleet-brezza-side.jpg",
    alt: "Maruti Suzuki Vitara Brezza pearl white side profile for one-way intercity and city drops",
    exploreHref: "/services/one-way-taxi-services",
    tag: "One-Way Outstation Drops",
    approxStartingFrom: "~₹1,200",
    billingModel: "One-Way Taxi Hyderabad • Doorstep Intercity Drop Only",
    highlights: [
      "Pay solely for your one-way outstation drop instead of an unnecessary return fare",
      "Doorstep pickup from home, hotel, or office in Hyderabad and direct city drop",
      "Popular for Vijayawada, Warangal, Basara, Ramappa, Tirupati, Bangalore & Pune drops",
      "Private AC taxi exclusively for your family — never shared with strangers",
    ],
    rateBreakdown: [
      {
        label: "Hyderabad ⇄ Yadagirigutta One-Way",
        approxRate: "~₹1,200",
        detail: "Sedan one-way drop • Ertiga ~₹1,600 • Crysta ~₹2,200 approx",
      },
      {
        label: "Hyderabad ⇄ Vijayawada One-Way",
        approxRate: "~₹3,400",
        detail: "Direct 5-hour NH65 highway drop in private AC Sedan",
      },
      {
        label: "Hyderabad ⇄ Bangalore / Pune One-Way",
        approxRate: "~₹7,000 – ₹7,200",
        detail: "Single-side express city & airport drops via NH44 / NH65",
      },
      {
        label: "Hyderabad ⇄ Visakhapatnam / Chennai",
        approxRate: "~₹7,800 – ₹8,000",
        detail: "Comfortable long-distance one-way Sedan, Ertiga & Crysta drops",
      },
    ],
    relatedLinks: [
      { label: "Yadagirigutta One-Way Drop", href: "/destinations/yadagirigutta", sublabel: "Approx from ~₹1,200" },
      { label: "Vijayawada One-Way Cab", href: "/destinations/vijayawada", sublabel: "Approx from ~₹3,400" },
      { label: "Bangalore One-Way Cab", href: "/destinations/bangalore", sublabel: "Approx from ~₹7,200" },
      { label: "Chennai One-Way Cab", href: "/destinations/chennai", sublabel: "Approx from ~₹8,000" },
    ],
  },
  {
    slug: "round-trip-taxi-services",
    title: "Round-Trip Taxi Services",
    description:
      "Dedicated round-trip taxi and family cab in Hyderabad with a courteous chauffeur waiting through your darshan or holiday.",
    image: "/images/fleet-crysta-cabin.jpg",
    alt: "Toyota Innova Crysta black leatherette passenger cabin ready for round-trip family journeys",
    exploreHref: "/services/round-trip-taxi-services",
    tag: "Round-Trip Family Cabs",
    approxStartingFrom: "~₹2,000",
    billingModel: "Round-Trip Cab Hyderabad • Full Return Retention & Waiting",
    highlights: [
      "Zero rush during temple darshan — chauffeur waits calmly at designated parking zones",
      "Keep extra bags, prasad boxes, or luggage safely inside the car while visiting",
      "Add nearby stops like Swarnagiri, Surendrapuri, or Bhongir Fort easily on return",
      "Guaranteed comfortable ride back home at your preferred departure hour",
    ],
    rateBreakdown: [
      {
        label: "Yadagirigutta Same-Day Round Trip",
        approxRate: "~₹2,400",
        detail: "Sedan full darshan return • Ertiga ~₹3,200 • Crysta ~₹4,500",
      },
      {
        label: "Tri-Shrine Family Combo (1 Day)",
        approxRate: "~₹2,900",
        detail: "Swarnagiri + Yadagirigutta + Surendrapuri full-day retention",
      },
      {
        label: "Srisailam 1-Day / 2-Day Round Trip",
        approxRate: "~₹5,200+",
        detail: "Jyotirlinga darshan, Pathala Ganga & dam sightseeing included",
      },
      {
        label: "Tirupati / Shirdi 2N / 3D Packages",
        approxRate: "~₹12,500 – ₹13,500",
        detail: "Dedicated multi-day family cab with return home doorstep drop",
      },
    ],
    relatedLinks: [
      { label: "Yadagirigutta Darshan", href: "/packages/yadagirigutta", sublabel: "Approx from ~₹2,400" },
      { label: "Yadadri + Swarnagiri + Surendrapuri", href: "/packages/yadadri-swarnagiri-surendrapuri-day-tour", sublabel: "Approx from ~₹2,900" },
      { label: "Srisailam Temple Package", href: "/packages/srisailam", sublabel: "Approx from ~₹5,200" },
      { label: "Tirupati 3-Day Yatra", href: "/packages/tirupati", sublabel: "Approx from ~₹12,500" },
    ],
  },
  {
    slug: "car-rentals",
    title: "Car Rentals",
    description:
      "Private car rental with driver in Hyderabad — Vitara Brezza, Dzire sedans, Ertiga, Innova Crysta, Toyota Camry, Force Urbania & Tempo Travellers for family, office & events.",
    image: "/images/fleet-urbania-rear.jpg",
    alt: "Force Motors Urbania luxury tour van with Yadadri Tours & Travels branding for chauffeur-driven rentals",
    exploreHref: "/services/car-rentals",
    tag: "Car Rental with Driver",
    approxStartingFrom: "~₹1,600",
    billingModel: "Private Car Rental with Driver Hyderabad • Local, Outstation & Events",
    highlights: [
      "Executive Toyota Camry sedans, Innova Crysta & Force Urbania vans for VIPs & family events",
      "Coordinated multi-car, Force Urbania & 12–17 seater Tempo fleets for guest shuttles",
      "Uniformed, courteous chauffeurs briefed on hotel, venue & corporate protocol",
      "Custom ribbon/floral wedding car preparation available on advance request",
    ],
    rateBreakdown: [
      {
        label: "Executive Sedans (Dzire / Camry)",
        approxRate: "~₹1,600 – ₹5,200",
        detail: "4Hr / 8Hr corporate, guest & city chauffeur retention",
      },
      {
        label: "Innova Crysta & Ertiga Family SUVs",
        approxRate: "~₹2,200 – ₹5,800",
        detail: "VIP airport arrivals, family events & outstation retainers",
      },
      {
        label: "Force Motors Urbania (12–17 Seater Luxury)",
        approxRate: "~₹6,800 – ₹8,800",
        detail: "Quilted reclining seats, roof AC & privacy curtains for VIP groups",
      },
      {
        label: "12–17 Seater Force Tempo Travellers",
        approxRate: "~₹5,500 – ₹7,200",
        detail: "Pushback seats & AC vents for family & corporate group shuttles",
      },
    ],
    relatedLinks: [
      { label: "Toyota Camry", href: "/fleet/premium-cars", sublabel: "Executive • ~₹5,200 (8Hr)" },
      { label: "Toyota Innova Crysta", href: "/fleet/suvs-innova-crysta", sublabel: "7-Seater • ~₹4,500 (8Hr)" },
      { label: "Force Motors Urbania", href: "/fleet/force-urbania", sublabel: "12–17 Seats • Group Luxury" },
      { label: "Force Tempo Traveller", href: "/fleet/tempo-travellers", sublabel: "12–17 Seats • Outstation" },
    ],
  },
];

export interface RentalSlabOption {
  label: string;
  approxFare: string;
}

export interface FleetPhoto {
  src: string;
  alt: string;
  label: string;
}

export interface FleetCategory {
  slug: string;
  title: string;
  models: string;
  description: string;
  seats: string;
  luggage: string;
  acNote: string;
  image: string;
  galleryImages?: FleetPhoto[];
  approxLocal8hr: string;      // e.g. "~₹2,100"
  approxOutstationPerKm: string; // e.g. "~₹11/km"
  availabilityNote: string;
  rentalOptions: RentalSlabOption[];
  highlights: string[];
  idealFor: string[];
}

export const fleetCategories: FleetCategory[] = [
  {
    slug: "hatchbacks",
    title: "Maruti Suzuki Vitara Brezza",
    models: "Compact SUV • 5 Seater AC",
    description:
      "Agile pearl-white Maruti Suzuki Vitara Brezza compact SUV with black quilted leatherette cabin and crisp AC.",
    seats: "Up to 4–5",
    luggage: "2–3 bags",
    acNote: "Full AC • Climate Control",
    image: "/images/fleet-brezza-threequarter.jpg",
    galleryImages: [
      {
        src: "/images/fleet-brezza-threequarter.jpg",
        alt: "Maruti Suzuki Vitara Brezza pearl white 3/4 exterior angle with alloy wheels",
        label: "3/4 View",
      },
      {
        src: "/images/fleet-brezza-front.jpg",
        alt: "Maruti Suzuki Vitara Brezza white front exterior view with projector headlamps",
        label: "Front View",
      },
      {
        src: "/images/fleet-brezza-side.jpg",
        alt: "Maruti Suzuki Vitara Brezza side profile with dual-tone alloys and side step",
        label: "Side Profile",
      },
      {
        src: "/images/fleet-brezza-rear.jpg",
        alt: "Maruti Suzuki Vitara Brezza rear exterior view",
        label: "Rear View",
      },
      {
        src: "/images/fleet-brezza-interior.jpg",
        alt: "Maruti Suzuki Vitara Brezza cockpit dashboard, push-start button, and black quilted leatherette seats",
        label: "Cockpit & Seats",
      },
    ],
    approxLocal8hr: "~₹2,100",
    approxOutstationPerKm: "~₹11/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "4 Hrs / 40 Km Local City Slab", approxFare: "~₹1,400" },
      { label: "8 Hrs / 80 Km Local City Slab", approxFare: "~₹2,100" },
      { label: "12 Hrs / 120 Km Full-Day Slab", approxFare: "~₹2,900" },
      { label: "One-Way & Outstation Custom Trips", approxFare: "~₹11/km" },
    ],
    highlights: [
      "Easy navigation through city traffic and narrow temple lanes",
      "High ground clearance compact SUV comfort for 1–4 passengers",
      "Clean, sanitized cabin with black quilted seats & chilled AC",
    ],
    idealFor: ["Hyderabad city errands", "RGIA airport drops", "Yadadri & Swarnagiri visits"],
  },
  {
    slug: "swift-hatchback",
    title: "Maruti Suzuki Swift",
    models: "AC Hatchback • 4 Seater",
    description:
      "Economical pearl-white Maruti Suzuki Swift hatchback ideal for quick Hyderabad errands, solo drops, and budget trips.",
    seats: "Up to 4",
    luggage: "2 bags",
    acNote: "Full AC • Compact Boot",
    image: "/images/fleet-hatchback.jpg",
    galleryImages: [
      {
        src: "/images/fleet-hatchback.jpg",
        alt: "Maruti Suzuki Swift white hatchback front three-quarter view on city avenue",
        label: "Front 3/4",
      },
      {
        src: "/images/fleet-swift-side.jpg",
        alt: "Maruti Suzuki Swift white hatchback side profile with alloy wheels",
        label: "Side Profile",
      },
      {
        src: "/images/fleet-swift-rear.jpg",
        alt: "Maruti Suzuki Swift white hatchback rear three-quarter exterior view",
        label: "Rear View",
      },
      {
        src: "/images/fleet-swift-interior.jpg",
        alt: "Maruti Suzuki Swift clean black dashboard, steering wheel, and front cabin",
        label: "Cabin & Cockpit",
      },
    ],
    approxLocal8hr: "~₹1,900",
    approxOutstationPerKm: "~₹11/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "4 Hrs / 40 Km Local City Slab", approxFare: "~₹1,300" },
      { label: "8 Hrs / 80 Km Local City Slab", approxFare: "~₹1,900" },
      { label: "12 Hrs / 120 Km Full-Day Slab", approxFare: "~₹2,700" },
      { label: "One-Way & Outstation Budget Trips", approxFare: "~₹11/km" },
    ],
    highlights: [
      "Most affordable AC cab for 1–3 passengers in city traffic",
      "Fuel-efficient pickup for hospital, office, and station runs",
      "Sanitized dark cabin with crisp cooling",
    ],
    idealFor: ["Budget city rides", "Solo & couple airport transfers", "Daily office errands"],
  },
  {
    slug: "sedans",
    title: "Maruti Suzuki Dzire",
    models: "AC Sedan • 4 Seater + Boot",
    description:
      "India's most trusted AC sedan (Dzire / Etios) for airport transfers, corporate rides, and smooth highway trips.",
    seats: "Up to 4",
    luggage: "2–3 bags",
    acNote: "Full AC • Spacious Boot",
    image: "/images/fleet-sedan.jpg",
    galleryImages: [
      {
        src: "/images/fleet-sedan.jpg",
        alt: "Maruti Suzuki Dzire white sedan waiting outside airport terminal arrivals",
        label: "Airport Front 3/4",
      },
      {
        src: "/images/fleet-dzire-side.jpg",
        alt: "Maruti Suzuki Dzire white sedan side profile along airport pickup lane",
        label: "Side Profile",
      },
      {
        src: "/images/fleet-dzire-rear.jpg",
        alt: "Maruti Suzuki Dzire white sedan rear three-quarter view showing spacious boot",
        label: "Rear & Boot",
      },
    ],
    approxLocal8hr: "~₹2,400",
    approxOutstationPerKm: "~₹12/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "4 Hrs / 40 Km Local City Slab", approxFare: "~₹1,600" },
      { label: "8 Hrs / 80 Km Local City Slab", approxFare: "~₹2,400" },
      { label: "12 Hrs / 120 Km Full-Day Slab", approxFare: "~₹3,200" },
      { label: "RGIA Airport & Outstation Trips", approxFare: "~₹12/km" },
    ],
    highlights: [
      "Separate deep boot fits 2 large suitcases + 2 cabin bags comfortably",
      "Smooth suspension for Hyderabad ⇄ Yadagirigutta & airport highways",
      "Comfortable option for couples, business travelers, and small families",
    ],
    idealFor: ["RGIA Airport Pickup & Drop", "Yadagirigutta Darshan", "Business Meetings"],
  },
  {
    slug: "muvs-ertiga",
    title: "Maruti Suzuki Ertiga",
    models: "7-Seater Family MPV • Dual AC",
    description:
      "Roomy metallic silver Maruti Suzuki Ertiga 7-seater MPV with roof rails, dual-row AC, and flexible luggage space.",
    seats: "6–7",
    luggage: "3–4 bags",
    acNote: "Dual-Zone AC • Roof Rails",
    image: "/images/fleet-muv.jpg",
    galleryImages: [
      {
        src: "/images/fleet-muv.jpg",
        alt: "Maruti Suzuki Ertiga silver 7-seater MPV front three-quarter view on highway",
        label: "Front 3/4",
      },
      {
        src: "/images/fleet-ertiga-rear.jpg",
        alt: "Maruti Suzuki Ertiga silver MPV rear three-quarter highway view",
        label: "Rear 3/4",
      },
      {
        src: "/images/fleet-ertiga-cabin.jpg",
        alt: "Maruti Suzuki Ertiga clean 3-row beige passenger cabin with roof AC vents",
        label: "3-Row Cabin",
      },
    ],
    approxLocal8hr: "~₹3,200",
    approxOutstationPerKm: "~₹15/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "4 Hrs / 40 Km Local City Slab", approxFare: "~₹2,200" },
      { label: "8 Hrs / 80 Km Local City Slab", approxFare: "~₹3,200" },
      { label: "12 Hrs / 120 Km Full-Day Slab", approxFare: "~₹4,200" },
      { label: "Outstation & Temple Circuits", approxFare: "~₹15/km" },
    ],
    highlights: [
      "Comfortable middle-row legroom for parents and elders",
      "Foldable third row expands luggage capacity for multi-day yatras",
      "Great balance of 7-seater family space and agile highway drive",
    ],
    idealFor: ["Family Yadadri & Swarnagiri tours", "5–6 member airport runs", "Weekend getaways"],
  },
  {
    slug: "suvs-innova-crysta",
    title: "Toyota Innova Crysta",
    models: "7-Seater Luxury MPV • Captain Seats",
    description:
      "Plush highway king with black leatherette cabin, rear AC vents, and smooth Deccan ride refinement.",
    seats: "6–7",
    luggage: "4–5 bags",
    acNote: "Dual-Zone Chilled AC • Captain Seats",
    image: "/images/fleet-crysta-front.jpg",
    galleryImages: [
      {
        src: "/images/fleet-crysta-front.jpg",
        alt: "Toyota Innova Crysta silver front exterior view",
        label: "Front View",
      },
      {
        src: "/images/fleet-crysta-temple.jpg",
        alt: "Toyota Innova Crysta adorned with garland at South Indian temple mandapam",
        label: "Temple Arrival",
      },
      {
        src: "/images/fleet-crysta-cabin.jpg",
        alt: "Toyota Innova Crysta clean black leatherette passenger cabin and roof AC vents",
        label: "Passenger Cabin",
      },
      {
        src: "/images/fleet-crysta-dashboard.jpg",
        alt: "Toyota Innova Crysta driver cockpit, quilted steering wheel, and dashboard",
        label: "Dashboard",
      },
      {
        src: "/images/fleet-crysta-sunset.jpg",
        alt: "Toyota Innova Crysta golden hour highway front view",
        label: "Golden Hour",
      },
      {
        src: "/images/fleet-crysta-rear.jpg",
        alt: "Toyota Innova Crysta rear quarter profile with Crysta badging and alloy wheels",
        label: "Rear Quarter",
      },
    ],
    approxLocal8hr: "~₹4,500",
    approxOutstationPerKm: "~₹19/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "4 Hrs / 40 Km Local City Slab", approxFare: "~₹3,000" },
      { label: "8 Hrs / 80 Km Local City Slab", approxFare: "~₹4,500" },
      { label: "12 Hrs / 120 Km Full-Day Slab", approxFare: "~₹5,800" },
      { label: "Multi-Day Pilgrimages & Highway Tours", approxFare: "~₹19/km" },
    ],
    highlights: [
      "Reclining captain seats ideal for senior citizens on long pilgrimages",
      "Effortless ghat climbs to Srisailam, Tirumala, and hill stations",
      "Both standard Toyota Innova and Innova Crysta available on request",
    ],
    idealFor: ["Srisailam & Tirupati Pilgrimages", "VIP Airport Transfers", "Long Family Road Trips"],
  },
  {
    slug: "premium-cars",
    title: "Toyota Camry",
    models: "Executive Luxury Sedan • 4 Seater",
    description:
      "Refined metallic silver Toyota Camry executive sedan for corporate guests, VIP delegations, and hotel transfers.",
    seats: "Up to 4",
    luggage: "3 bags",
    acNote: "Climate Control AC • Executive Trim",
    image: "/images/fleet-premium.jpg",
    galleryImages: [
      {
        src: "/images/fleet-premium.jpg",
        alt: "Toyota Camry silver executive sedan parked under luxury hotel portico",
        label: "Front 3/4",
      },
      {
        src: "/images/fleet-camry-rear.jpg",
        alt: "Toyota Camry silver executive sedan rear three-quarter exterior view",
        label: "Rear 3/4",
      },
      {
        src: "/images/fleet-camry-cabin.jpg",
        alt: "Toyota Camry executive rear passenger leatherette seating and AC vents",
        label: "Executive Cabin",
      },
      {
        src: "/images/fleet-camry-dashboard.jpg",
        alt: "Toyota Camry driver cockpit, woodgrain trim, and infotainment console",
        label: "Dashboard",
      },
    ],
    approxLocal8hr: "~₹5,200",
    approxOutstationPerKm: "~₹24/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "4 Hrs / 40 Km Executive Rental", approxFare: "~₹3,400" },
      { label: "8 Hrs / 80 Km Corporate Package", approxFare: "~₹5,200" },
      { label: "12 Hrs / 120 Km Full-Day Retention", approxFare: "~₹6,800" },
      { label: "Airport & Hotel Chauffeur Service", approxFare: "~₹24/km" },
    ],
    highlights: [
      "Uniformed, English/Telugu/Hindi-speaking executive chauffeurs",
      "Quiet cabin acoustics for VIP airport and hotel transfers",
      "Bottled water & tissue packs provided on board",
    ],
    idealFor: ["Corporate VIP guests", "Hotel-to-airport transfers", "Executive city itineraries"],
  },
  {
    slug: "force-urbania",
    title: "Force Motors Urbania",
    models: "12–17 Seater Luxury Van • Reclining Seats",
    description:
      "Metallic grey flagship Force Motors Urbania luxury group van with wide aisle, quilted reclining seats, roof AC, and curtains.",
    seats: "12–17",
    luggage: "Full Rear Luggage Bay",
    acNote: "Individual Roof AC Vents • Curtains",
    image: "/images/fleet-urbania-rear.jpg",
    galleryImages: [
      {
        src: "/images/fleet-urbania-rear.jpg",
        alt: "Force Motors Urbania rear and side view with Yadadri Tours & Travels branding",
        label: "Side & Rear",
      },
      {
        src: "/images/fleet-urbania-front.jpg",
        alt: "Force Motors Urbania metallic grey luxury van front exterior view",
        label: "Front Exterior",
      },
      {
        src: "/images/fleet-urbania-entry.jpg",
        alt: "Force Motors Urbania wide sliding passenger entry door and retractable footboard step",
        label: "Entry Step",
      },
      {
        src: "/images/fleet-urbania-interior-front.jpg",
        alt: "Force Motors Urbania spacious aisle, overhead parcel racks, AC vents, and curtains",
        label: "Full Cabin",
      },
      {
        src: "/images/fleet-urbania-interior-seats.jpg",
        alt: "Force Motors Urbania quilted leatherette individual reclining seats and pleated curtains",
        label: "Plush Seats",
      },
    ],
    approxLocal8hr: "~₹6,800",
    approxOutstationPerKm: "~₹28/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "8 Hrs / 80 Km Luxury Group Hire", approxFare: "~₹6,800" },
      { label: "12 Hrs / 120 Km VIP Sightseeing Loop", approxFare: "~₹8,800" },
      { label: "Multi-Day Family & Corporate Tours", approxFare: "~₹28/km" },
      { label: "Wedding VIP Guest Shuttles", approxFare: "~₹6,800+" },
    ],
    highlights: [
      "Monocoque luxury suspension with whisper-quiet cabin & quilted captain seats",
      "Wide retractable footboard entry step ideal for senior citizens & VIP families",
      "Individual overhead AC vents, pleated privacy curtains & parcel racks",
    ],
    idealFor: ["VIP Family Temple Yatras", "Corporate Offsites", "Luxury Wedding Shuttles"],
  },
  {
    slug: "tempo-travellers",
    title: "Force Tempo Traveller",
    models: "12–17 Seater AC Pushback Group Van",
    description:
      "Reliable 12–17 seater AC Force Tempo Traveller with high-back pushback seats, curtains, and roof carrier for yatras.",
    seats: "12–17",
    luggage: "Roof Carrier + Rear Bay",
    acNote: "Full Individual AC Vents",
    image: "/images/fleet-tempo-12seater.jpg",
    galleryImages: [
      {
        src: "/images/fleet-tempo-12seater.jpg",
        alt: "12-Seater AC Force Tempo Traveller group tour van exterior side view",
        label: "12-Seater Exterior",
      },
      {
        src: "/images/fleet-tempo.jpg",
        alt: "Force Tempo Traveller cruising along scenic South Indian ghat highway",
        label: "Highway Duty",
      },
      {
        src: "/images/fleet-tempo-interior.jpg",
        alt: "Force Tempo Traveller 12-seater cabin aisle with pushback seats and curtains",
        label: "Passenger Cabin",
      },
    ],
    approxLocal8hr: "~₹5,500",
    approxOutstationPerKm: "~₹24/km",
    availabilityNote: "Approx rates shown • Exact quote confirmed on booking",
    rentalOptions: [
      { label: "8 Hrs / 80 Km Local Group Hire", approxFare: "~₹5,500" },
      { label: "12 Hrs / 120 Km Sightseeing Loop", approxFare: "~₹7,200" },
      { label: "Multi-Day Pilgrimage Packages", approxFare: "~₹24/km" },
      { label: "Wedding & Corporate Group Shuttles", approxFare: "~₹5,500+" },
    ],
    highlights: [
      "Wide aisle, reclining pushback seats, and charging points",
      "High roof clearance with dedicated luggage carrier for multi-day yatras",
      "Sound system & panoramic windows for scenic group travel",
    ],
    idealFor: ["Joint Family Temple Yatras", "Corporate Outings", "Wedding Guest Shuttles"],
  },
];

export interface LocalHourlyPlan {
  code: string;
  label: string;
  subtitle: string;
  vehicles: string[];
  approxRates: { label: string; price: string }[];
}

export const localHourlyPackages: LocalHourlyPlan[] = [
  {
    code: "4hr-40km",
    label: "4 Hours / 40 Km",
    subtitle: "Quick city errands, hospital visits & short local drops",
    vehicles: ["Hatchbacks", "Sedans (Dzire / Etios)", "Ertiga MUV", "Innova Crysta"],
    approxRates: [
      { label: "Hatchback", price: "~₹1,400" },
      { label: "Sedan", price: "~₹1,600" },
      { label: "Ertiga MUV", price: "~₹2,200" },
      { label: "Innova Crysta", price: "~₹3,000" },
    ],
  },
  {
    code: "8hr-80km",
    label: "8 Hours / 80 Km",
    subtitle: "Most popular Hyderabad city meetings, shopping & sightseeing",
    vehicles: ["Sedans (Dzire / Etios)", "Ertiga MUV", "Innova Crysta", "Tempo Traveller"],
    approxRates: [
      { label: "Sedan", price: "~₹2,400" },
      { label: "Ertiga MUV", price: "~₹3,200" },
      { label: "Innova Crysta", price: "~₹4,500" },
      { label: "Tempo Traveller", price: "~₹5,500" },
    ],
  },
  {
    code: "12hr-120km",
    label: "12 Hours / 120 Km",
    subtitle: "Full-day city coverage, Ramoji Film City or multi-stop visits",
    vehicles: ["Sedans (Dzire / Etios)", "Ertiga MUV", "Innova Crysta", "Tempo Traveller"],
    approxRates: [
      { label: "Sedan", price: "~₹3,200" },
      { label: "Ertiga MUV", price: "~₹4,200" },
      { label: "Innova Crysta", price: "~₹5,800" },
      { label: "Tempo Traveller", price: "~₹7,200" },
    ],
  },
];

export interface VehicleOptionItem {
  vehicle: string;
  seats: string;
  note: string;
  approxFare?: string;           // e.g. "~₹7,800 one-way" or "~₹2,400"
  approxRoundTripPerKm?: string; // e.g. "~₹12 / Km"
}

export interface CardTourItem {
  slug: string;
  title: string;
  sightseeingTitle?: string;
  description: string;
  overviewParagraph?: string;
  image: string;
  duration: string;
  distance: string;
  approxStartingFrom: string;
  stops: string[];
  itinerary: string[];
  inclusions: string[];
  exclusions?: string[];
  importantTerms?: string[];
  whyChoose?: string[];
  customFaqs?: Array<{ question: string; answer: string }>;
  notes: string[];
  vehicleOptions: VehicleOptionItem[];
}

const himalayanYatraExclusions: string[] = [
  "Flight or train tickets to Dehradun / Haridwar / Srinagar / Jammu",
  "Hotel, dharamshala, or base-camp accommodation & meals",
  "Mandatory government Yatra registration & medical fitness certificates",
  "Helicopter tickets (Phata / Sersi / Guptkashi / Neelgrath), pony, doli, or pithu charges",
  "Local union shuttle jeeps (Sonprayag–Gaurikund, Baltal/Chandanwari gates) where mandated",
  "Driver food allowance outside multi-day package quote & extra unscheduled detours",
];

const himalayanYatraTerms: string[] = [
  "Air conditioning is turned off during steep mountain ascents for engine cooling and hill safety.",
  "Uttarakhand & Kashmir night hill driving restrictions (typically post 8:00 PM) apply per local transport rules.",
  "Pilgrims must carry valid photo ID, mandatory Yatra registration passes, and buffer days for mountain weather.",
  "One calendar day counts 12:00 AM to 11:59 PM; multi-state permits and hill driver allowance are confirmed upfront.",
];

export const pilgrimageTours: CardTourItem[] = [
  {
    slug: "yadagirigutta",
    title: "Yadagirigutta",
    sightseeingTitle: "Yadagirigutta Tour Packages from Hyderabad",
    description: "Abode of Sri Lakshmi Narasimha Swamy on the sacred hill.",
    image: "/images/place-yadadri.jpg",
    duration: "Same-Day (8–10 Hrs)",
    distance: "~130 km round trip (from Hyderabad)",
    approxStartingFrom: "~₹2,400",
    stops: [
      "Sri Lakshmi Narasimha Swamy Main Hilltop Temple",
      "Swarnagiri Venkateswara Swamy Temple",
      "Surendrapuri Mythological Museum",
    ],
    itinerary: [
      "Early-morning doorstep pickup from Hyderabad, Secunderabad, or RGIA Airport.",
      "Smooth drive along NH163 to Yadagirigutta temple hill approach and parking zone.",
      "Patient chauffeur wait throughout darshan, prasadam, and optional Swarnagiri / Surendrapuri visit.",
      "Comfortable return drop to your doorstep by evening.",
    ],
    inclusions: ["Clean AC vehicle & experienced driver", "Doorstep pickup & drop", "Wait time during darshan"],
    notes: [
      "Approximate starting tariff shown • Final quote confirmed on Call or WhatsApp",
      "Toll gates & temple hill parking clarified upfront before confirmation",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Ideal for couples & small families", approxFare: "~₹2,400" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Comfortable family MPV", approxFare: "~₹3,200" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Captain seats for elders", approxFare: "~₹4,500" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "Best for joint family yatras", approxFare: "~₹5,500" },
    ],
  },
  {
    slug: "srisailam",
    title: "Srisailam",
    sightseeingTitle: "Srisailam Tour Packages from Hyderabad",
    description: "Sacred Jyotirlinga & Shaktipeetha amid the Nallamala forests.",
    image: "/images/place-srisailam.jpg",
    duration: "1 Day or 2 Days / 1 Night",
    distance: "~450–500 km round trip",
    approxStartingFrom: "~₹5,200",
    stops: [
      "Sri Bhramaramba Mallikarjuna Swamy Jyotirlinga",
      "Sakshi Ganapathi & Hatakeswaram",
      "Pathala Ganga Ropeway & Srisailam Dam Viewpoint",
      "Octopus Viewpoint (Nallamala Ghat)",
    ],
    itinerary: [
      "Morning departure from Hyderabad along the scenic Srisailam Highway through Nallamala Tiger Reserve.",
      "Stop at Sakshi Ganapathi & Shikharam viewpoint before reaching Srisailam town.",
      "Darshan of Sri Mallikarjuna Swamy & Bhramaramba Devi plus Pathala Ganga / Dam sightseeing.",
      "Return same night (1-day express) or stay overnight for morning Abhishekham (2-day package).",
    ],
    inclusions: ["Private AC cab & ghat-experienced driver", "Flexible sightseeing stops", "1-Day & 2-Day itinerary support"],
    notes: [
      "Approximate round-trip package fare shown • Final quote confirmed on Call or WhatsApp",
      "Forest check-post timings, tolls & parking clarified upfront",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "1-Day or 2-Day option", approxFare: "~₹5,200" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Spacious family option", approxFare: "~₹6,800" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Recommended for ghat comfort", approxFare: "~₹8,500" },
      { vehicle: "12-Seater Tempo Traveller", seats: "12", note: "Group pilgrimage van", approxFare: "~₹11,000" },
    ],
  },
  {
    slug: "tirupati",
    title: "Tirupati",
    description: "Darshan of Lord Venkateswara at Tirumala & surrounding temples.",
    image: "/images/place-tirupati.jpg",
    duration: "2 Nights / 3 Days",
    distance: "~1,150 km round trip",
    approxStartingFrom: "~₹12,500",
    stops: [
      "Sri Venkateswara Swamy Temple, Tirumala",
      "Sri Padmavathi Ammavari Temple, Tiruchanoor",
      "Sri Govindaraja Swamy & Kapila Theertham",
      "Srikalahasti & Kanipakam (optional add-on)",
    ],
    itinerary: [
      "Day 1: Evening or early morning departure from Hyderabad/Yadadri via Kurnool–Kadapa highway.",
      "Day 2: Tiruchanoor Padmavathi Darshan followed by Tirumala hill climb (or Alipiri step-route drop) and sightseeing.",
      "Day 3: Optional Srikalahasti Rahu-Ketu Puja visit and relaxed return journey.",
    ],
    inclusions: ["Dedicated AC vehicle & highway chauffeur", "Full 3-day vehicle retention", "Doorstep pickup & drop"],
    notes: [
      "Approximate multi-day tariff shown • Final quote with driver allowance confirmed on enquiry",
      "Andhra state permit & toll details shared upfront",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Smooth highway cruiser", approxFare: "~₹12,500" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family trip favorite", approxFare: "~₹16,000" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Long-distance comfort", approxFare: "~₹20,500" },
      { vehicle: "12-Seater Tempo Traveller", seats: "12", note: "Extended family yatra", approxFare: "~₹26,000" },
    ],
  },
  {
    slug: "shirdi",
    title: "Shirdi",
    description: "Peaceful pilgrimage to Sai Baba Samadhi Mandir & Shani Shingnapur.",
    image: "/images/place-shirdi.jpg",
    duration: "2 Nights / 3 Days",
    distance: "~1,220 km round trip",
    approxStartingFrom: "~₹13,500",
    stops: [
      "Sri Sai Baba Samadhi Mandir, Dwarkamai & Chavadi",
      "Shani Shingnapur Temple",
      "Grishneshwar Jyotirlinga & Ellora (optional)",
    ],
    itinerary: [
      "Day 1: Overnight or early morning highway departure from Hyderabad via Zaheerabad – Solapur – Ahmednagar.",
      "Day 2: Full day in Shirdi for Kakad / Madhyan Aarti and Samadhi Mandir darshan + Shani Shingnapur visit.",
      "Day 3: Morning Sai darshan and smooth return drive back home.",
    ],
    inclusions: ["Comfortable AC highway vehicle", "Same driver throughout yatra", "Flexible meal & rest stops"],
    notes: [
      "Approximate round-trip fare shown • Exact quote confirmed with our desk",
      "Maharashtra permit & toll details confirmed before departure",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "2–4 passengers", approxFare: "~₹13,500" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family size", approxFare: "~₹17,000" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Premium highway comfort", approxFare: "~₹22,000" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "Large group yatra", approxFare: "~₹28,000" },
    ],
  },
  {
    slug: "sabarimala",
    title: "Sabarimala",
    description: "Dedicated group yatra vehicles to Pampa & Kerala shrines.",
    image: "/images/place-sabarimala.jpg",
    duration: "5–7 Days Custom Yatra",
    distance: "~2,600 km round trip",
    approxStartingFrom: "~₹48,000",
    stops: [
      "Pampa Base Camp & Nilakkal",
      "Erumeli Sri Dharma Sastha Temple",
      "Guruvayur / Madurai / Kanyakumari add-ons",
    ],
    itinerary: [
      "Custom Ayyappa Swamy group itinerary planned around Mala & Irumudi schedules.",
      "Spacious luggage carriers for Irumudi bags and extra group provisions.",
      "Experienced inter-state drivers familiar with Telangana, AP, Tamil Nadu & Kerala routes.",
    ],
    inclusions: ["Tempo Travellers, Innova Crystas & Mini Buses", "Roof luggage carrier", "24/7 coordinator tracking"],
    notes: [
      "Approximate multi-state yatra package • Final fare depends on add-on shrines & days",
      "Interstate permit & toll estimates shared upfront",
    ],
    vehicleOptions: [
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Small Swamy group", approxFare: "~₹48,000" },
      { vehicle: "12-Seater Tempo Traveller", seats: "12", note: "Pushback seats + carrier", approxFare: "~₹62,000" },
      { vehicle: "17-Seater Tempo Traveller", seats: "17", note: "Medium group van", approxFare: "~₹68,000" },
      { vehicle: "27-Seater AC Mini Bus", seats: "27", note: "Large group coach", approxFare: "~₹88,000" },
    ],
  },
  {
    slug: "swarnagiri",
    title: "Swarnagiri",
    description: "Golden hilltop temple of Sri Venkateswara near Bhuvanagiri.",
    image: "/images/place-swarnagiri.jpg",
    duration: "Half-Day / Full-Day Combo",
    distance: "~105 km round trip",
    approxStartingFrom: "~₹2,100",
    stops: [
      "Swarnagiri Sri Venkateswara Swamy Temple",
      "Yadagirigutta Temple (easy 25 min combo)",
      "Bhongir Fort Viewpoint",
    ],
    itinerary: [
      "Pickup from your home or hotel in Hyderabad / Secunderabad / Uppal.",
      "Direct NH163 drive to Swarnagiri Hill Shrine near Bhuvanagiri.",
      "Optional seamless extension to Yadagirigutta & Surendrapuri in the same day.",
    ],
    inclusions: ["Clean AC cab & courteous driver", "Flexible half-day or full-day combo", "Easy senior-citizen drop-off"],
    notes: [
      "Approximate fare shown • Final quote confirmed on Call or WhatsApp based on pickup location",
      "Easy add-on with Yadagirigutta & Surendrapuri",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Half-day or combo", approxFare: "~₹2,100" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family combo ride", approxFare: "~₹2,900" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Elder-friendly comfort", approxFare: "~₹4,000" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group darshan van", approxFare: "~₹5,200" },
    ],
  },
  {
    slug: "surendrapuri",
    title: "Surendrapuri",
    description: "Mythological awareness centre & Panchamukha Hanuman shrine.",
    image: "/images/place-surendrapuri.jpg",
    duration: "Half-Day / Full-Day Combo",
    distance: "~120 km round trip",
    approxStartingFrom: "~₹2,300",
    stops: [
      "Surendrapuri Kundasatya Kaladhamam",
      "Panchamukha Hanuman & Navagraha Temples",
      "Yadagirigutta Temple (2 km away)",
    ],
    itinerary: [
      "Pickup from Hyderabad or RGIA Airport and drive along the Warangal highway.",
      "Explore replicas of famous Indian shrines and mythological exhibits at Surendrapuri.",
      "Combine seamlessly with Yadagirigutta & Swarnagiri darshan.",
    ],
    inclusions: ["Private AC vehicle", "Patient driver waiting", "Family-friendly pacing"],
    notes: [
      "Approximate combo fare shown • Final quote confirmed on Call or WhatsApp",
      "Surendrapuri entry tickets are separate",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "2–4 passengers", approxFare: "~₹2,300" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family outing", approxFare: "~₹3,100" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Spacious SUV", approxFare: "~₹4,300" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group visit", approxFare: "~₹5,400" },
    ],
  },
  {
    slug: "badrinath",
    title: "Badrinath",
    sightseeingTitle: "Badrinath Dham Yatra Cab & Tempo Traveller Package",
    description:
      "Sacred Vishnu Dham in the Garhwal Himalayas along the Alaknanda River.",
    overviewParagraph:
      "Yadadri Tours & Travels organizes dedicated Badrinath Dham Yatra cabs, Innova Crystas, and 12–17 seater Tempo Travellers — both from Haridwar / Rishikesh / Dehradun Airport for fly-and-drive pilgrims and as full multi-state charters directly from Hyderabad.",
    image: "/images/place-badrinath.jpg",
    duration: "6–8 Days (Base) / 14 Days (Hyd)",
    distance: "~640 km (Haridwar) / ~4,100 km (Hyd)",
    approxStartingFrom: "~₹42,000",
    stops: [
      "Sri Badrinath Temple & Tapt Kund Hot Springs",
      "Mana Village, Vyas Gufa & Saraswati Origin",
      "Joshimath Narsingh Mandir & Auli Viewpoint",
      "Devprayag, Rudraprayag & Rishikesh Ganga Aarti",
    ],
    itinerary: [
      "Day 1–2: Pickup from Dehradun Airport / Haridwar / Rishikesh (or multi-day highway departure from Hyderabad via Nagpur & Agra).",
      "Day 3–4: Hill drive via Devprayag and Rudraprayag confluences to Joshimath / Pipalkoti with comfortable overnight rest stops.",
      "Day 5–6: Badrinath Dham morning darshan, Tapt Kund holy bath, Brahma Kapal rituals, and Mana Village excursion.",
      "Return journey descending through Rishikesh Laxman Jhula back to Dehradun/Haridwar or home to Hyderabad.",
    ],
    inclusions: [
      "Hill-certified driver experienced on Uttarakhand Char Dham highways",
      "Vehicle fuel, state green-card hill permit & highway tolls",
      "Roof luggage carrier for winter gear & family provisions",
      "24/7 Telugu & Hindi coordinator support from our Hyderabad desk",
    ],
    exclusions: himalayanYatraExclusions,
    importantTerms: himalayanYatraTerms,
    customFaqs: [
      {
        question: "Should we fly to Dehradun/Haridwar or take a Tempo Traveller from Hyderabad?",
        answer:
          "Both options are available. Small families often fly from Hyderabad to Dehradun and board our awaiting Innova Crysta at Haridwar/Rishikesh, while larger samaj or joint-family groups prefer hiring our 12–17 seater Tempo Traveller or 27-seater Mini Bus directly from Hyderabad.",
      },
      {
        question: "Are Uttarakhand hill permits and green-card passes included?",
        answer:
          "Yes, mandatory Uttarakhand transport green-card clearance, border permits, and highway tolls are included or itemized transparently upfront before departure.",
      },
      {
        question: "Why is vehicle AC switched off on steep Himalayan climbs?",
        answer:
          "Turning off AC on steep mountain inclines prevents engine overheating, maintains full braking/climbing torque, and improves cabin comfort in crisp mountain air.",
      },
      {
        question: "Can we combine Badrinath and Kedarnath (Do Dham) in one itinerary?",
        answer:
          "Yes! Do Dham (Kedarnath + Badrinath via Guptkashi, Chopta, and Joshimath) is our most requested Garhwal circuit and adds only 3–4 extra days.",
      },
      {
        question: "When should we book for May–June or September–October yatra slots?",
        answer:
          "Peak May–June and post-monsoon September–October dates fill fast; booking 3–4 weeks ahead ensures your preferred Crysta or Tempo Traveller along with Uttarakhand Yatra registration alignment.",
      },
    ],
    notes: [
      "Approximate base-circuit & Hyderabad-origin yatra tariffs shown • Final quote confirmed on Call or WhatsApp",
      "Do Dham (Kedarnath + Badrinath) combo itinerary easily tailored",
    ],
    vehicleOptions: [
      { vehicle: "Toyota Innova Crysta (Dehradun / Haridwar)", seats: "6–7", note: "6–8 Day Haridwar–Badrinath circuit", approxFare: "~₹42,000" },
      { vehicle: "12-Seater Tempo Traveller (North Base)", seats: "12", note: "Haridwar / Rishikesh hill group van", approxFare: "~₹56,000" },
      { vehicle: "Toyota Innova Crysta (From Hyderabad)", seats: "6–7", note: "12–14 Day door-to-door highway yatra", approxFare: "~₹86,000" },
      { vehicle: "17-Seater Tempo Traveller (From Hyderabad)", seats: "12–17", note: "13–15 Day family/samaj yatra + carrier", approxFare: "~₹1,18,000" },
      { vehicle: "27-Seater AC Mini Bus (From Hyderabad)", seats: "27", note: "Large pilgrimage group coach", approxFare: "~₹1,65,000" },
    ],
  },
  {
    slug: "kedarnath",
    title: "Kedarnath",
    sightseeingTitle: "Kedarnath Jyotirlinga Yatra Cab & Group Van Package",
    description:
      "Highest of the 12 Jyotirlingas set amidst snow-clad Mandakini peaks.",
    overviewParagraph:
      "Yadadri Tours & Travels provides safe, mountain-tested Innova Crystas, Tempo Travellers, and group coaches for Kedarnath Dham up to Sonprayag and Guptkashi, with prompt coordination for Phata / Sersi / Guptkashi helipad transfers, Triyuginarayan Temple, and Hyderabad-to-Uttarakhand group charters.",
    image: "/images/place-kedarnath.jpg",
    duration: "5–7 Days (Base) / 14 Days (Hyd)",
    distance: "~520 km (Haridwar) / ~4,050 km (Hyd)",
    approxStartingFrom: "~₹38,000",
    stops: [
      "Sri Kedarnath Jyotirlinga Temple (via Gaurikund / Helipad)",
      "Sonprayag & Guptkashi Vishwanath Base Camp",
      "Phata / Sersi / Guptkashi Helipad Drop Points",
      "Triyuginarayan Temple & Rishikesh Ram Jhula",
    ],
    itinerary: [
      "Day 1–2: Pickup from Dehradun Airport / Haridwar / Rishikesh (or direct departure from Hyderabad with overnight halts en route).",
      "Day 3: Drive along the Mandakini valley via Devprayag and Rudraprayag to Guptkashi / Sitapur base hotel.",
      "Day 4–5: Early morning drop at Sonprayag union gate (or Phata/Sersi helipad) for Kedarnath Jyotirlinga trek & darshan.",
      "Day 6–7: Return visit to Triyuginarayan Temple & Rishikesh before drop at Dehradun/Haridwar or return leg to Hyderabad.",
    ],
    inclusions: [
      "Seasoned hill drivers familiar with Rudraprayag–Guptkashi mountain stretches",
      "Vehicle fuel, Uttarakhand green-card hill permit & toll taxes",
      "Dedicated drop & pickup waiting at Sonprayag / helipad zones",
      "24/7 trip desk support on Call (+91 63013 48083) & WhatsApp",
    ],
    exclusions: himalayanYatraExclusions,
    importantTerms: himalayanYatraTerms,
    customFaqs: [
      {
        question: "Where does the private cab drop us for Kedarnath Temple?",
        answer:
          "Private vehicles drive up to Sonprayag parking or your Guptkashi/Phata/Sersi helipad. From Sonprayag, mandated local shared jeeps cover the 5 km hop to Gaurikund where the 16 km trek or pony/doli begins.",
      },
      {
        question: "Do you drop at Phata, Sersi, and Guptkashi helipads?",
        answer:
          "Yes! Our driver coordinates early-morning drops and return pickups right at your allotted IRCTC/official helipad slot in Phata, Sersi, or Guptkashi.",
      },
      {
        question: "Can elders and senior citizens combine Kedarnath and Badrinath?",
        answer:
          "Yes, we regularly customize 9–10 day Haridwar-base or 15–16 day Hyderabad-origin Do Dham itineraries with relaxed pacing near Sitapur, Chopta, and Joshimath.",
      },
      {
        question: "Is Uttarakhand Char Dham Yatra registration mandatory?",
        answer:
          "Yes, every pilgrim must hold official online/offline Uttarakhand Char Dham Yatra registration passes checked at Rishikesh, Sonprayag, and Joshimath.",
      },
      {
        question: "Can we book a Tempo Traveller directly from Hyderabad to Kedarnath?",
        answer:
          "Yes — we run 12–17 seater Tempo Travellers and 27-seater Mini Buses with roof carriers directly from Hyderabad and Yadadri for extended family yatras.",
      },
    ],
    notes: [
      "Approximate base-circuit & Hyderabad-origin tariffs shown • Helipad/shuttle extras excluded",
      "Includes flexible buffer coordination at Sonprayag & Guptkashi",
    ],
    vehicleOptions: [
      { vehicle: "Toyota Innova Crysta (Dehradun / Haridwar)", seats: "6–7", note: "5–7 Day Haridwar–Sonprayag–Guptkashi SUV", approxFare: "~₹38,000" },
      { vehicle: "12-Seater Tempo Traveller (North Base)", seats: "12", note: "Haridwar / Rishikesh mountain group van", approxFare: "~₹52,000" },
      { vehicle: "Toyota Innova Crysta (From Hyderabad)", seats: "6–7", note: "12–14 Day door-to-door Hyderabad yatra", approxFare: "~₹84,000" },
      { vehicle: "17-Seater Tempo Traveller (From Hyderabad)", seats: "12–17", note: "13–15 Day family group Tempo Traveller", approxFare: "~₹1,15,000" },
      { vehicle: "27-Seater AC Mini Bus (From Hyderabad)", seats: "27", note: "Full group coach charter", approxFare: "~₹1,60,000" },
    ],
  },
  {
    slug: "amarnath",
    title: "Amarnath",
    sightseeingTitle: "Amarnath Yatra Cab & Kashmir Base-Camp Package",
    description:
      "Sacred Ice Lingam pilgrimage via Pahalgam & Baltal Himalayan base camps.",
    overviewParagraph:
      "Book reliable Srinagar / Jammu Airport & railway station pickups to Baltal and Pahalgam (Chandanwari) base camps, or reserve full 14–16 day group Tempo Travellers and Coaches from Hyderabad with Katra Mata Vaishno Devi darshan en route.",
    image: "/images/place-amarnath.jpg",
    duration: "5–7 Days (Base) / 15 Days (Hyd)",
    distance: "~420 km (Srinagar) / ~4,600 km (Hyd)",
    approxStartingFrom: "~₹36,000",
    stops: [
      "Baltal Base Camp & Neelgrath Helipad",
      "Pahalgam (Nunwan / Chandanwari) Route Drop",
      "Srinagar Dal Lake, Shankaracharya Temple & Kheer Bhawani",
      "Mata Vaishno Devi, Katra (Hyderabad road-trip add-on)",
    ],
    itinerary: [
      "Day 1: Arrival pickup from Srinagar Airport or Jammu Tawi / Katra Railway Station (or multi-state road start from Hyderabad via Nagpur & Delhi/Jammu).",
      "Day 2–3: Scenic valley drive to Baltal (Sonmarg road) or Pahalgam (Nunwan) base camp well ahead of your convoy slot.",
      "Day 4–5: Await Holy Cave darshan return via Baltal/Pahalgam or Panjtarni/Neelgrath helipad, followed by Srinagar Shankaracharya Hill visit.",
      "Departure drop at Srinagar Airport / Jammu Railway Station, or relaxed southbound return to Hyderabad via Amritsar/Delhi.",
    ],
    inclusions: [
      "Trusted SUVs, Innova Crystas & Tempo Travellers with experienced Kashmir/highway drivers",
      "Highway tolls, state border permits & base-camp pickup waiting",
      "Flight & convoy-timing coordination for Baltal and Pahalgam routes",
      "24/7 trip desk tracking from Hyderabad on Call & WhatsApp",
    ],
    exclusions: himalayanYatraExclusions,
    importantTerms: himalayanYatraTerms,
    customFaqs: [
      {
        question: "Do your cabs serve both Baltal and Pahalgam Amarnath base camps?",
        answer:
          "Yes, we provide transfers and wait-and-return packages covering both the shorter 14 km Baltal route (near Sonmarg/Neelgrath helipad) and the scenic Pahalgam/Chandanwari route.",
      },
      {
        question: "Can Hyderabad pilgrims combine Mata Vaishno Devi (Katra) with Amarnath?",
        answer:
          "Yes! Travelers taking our Jammu pickup or hiring our direct Tempo Traveller / Innova Crysta from Hyderabad frequently include a 1–2 day Vaishno Devi darshan halt at Katra.",
      },
      {
        question: "What documents are required before travelling for Amarnath Yatra?",
        answer:
          "Pilgrims must obtain official Shri Amarnathji Shrine Board (SASB) Yatra Permits, Compulsory Health Certificates (CHC), and carry original Aadhaar/govt ID at base-camp checkpoints.",
      },
      {
        question: "Do you handle Neelgrath and Pahalgam helipad drops?",
        answer:
          "Yes — if you hold helicopter tickets from Neelgrath (Sonmarg) or Pahalgam, our cab drops you directly at the base helipad zone and awaits your return.",
      },
      {
        question: "When does the Amarnath Yatra take place and how early should we book cabs?",
        answer:
          "The annual Shravan yatra typically opens in late June/July through August. Reserving cabs at least 3–4 weeks early guarantees availability during peak convoy dates.",
      },
    ],
    notes: [
      "Approximate Srinagar/Jammu base-camp & Hyderabad road charter fares shown • Final quote confirmed on Call or WhatsApp",
      "Vaishno Devi (Katra) stopover available on Jammu & Hyderabad road itineraries",
    ],
    vehicleOptions: [
      { vehicle: "Toyota Innova / Crysta (Srinagar / Jammu)", seats: "6–7", note: "5–6 Day Baltal / Pahalgam SUV package", approxFare: "~₹36,000" },
      { vehicle: "12-Seater Tempo Traveller (North Base)", seats: "12", note: "Jammu–Pahalgam–Baltal–Srinagar group van", approxFare: "~₹49,000" },
      { vehicle: "Toyota Innova Crysta (From Hyderabad)", seats: "6–7", note: "14–16 Day Hyd–Katra–Kashmir highway SUV", approxFare: "~₹92,000" },
      { vehicle: "17-Seater Tempo Traveller (From Hyderabad)", seats: "12–17", note: "15–16 Day family/mandal Tempo Traveller", approxFare: "~₹1,28,000" },
      { vehicle: "27-Seater AC Mini Bus (From Hyderabad)", seats: "27", note: "Large group yatra coach", approxFare: "~₹1,78,000" },
    ],
  },
  {
    slug: "custom-temple-circuit",
    title: "Custom Temple Circuit",
    description: "Wargal Saraswati, Vemulawada, Basara, Bhadrachalam & custom yatras.",
    image: "/images/temple-circuit.jpg",
    duration: "1 to 5 Days Tailored",
    distance: "Custom Route",
    approxStartingFrom: "~₹12/km",
    stops: [
      "Wargal Vidya Saraswati & Dakshin Badrinath",
      "Vemulawada, Kondagattu & Dharmapuri",
      "Bhadrachalam, Annavaram & Simhachalam",
    ],
    itinerary: [
      "Share your preferred shrines, travel dates, and elder comfort requirements.",
      "Review per-km/day approximate tariffs and confirm final quote with our booking desk.",
      "Enjoy unhurried darshans with a single dedicated chauffeur.",
    ],
    inclusions: ["Flexible custom stops", "Clean sanitized AC cab", "24/7 dispatch phone support"],
    notes: [
      "Approximate per-km estimates shown • Total package quote tailored to your exact circuit",
      "Dedicated coordinator support throughout the yatra",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Flexible custom plan", approxFare: "~₹12/km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family circuit", approxFare: "~₹15/km" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Long multi-temple trip", approxFare: "~₹19/km" },
      { vehicle: "Tempo Traveller", seats: "12–17", note: "Group circuit van", approxFare: "~₹24/km" },
    ],
  },
  {
    slug: "telangana-temple-tour-packages",
    title: "Telangana Temples",
    sightseeingTitle: "Telangana Temple Tour Packages from Hyderabad",
    description:
      "Curated 1-to-5 day Telangana temple tour packages covering Yadagirigutta, Srisailam, Basara, Vemulawada, Ramappa, Bhadrachalam & Wargal.",
    overviewParagraph:
      "Book dedicated AC family cabs and Tempo Travellers from Hyderabad for complete Telangana temple tour packages. Visit major shrines including Yadagirigutta Sri Lakshmi Narasimha Swamy Temple, Swarnagiri, Surendrapuri, Wargal Vidya Saraswati, Basara Gnana Saraswati, Vemulawada Raja Rajeshwara, Ramappa Temple, Bhadrachalam, and Srisailam Mallikarjuna Jyotirlinga with calm darshan wait time.",
    image: "/images/temple-circuit.jpg",
    duration: "1 to 5 Days Customizable",
    distance: "140 – 1,100 km Round Trip",
    approxStartingFrom: "~₹2,400",
    stops: [
      "Yadagirigutta, Swarnagiri & Surendrapuri",
      "Basara Sri Gnana Saraswati & Vemulawada",
      "Srisailam Jyotirlinga & Alampur Jogulamba",
      "Warangal Thousand Pillar, Ramappa & Bhadrachalam",
    ],
    itinerary: [
      "Morning doorstep cab pickup from your home, hotel, or RGIA Airport in Hyderabad.",
      "Follow a relaxed circuit connecting your chosen Telangana temples with senior-friendly approach drops.",
      "Chauffeur waits calmly through abhishekam, Aksharabhyasam, and special darshans with clean overnight retention for multi-day yatras.",
      "Safe return drop directly to your doorstep in Hyderabad or Secunderabad.",
    ],
    inclusions: [
      "Private AC cab & Telangana route-specialist driver",
      "Doorstep pickup & drop across Hyderabad",
      "Flexible darshan waiting time",
      "24/7 booking & route support",
    ],
    notes: [
      "Approximate 1-day starting package rate shown • Multi-day Telangana circuits tailored to shrines covered",
      "Highway tolls, parking & state permits clarified transparently before confirmation",
    ],
    customFaqs: [
      {
        question: "Which temples are covered in Telangana temple tour packages from Hyderabad?",
        answer:
          "Popular Telangana temple circuits cover Yadagirigutta, Swarnagiri, Wargal Saraswati, Vemulawada, Kondagattu, Basara Saraswati, Ramappa Temple, Bhadrachalam, and Srisailam Mallikarjuna Swamy.",
      },
      {
        question: "Can we customize 1-day, 2-day, or 4-day Telangana temple packages?",
        answer:
          "Yes! Every Telangana temple tour package is fully customizable for couples, families with elders, or group Tempo Travellers based on your dates and darshan slots.",
      },
      {
        question: "Which cab is best for family Telangana temple tours?",
        answer:
          "Sedans (~₹2,400/day approx) suit up to 4 passengers, Ertiga MUVs (~₹3,200/day approx) suit 6 passengers, and Toyota Innova Crystas (~₹4,500/day approx) or 12–17 seater Tempo Travellers suit larger family pilgrimages.",
      },
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "1–4 Day family circuit", approxFare: "~₹2,400 / day" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "6-Seater family yatra", approxFare: "~₹3,200 / day" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Senior-friendly plush SUV", approxFare: "~₹4,500 / day" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "Joint family temple tour", approxFare: "~₹5,500 / day" },
    ],
  },
];

export const tourPackagesList: CardTourItem[] = [
  {
    slug: "yadadri-swarnagiri-surendrapuri-day-tour",
    title: "Family Tours",
    sightseeingTitle:
      "Hyderabad To Yadagirigutta, Surendrapuri & Swarnagiri Temple Cab Package",
    description:
      "One-day devotional family trip covering Yadagirigutta, Surendrapuri & Swarnagiri Temple.",
    overviewParagraph:
      "This one-day devotional cab package from Hyderabad is ideal for families, pilgrims, and senior citizens who wish to comfortably visit Yadagirigutta Sri Lakshmi Narasimha Swamy Temple, Surendrapuri Mythological Theme Park, and Swarnagiri Golden Temple in a single trip. Enjoy a safe, punctual, and peaceful journey with a professional driver and well-maintained vehicles.",
    image: "/images/place-yadadri.jpg",
    duration: "8 – 10 Hours (Including temple darshan & sightseeing)",
    distance: "Approx. 140 – 160 Kms (Round Trip)",
    approxStartingFrom: "~₹4,500",
    stops: [
      "Yadagirigutta Sri Lakshmi Narasimha Swamy Temple",
      "Surendrapuri Mythological Theme Park",
      "Swarnagiri Golden Temple",
    ],
    itinerary: [
      "Early-morning pickup from your Home / Hotel in Hyderabad, Secunderabad, or Uppal.",
      "Visit Swarnagiri Golden Temple near Bhuvanagiri for morning darshan.",
      "Proceed to Sri Lakshmi Narasimha Swamy Temple at Yadagirigutta with calm waiting during darshan.",
      "Afternoon visit to Surendrapuri Mythological Theme Park & comfortable return drop home.",
    ],
    inclusions: [
      "Cab for round trip from Hyderabad",
      "Pickup & drop from Home / Hotel",
      "Toll gate charges",
      "Parking charges",
      "Driver allowance (Batta)",
      "State permit (where applicable)",
      "GST @ applicable rates",
    ],
    exclusions: [
      "Entry fees at temples / attractions",
      "Special darshan tickets",
      "Meals (Breakfast / Lunch)",
      "Personal expenses",
      "Driver food",
      "Extra usage beyond package",
      "Multiple pickup & drop points",
    ],
    importantTerms: [
      "Package is valid for one calendar day (12:00 AM – 11:59 PM).",
      "Single pickup and drop location only.",
      "Extra kilometers will be charged if usage exceeds package limits.",
      "Darshan time depends on temple crowd and management rules.",
    ],
    whyChoose: [
      "Clean and well-maintained vehicles",
      "Experienced local drivers",
      "Transparent approximate pricing with no hidden charges",
      "Suitable for families, elders, and group travel",
      "On-time pickup and reliable service",
    ],
    customFaqs: [
      {
        question: "Is this a one-day package?",
        answer:
          "Yes, this is a one-day round-trip cab package from Hyderabad covering all three temples in 8–10 hours.",
      },
      {
        question: "Are darshan tickets included?",
        answer:
          "No, temple special darshan or VIP tickets must be purchased by the customer directly.",
      },
      {
        question: "Can we customize the trip?",
        answer:
          "Yes, customization is possible based on pickup area, timing, and extra stops with transparent additional charges if distance exceeds the slab.",
      },
      {
        question: "Is Tempo Traveller suitable for senior citizens?",
        answer:
          "Yes, our 12-seater Tempo Traveller with pushback seats and easy entry step is comfortable and ideal for group and senior citizen travel.",
      },
      {
        question: "Does the package include Surendrapuri entry fee?",
        answer:
          "No, Surendrapuri Mythological Theme Park entry tickets are excluded and payable directly at the counter.",
      },
    ],
    notes: [
      "Approximate all-inclusive 1-day devotional package fares shown above",
      "Senior-citizen friendly drop-off at temple hill shuttle/approach road",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "4 Seater", note: "Families & couples", approxFare: "~₹4,500" },
      { vehicle: "Ertiga", seats: "6 Seater", note: "Medium family MPV", approxFare: "~₹5,500" },
      { vehicle: "Toyota Innova", seats: "7 Seater", note: "Spacious highway cab", approxFare: "~₹6,000" },
      { vehicle: "Toyota Innova Crysta", seats: "7 Seater", note: "Captain seats for elders", approxFare: "~₹6,500" },
      { vehicle: "12 Seater Tempo Traveller", seats: "12 Seater", note: "Joint family yatra van", approxFare: "~₹8,500" },
    ],
  },
  {
    slug: "spiritual-temple-circuit",
    title: "Spiritual Tours",
    description: "Calm temple circuits: Wargal, Vemulawada, Srisailam, Tirupati & Shirdi.",
    image: "/images/shirdi-shrine.jpg",
    duration: "1 to 4 Days",
    distance: "Custom Temple Circuit",
    approxStartingFrom: "~₹2,400",
    stops: ["Yadagirigutta", "Wargal & Kondapochamma", "Srisailam / Tirupati / Shirdi"],
    itinerary: [
      "Morning or dawn pickup tailored around temple abhishekam and aarti timings.",
      "Senior-citizen friendly drop-offs close to temple shuttle/entry points.",
      "Unrushed darshan wait time with reliable return travel.",
    ],
    inclusions: ["Dedicated AC vehicle", "Route-specialist driver", "24/7 dispatch support"],
    notes: [
      "Approximate starting daily/1-day rate shown • Multi-day quote based on temples selected",
      "Zero rush — driver waits through all pujas",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "1–4 passengers", approxFare: "~₹2,400 / day" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family spiritual trip", approxFare: "~₹3,200 / day" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Plush long-distance comfort", approxFare: "~₹4,500 / day" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group pilgrimage", approxFare: "~₹5,500 / day" },
    ],
  },
  {
    slug: "weekend-getaways",
    title: "Weekend Getaways",
    description: "Short escapes to Ananthagiri Hills, Nagarjuna Sagar, Warangal & Laknavaram.",
    image: "/images/hills-coastal.jpg",
    duration: "1–2 Days",
    distance: "180–520 km round trip",
    approxStartingFrom: "~₹3,200",
    stops: ["Ananthagiri Hills & Kotepally", "Nagarjuna Sagar & Ethipothala", "Warangal Fort & Ramappa"],
    itinerary: [
      "Early Saturday morning pickup from Hyderabad city limits.",
      "Scenic highway drive with viewpoints, waterfalls, and heritage fort stops.",
      "Flexible Sunday evening return straight to your home.",
    ],
    inclusions: ["Clean AC vehicle & fuel", "Sightseeing stops along route", "Doorstep pickup & drop"],
    notes: [
      "Approximate 1-day getaway start • Final weekend quote based on destination & days",
      "Custom itinerary timing on request",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Couple / small family", approxFare: "~₹3,200+" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Friends & family", approxFare: "~₹4,200+" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Highway comfort", approxFare: "~₹5,800+" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Weekend group trip", approxFare: "~₹7,500+" },
    ],
  },
  {
    slug: "holiday-packages",
    title: "Holiday Packages",
    description: "Longer South India holidays to Araku, Visakhapatnam, Coorg, Ooty & Goa.",
    image: "/images/place-vizag.jpg",
    duration: "3 to 7 Days",
    distance: "Outstation Multi-Day",
    approxStartingFrom: "~₹12/km",
    stops: ["Visakhapatnam & Araku Valley", "Bangalore – Mysore – Coorg", "Hampi & Goa Coastal"],
    itinerary: [
      "Custom multi-city transport plan tailored to your holiday dates and hotel bookings.",
      "Experienced inter-state chauffeurs familiar with tourist spots and hill ghats.",
      "Comfortable SUVs and Tempo Travellers with ample luggage capacity.",
    ],
    inclusions: ["Full trip vehicle retention", "24/7 trip desk assistance", "Custom itinerary pacing"],
    notes: [
      "Approximate outstation per-km rate shown • Multi-day package confirmed on enquiry",
      "Interstate permit details shared upfront",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Budget holiday", approxFare: "~₹12/km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family holiday", approxFare: "~₹15/km" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Best for long multi-day trips", approxFare: "~₹19/km" },
      { vehicle: "Tempo Traveller", seats: "12–17", note: "Group holiday van", approxFare: "~₹24/km" },
    ],
  },
  {
    slug: "group-tours",
    title: "Group Tours",
    description: "12–50 seater Tempo Travellers, Mini Buses & Coaches for family & office groups.",
    image: "/images/fleet-urbania-interior-seats.jpg",
    duration: "1 to 7 Days",
    distance: "Local & Outstation",
    approxStartingFrom: "~₹5,500",
    stops: ["Team Offsites & Resorts", "Wedding Guest Shuttles", "Joint-Family Pilgrimages"],
    itinerary: [
      "Single pickup or multi-point pickup coordination across Hyderabad and Yadadri.",
      "Spacious pushback AC coaches with dedicated luggage racks.",
      "Single point-of-contact coordinator for seamless group logistics.",
    ],
    inclusions: ["12/17/27/45-seater vehicle options", "Experienced group driver", "Sound & AC cabin"],
    notes: [
      "Approximate local day starting fare shown • Outstation per-km quote on enquiry",
      "Multiple pickup stops can be arranged",
    ],
    vehicleOptions: [
      { vehicle: "12-Seater Tempo Traveller", seats: "12", note: "Compact group tour", approxFare: "~₹5,500" },
      { vehicle: "17-Seater Tempo Traveller", seats: "17", note: "Medium group tour", approxFare: "~₹6,200" },
      { vehicle: "27-Seater Mini Bus", seats: "27", note: "Weddings & corporate", approxFare: "~₹7,800" },
      { vehicle: "45-Seater Luxury Coach", seats: "45", note: "Mega group & events", approxFare: "~₹12,500" },
    ],
  },
  {
    slug: "city-sightseeing",
    title: "City Sightseeing",
    sightseeingTitle: "Hyderabad Sightseeing Taxi & City Tour Package",
    description:
      "8Hr/80Km & 12Hr/120Km Hyderabad sightseeing taxi covering Charminar, Golconda Fort, Birla Mandir & Hussain Sagar.",
    overviewParagraph:
      "Explore the Pearl City comfortably with our dedicated Hyderabad City Sightseeing cab package. Ideal for visiting families, weekend guests, and corporate travelers wanting relaxed private transport across Hyderabad's iconic heritage monuments, lakeside parks, and Old City bazaars.",
    image: "/images/place-hyderabad.jpg",
    duration: "8 – 10 Hours (80 – 100 Kms Slab)",
    distance: "Approx. 80 – 100 Kms (City Loop)",
    approxStartingFrom: "~₹2,400",
    stops: [
      "Charminar & Laad Bazaar",
      "Chowmahalla Palace & Salar Jung Museum",
      "Golconda Fort & Qutb Shahi Tombs",
      "Birla Mandir, Hussain Sagar & Necklace Road",
    ],
    itinerary: [
      "8:30 AM pickup from your home, hotel, railway station, or RGIA Airport.",
      "Morning visit to Birla Mandir, Salar Jung Museum, and Charminar / Chowmahalla heritage zone.",
      "Afternoon drive to Golconda Fort followed by evening Necklace Road / Hussain Sagar Lake boat point.",
      "Evening return drop straight to your hotel or residence.",
    ],
    inclusions: [
      "Private AC cab for full Hyderabad city loop",
      "Pickup & drop from Home / Hotel",
      "Experienced local Hyderabad chauffeur",
      "8Hr/80Km local city package coverage",
    ],
    exclusions: [
      "Monument entry tickets & boating passes",
      "Meals (Breakfast / Lunch / Dinner)",
      "Personal expenses & camera fees",
      "Parking fees at tourist monuments (at actuals)",
      "Extra hours / kilometers beyond agreed slab",
      "Multiple out-of-city pickup & drop points",
    ],
    importantTerms: [
      "Package counts within one calendar day (12:00 AM – 11:59 PM).",
      "Single pickup and drop location within Hyderabad GHMC limits.",
      "Extra hours and kilometers beyond 8Hr/80Km slab charged per vehicle tier.",
      "Monument visiting order adjusts easily for traffic and Salar Jung / museum closing days.",
    ],
    customFaqs: [
      {
        question: "Which monuments are covered in the Hyderabad City Sightseeing package?",
        answer:
          "Popular stops include Charminar, Chowmahalla Palace, Salar Jung Museum, Golconda Fort, Birla Mandir, Hussain Sagar, and Lumbini Park—customizable to your pace.",
      },
      {
        question: "Are monument entry tickets and parking included?",
        answer:
          "Monument tickets are excluded; parking fees and extra overtime charges (if any) are communicated transparently.",
      },
      {
        question: "Which days are Salar Jung Museum or Chowmahalla closed?",
        answer:
          "Salar Jung Museum and Chowmahalla Palace are typically closed on Fridays—our local drivers help reorder stops accordingly.",
      },
      {
        question: "Can we upgrade to 12 Hours / 120 Kms?",
        answer:
          "Yes, easily upgrade to 12Hr/120Km (Sedan ~₹3,200, Ertiga ~₹4,200, Crysta ~₹5,800 approx) for relaxed evening shopping and dinner.",
      },
      {
        question: "Is airport pickup available before starting city sightseeing?",
        answer:
          "Yes, we can start your sightseeing directly from RGIA Shamshabad Airport or Hyderabad railway stations.",
      },
    ],
    notes: [
      "Approximate 8Hr / 80Km city tour tariff shown • 12Hr slab & final quote confirmed on call",
      "Customizable stop order matched to monument open hours",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "4 Seater", note: "8Hr city loop", approxFare: "~₹2,400" },
      { vehicle: "Ertiga", seats: "6 Seater", note: "Family sightseeing", approxFare: "~₹3,200" },
      { vehicle: "Toyota Innova", seats: "7 Seater", note: "Spacious family SUV", approxFare: "~₹3,800" },
      { vehicle: "Toyota Innova Crysta", seats: "7 Seater", note: "Premium comfort", approxFare: "~₹4,500" },
      { vehicle: "12 Seater Tempo Traveller", seats: "12 Seater", note: "Group city sightseeing", approxFare: "~₹5,500" },
    ],
  },
  {
    slug: "nature-hill-stations",
    title: "Nature & Hill Stations",
    description: "Green hills, waterfalls, and cool scenic highway drives from Telangana.",
    image: "/images/hills-coastal.jpg",
    duration: "2 to 5 Days",
    distance: "Outstation Scenic Routes",
    approxStartingFrom: "~₹12/km",
    stops: ["Maredumilli & Papikondalu", "Araku Valley & Borra Caves", "Chikmagalur & Coorg"],
    itinerary: [
      "Comfortable hill-ready SUVs & MUVs driven by experienced ghat chauffeurs.",
      "Flexible sunrise viewpoint & waterfall stops along the way.",
      "Stress-free return journey back to Hyderabad or Yadadri.",
    ],
    inclusions: ["Hill-experienced driver", "Full AC vehicle", "Customizable route stops"],
    notes: [
      "Approximate outstation per-km rate shown • Exact hill-station quote on Call or WhatsApp",
      "Vehicles inspected prior to every ghat trip",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "2–4 travelers", approxFare: "~₹12/km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family hill trip", approxFare: "~₹15/km" },
      { vehicle: "Toyota Innova Crysta", seats: "6–7", note: "Top pick for ghat drives", approxFare: "~₹19/km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Scenic group tour", approxFare: "~₹24/km" },
    ],
  },
  {
    slug: "customized-tours",
    title: "Customized Tours",
    description: "8Hr local rentals, multi-city business tours, or bespoke family itineraries.",
    image: "/images/fleet-brezza-interior.jpg",
    duration: "Flexible (4 Hrs to 10 Days)",
    distance: "Tailored to Your Plan",
    approxStartingFrom: "~₹1,600",
    stops: ["Your Pickup Point", "Custom Stops & Temples", "Your Preferred Drop"],
    itinerary: [
      "Send your dates, headcount, and preferred stops on WhatsApp or Call.",
      "Review approximate slab or per-km tariffs and confirm final quote with our dispatch team.",
      "Confirm quickly with dedicated 24/7 trip support.",
    ],
    inclusions: ["Choice of 8 vehicle models", "Flexible start times", "24/7 WhatsApp & Phone help"],
    notes: [
      "Approximate starting tariff shown • Every itinerary, stop & fare tailored around your trip",
      "Direct discussion with our booking desk before confirmation",
    ],
    vehicleOptions: [
      { vehicle: "Hatchbacks & Sedans", seats: "Up to 4", note: "City & airport runs", approxFare: "~₹11–12/km" },
      { vehicle: "Ertiga & Innova Crysta", seats: "6–7", note: "Family & outstation", approxFare: "~₹15–19/km" },
      { vehicle: "Premium & Luxury Cars", seats: "Up to 4", note: "Corporate & weddings", approxFare: "~₹24–60/km" },
      { vehicle: "Tempo Traveller & Coaches", seats: "12–50", note: "Group events", approxFare: "~₹24–48/km" },
    ],
  },
];

export const hyderabadSightseeingSpecificPackages: CardTourItem[] = [
  {
    slug: "dakshin-badrinath-wargal-temple-tour",
    title: "Dakshin Badrinath + Wargal",
    sightseeingTitle:
      "Hyderabad To Dakshin Badrinath Temple + Wargal Saraswati Temple Cab Tour",
    description:
      "One-day sacred yatra to Dakshin Badrinath Temple, Wargal Vidya Saraswati Shrine & Kondapochamma Reservoir.",
    overviewParagraph:
      "This serene one-day devotional cab tour from Hyderabad is designed for students, families, and senior citizens seeking blessings at Dakshin Badrinath Temple and Sri Vidya Saraswati Temple in Wargal along with a scenic halt at Kondapochamma Sagar.",
    image: "/images/temple-circuit.jpg",
    duration: "8 – 10 Hours (One-Day Round Trip)",
    distance: "Approx. 150 – 170 Kms (Round Trip)",
    approxStartingFrom: "~₹4,200",
    stops: [
      "Dakshin Badrinath Temple (Banda Mylaram)",
      "Sri Vidya Saraswati Temple, Wargal",
      "Kondapochamma Sagar Reservoir Viewpoint",
    ],
    itinerary: [
      "Morning doorstep pickup from your Home / Hotel in Hyderabad or Secunderabad.",
      "Scenic drive towards Wargal hilltop Sri Vidya Saraswati Temple for darshan & Aksharabhyasam.",
      "Proceed to Dakshin Badrinath Temple for unhurried darshan followed by Kondapochamma Sagar stop.",
      "Comfortable return drop home by evening.",
    ],
    inclusions: [
      "Cab for round trip from Hyderabad",
      "Pickup & drop from Home / Hotel",
      "Toll gate charges",
      "Parking charges",
      "Driver allowance (Batta)",
      "GST @ applicable rates",
    ],
    exclusions: [
      "Special Aksharabhyasam or darshan tickets",
      "Temple entry / pooja materials",
      "Meals (Breakfast / Lunch)",
      "Personal expenses",
      "Driver food",
      "Extra usage beyond package limits",
    ],
    importantTerms: [
      "Package is valid for one calendar day (12:00 AM – 11:59 PM).",
      "Single pickup and drop location only.",
      "Extra kilometers will be charged if usage exceeds package limits.",
      "Darshan duration depends on temple timings and crowd.",
    ],
    customFaqs: [
      {
        question: "Is this a one-day round-trip cab package from Hyderabad?",
        answer:
          "Yes, the cab covers Dakshin Badrinath Temple, Wargal Vidya Saraswati Temple, and Kondapochamma Sagar in one comfortable day.",
      },
      {
        question: "Are Aksharabhyasam or pooja tickets included?",
        answer:
          "No, special pooja or Aksharabhyasam tickets at Wargal temple are purchased directly at the temple counter.",
      },
      {
        question: "Can elders travel comfortably on this route?",
        answer:
          "Yes, Siddipet highway roads are smooth, and our Ertiga, Innova Crysta & Tempo Traveller cabs offer easy entry for senior citizens.",
      },
      {
        question: "Can we combine Yadagirigutta on the same day?",
        answer:
          "Custom extensions to Yadagirigutta can be arranged cleanly on Call or WhatsApp with updated km estimate.",
      },
      {
        question: "Are tolls and driver batta covered?",
        answer:
          "Yes, highway toll gates, parking charges, and driver allowance are included in this package estimate.",
      },
    ],
    notes: [
      "Popular weekend devotional trip for student blessings & family peace",
      "Senior-citizen friendly drop close to temple approach",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "4 Seater", note: "Couples & small families", approxFare: "~₹4,200" },
      { vehicle: "Ertiga", seats: "6 Seater", note: "Comfortable family MPV", approxFare: "~₹5,200" },
      { vehicle: "Toyota Innova", seats: "7 Seater", note: "Spacious family SUV", approxFare: "~₹5,800" },
      { vehicle: "Toyota Innova Crysta", seats: "7 Seater", note: "Captain seats for elders", approxFare: "~₹6,400" },
      { vehicle: "12 Seater Tempo Traveller", seats: "12 Seater", note: "Group pilgrimage van", approxFare: "~₹8,200" },
    ],
  },
  {
    slug: "hyderabad-temples-tour-package",
    title: "Hyderabad Temples Tour",
    sightseeingTitle: "Hyderabad Temples Tour Package",
    description:
      "Full-day sacred tour covering Birla Mandir, Chilkur Balaji, Peddamma Thalli & Sanghi Temple.",
    overviewParagraph:
      "Experience Hyderabad's most revered city and hill shrines in a calm, unhurried one-day private cab package. Perfect for devotees, families, and senior citizens visiting Birla Mandir, Chilkur Balaji (Visa Balaji), Peddamma Thalli, and Sanghi Temple without worrying about city traffic or parking.",
    image: "/images/place-swarnagiri.jpg",
    duration: "8 – 10 Hours (Full-Day Temple Circuit)",
    distance: "Approx. 110 – 130 Kms (Round Trip)",
    approxStartingFrom: "~₹3,200",
    stops: [
      "Birla Mandir (Sri Venkateswara Hilltop Shrine)",
      "Chilkur Balaji Temple (Visa Balaji)",
      "Peddamma Thalli Temple, Jubilee Hills",
      "Sanghi Temple / Ashtalakshmi Temple (custom choice)",
    ],
    itinerary: [
      "Morning doorstep pickup from your Home or Hotel in Hyderabad.",
      "Visit Birla Mandir overlooking Hussain Sagar followed by Peddamma Thalli Temple in Jubilee Hills.",
      "Drive smoothly out to Chilkur Balaji Temple with patient chauffeur wait during pradakshinas.",
      "Evening visit to Sanghi Temple or Ashtalakshmi Temple and return drop home.",
    ],
    inclusions: [
      "Private AC cab for Hyderabad city temple circuit",
      "Pickup & drop from Home / Hotel",
      "Driver allowance (Batta)",
      "Basic city temple parking support",
    ],
    exclusions: [
      "Temple entry / special darshan tickets",
      "Meals (Breakfast / Lunch)",
      "Personal expenses & prasad",
      "Toll charges / ORR fees (where applicable)",
      "Extra km or hours beyond agreed slab",
      "Multiple unscheduled pickup & drop points",
    ],
    importantTerms: [
      "Package is valid for one calendar day (12:00 AM – 11:59 PM).",
      "Single pickup and drop location within GHMC limits.",
      "Temples generally close afternoon 1:00 PM – 4:00 PM; driver helps sequence stops smoothly.",
      "Extra kilometers beyond 130 kms charged transparently per tier.",
    ],
    customFaqs: [
      {
        question: "How many temples can we cover in one day?",
        answer:
          "You can comfortably cover 4–5 major city shrines including Birla Mandir, Peddamma Thalli, Chilkur Balaji, and Sanghi Temple within 8–10 hours.",
      },
      {
        question: "Does the driver wait during Chilkur Balaji 108 pradakshinas?",
        answer:
          "Yes! Our chauffeur waits patiently throughout your 11 or 108 pradakshinas and darshan.",
      },
      {
        question: "Can we customize the temple list?",
        answer:
          "Yes—swap or add Karmanghat Hanuman, Jagannath Temple, or Shamirpet Ratnalayam easily while confirming.",
      },
      {
        question: "Which car is best for senior citizens?",
        answer:
          "Toyota Innova Crysta or Ertiga offers spacious legroom and low-effort entry for elderly devotees.",
      },
      {
        question: "Are ORR tolls or extra parking included?",
        answer:
          "ORR tolls (if taken for speed) and temple lot parking are clarified upfront before confirming the final quote.",
      },
    ],
    notes: [
      "Ideal dawn-to-evening family devotional plan across Hyderabad",
      "Driver coordinates around afternoon temple closing hours",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "4 Seater", note: "1–4 passengers", approxFare: "~₹3,200" },
      { vehicle: "Ertiga", seats: "6 Seater", note: "Family devotional car", approxFare: "~₹4,200" },
      { vehicle: "Toyota Innova", seats: "7 Seater", note: "Comfort SUV", approxFare: "~₹4,800" },
      { vehicle: "Toyota Innova Crysta", seats: "7 Seater", note: "Premium elder comfort", approxFare: "~₹5,400" },
      { vehicle: "12 Seater Tempo Traveller", seats: "12 Seater", note: "Group temple yatra", approxFare: "~₹7,000" },
    ],
  },
  {
    slug: "ramoji-film-city-cab-package",
    title: "Ramoji Film City Package",
    sightseeingTitle: "Hyderabad To Ramoji Film City Cab Package",
    description:
      "Full-day private round-trip cab from Hyderabad with optional Sanghi Temple evening visit.",
    overviewParagraph:
      "Make the most of your day at the world's largest integrated film studio complex with our dedicated Hyderabad to Ramoji Film City cab package. Skip long bus queues with direct Home/Hotel doorstep pickup, guaranteed evening pickup after the lights show, and an optional Sanghi Temple stop nearby.",
    image: "/images/hyderabad-heritage.jpg",
    duration: "10 – 12 Hours (Opening to Evening Return)",
    distance: "Approx. 85 – 110 Kms (Round Trip)",
    approxStartingFrom: "~₹2,800",
    stops: [
      "Ramoji Film City Main Entrance / Eureka Complex",
      "Optional Morning/Evening Sanghi Temple Stop (10 km from RFC)",
      "Vijayawada Highway (NH65) Return Corridor",
    ],
    itinerary: [
      "8:00 AM doorstep pickup from Home, Hotel, or RGIA Airport so you reach Ramoji Film City by opening time (9:00 AM).",
      "Drop right near the Ramoji main ticket plaza; cab & driver remain on standby all day.",
      "Optional brief stop at hilltop Sanghi Temple before or after studio hours.",
      "Comfortable post-closing return drive straight home by 8:30–9:30 PM.",
    ],
    inclusions: [
      "Round-trip private AC cab from Hyderabad",
      "Doorstep pickup & late-evening drop back home",
      "ORR / NH65 toll gate charges",
      "Parking at Ramoji Film City",
      "Driver allowance (Batta)",
    ],
    exclusions: [
      "Ramoji Film City Studio entry tickets (Star / General / Bahubali)",
      "Food, snacks & shows inside Ramoji Film City",
      "Personal expenses",
      "Extra waiting past 10:30 PM or extra detours",
      "Multiple city pickup points",
    ],
    importantTerms: [
      "Package is valid for one calendar day (12:00 AM – 11:59 PM).",
      "Single pickup and drop location within Hyderabad city / RGIA.",
      "Cab drops guests at entrance; inside-studio movement runs on Ramoji internal vintage coaches.",
      "Confirm return timing directly with your chauffeur inside Ramoji closing hours.",
    ],
    customFaqs: [
      {
        question: "Are Ramoji Film City entry tickets included in the cab fare?",
        answer:
          "No, Ramoji Film City admission tickets must be booked directly on Ramoji's official counter or website; this package covers private round-trip AC cab transport.",
      },
      {
        question: "Will the driver wait until Ramoji closes in the evening?",
        answer:
          "Yes! Our full-day Ramoji package waits comfortably through closing (~8:00–8:30 PM) so your family never struggles for late-night transport on NH65.",
      },
      {
        question: "Can we include Sanghi Temple on the same trip?",
        answer:
          "Yes, Sanghi Temple sits just 10 km away near Anajpur/Abdullapurmet and makes a great quick morning or evening add-on.",
      },
      {
        question: "Can you pick us up from RGIA Shamshabad Airport?",
        answer:
          "Yes, direct ORR pickup from RGIA Airport to Ramoji Film City and evening hotel drop is available.",
      },
      {
        question: "Which vehicle works best for big families or corporate groups?",
        answer:
          "We recommend Ertiga/Innova Crysta for 5–7 people, and our 12 or 17-seater Tempo Traveller for extended families or office outings.",
      },
    ],
    notes: [
      "Timed for 9:00 AM studio opening through evening return",
      "Private standby AC cab along NH65 & ORR corridor",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "4 Seater", note: "Couples & small families", approxFare: "~₹2,800" },
      { vehicle: "Ertiga", seats: "6 Seater", note: "Family group cab", approxFare: "~₹3,600" },
      { vehicle: "Toyota Innova", seats: "7 Seater", note: "Spacious day tour", approxFare: "~₹4,200" },
      { vehicle: "Toyota Innova Crysta", seats: "7 Seater", note: "Premium comfort", approxFare: "~₹4,800" },
      { vehicle: "12 Seater Tempo Traveller", seats: "12 Seater", note: "Big family / office group", approxFare: "~₹6,500" },
    ],
  },
];

const yadadriTriTemplePkg = tourPackagesList.find(
  (p) => p.slug === "yadadri-swarnagiri-surendrapuri-day-tour"
)!;
const citySightseeingPkg = tourPackagesList.find(
  (p) => p.slug === "city-sightseeing"
)!;

/** Ordered 5-card Hyderabad Sightseeing showcase matching the dedicated package taxonomy. */
export const hyderabadSightseeingPackages: CardTourItem[] = [
  hyderabadSightseeingSpecificPackages[0],
  hyderabadSightseeingSpecificPackages[1],
  hyderabadSightseeingSpecificPackages[2],
  citySightseeingPkg,
  yadadriTriTemplePkg,
];

/** Deduplicated list of all explorable pilgrimage, sightseeing, and tour packages. */
export const allTourAndPilgrimagePackages: CardTourItem[] = [
  ...pilgrimageTours,
  ...tourPackagesList,
  ...hyderabadSightseeingSpecificPackages,
];

export type DestinationRegion =
  | "Telangana"
  | "Andhra Pradesh"
  | "South & Coast"
  | "West & Central"
  | "North, East & Himalayas";

export interface DestinationRoute {
  slug: string;
  name: string;
  routeTitle: string;
  region: DestinationRegion;
  image: string;
  distance: string;
  travelTime: string;
  tripModes: string;
  overviewParagraph?: string;
  startingPriceLabel?: string;
  primaryPriceHeading?: string;
  secondaryColHeading?: string;
  approxOneWay?: string;      // e.g. "~₹1,800" (Sedan one-way)
  approxRoundTrip?: string;   // e.g. "~₹2,800" (Sedan round trip / yatra package)
  highlights: string[];
  inclusionsOverride?: string[];
  exclusionsOverride?: string[];
  termsOverride?: string[];
  customFaqs?: Array<{ question: string; answer: string }>;
  vehicleOptions: VehicleOptionItem[];
}

function buildYatraDestinationRoute(
  slug: string,
  config: {
    routeTitle: string;
    region: DestinationRegion;
    tripModes: string;
    startingPriceLabel?: string;
    highlights: string[];
  }
): DestinationRoute {
  const pkg = pilgrimageTours.find((p) => p.slug === slug);
  if (!pkg) {
    throw new Error(`Missing pilgrimageTours entry for destination: ${slug}`);
  }
  return {
    slug: pkg.slug,
    name: pkg.title,
    routeTitle: config.routeTitle,
    region: config.region,
    image: pkg.image,
    distance: pkg.distance,
    travelTime: pkg.duration,
    tripModes: config.tripModes,
    overviewParagraph: pkg.overviewParagraph,
    startingPriceLabel:
      config.startingPriceLabel ?? "Approx Yatra Package (Base Pickup)",
    primaryPriceHeading: "Yatra Fare (Approx)",
    secondaryColHeading: "Trip Scope",
    approxRoundTrip: pkg.approxStartingFrom,
    highlights: config.highlights,
    inclusionsOverride: pkg.inclusions,
    exclusionsOverride: pkg.exclusions,
    termsOverride: pkg.importantTerms,
    customFaqs: pkg.customFaqs,
    vehicleOptions: pkg.vehicleOptions,
  };
}

export const popularDestinations: DestinationRoute[] = [
  {
    slug: "hyderabad",
    name: "Hyderabad",
    routeTitle: "Yadadri / RGIA ⇄ Hyderabad City Cabs",
    region: "Telangana",
    image: "/images/place-hyderabad.jpg",
    distance: "65 km (Yadadri) / 35 km (RGIA)",
    travelTime: "1 – 1.5 Hours",
    tripModes: "One-Way • 8Hr/80Km • Airport",
    approxOneWay: "~₹1,200",
    approxRoundTrip: "~₹2,000",
    highlights: ["RGIA Shamshabad Airport", "Hitech City & Gachibowli", "Charminar & Secunderabad"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Airport drop & 8Hr/80Km local", approxFare: "~₹1,200 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family pickup & city tour", approxFare: "~₹1,600 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Spacious airport & city travel", approxFare: "~₹1,900 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "VIP airport & full-day hire", approxFare: "~₹2,200 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12–17", note: "Group airport & city transfers", approxFare: "~₹3,500 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "yadagirigutta",
    name: "Yadagirigutta",
    routeTitle: "Hyderabad / RGIA to Yadagirigutta Cabs",
    region: "Telangana",
    image: "/images/place-yadadri.jpg",
    distance: "65 km (City) / 88 km (RGIA)",
    travelTime: "1.5 Hours",
    tripModes: "One-Way • Same-Day Darshan",
    approxOneWay: "~₹1,200",
    approxRoundTrip: "~₹2,400",
    highlights: ["Sri Lakshmi Narasimha Swamy Temple", "Swarnagiri Temple", "Surendrapuri Museum"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "One-way & round-trip darshan", approxFare: "~₹1,200 one-way", approxRoundTripPerKm: "~₹2,400 day slab" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family temple day package", approxFare: "~₹1,600 one-way", approxRoundTripPerKm: "~₹3,200 day slab" },
      { vehicle: "Toyota Innova", seats: "7", note: "Comfortable family darshan", approxFare: "~₹1,900 one-way", approxRoundTripPerKm: "~₹3,800 day slab" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Captain seats for elders", approxFare: "~₹2,200 one-way", approxRoundTripPerKm: "~₹4,500 day slab" },
      { vehicle: "12-Seater Tempo Traveller", seats: "12", note: "Group darshan van", approxFare: "~₹3,500 one-way", approxRoundTripPerKm: "~₹5,500 day slab" },
    ],
  },
  {
    slug: "srisailam",
    name: "Srisailam",
    routeTitle: "Hyderabad to Srisailam Taxi",
    region: "Telangana",
    image: "/images/place-srisailam.jpg",
    distance: "~215 km (One Way)",
    travelTime: "4.5 – 5.5 Hours",
    tripModes: "1-Day & 2-Day Packages",
    approxOneWay: "~₹2,800",
    approxRoundTrip: "~₹5,200",
    highlights: ["Mallikarjuna Swamy Jyotirlinga", "Nallamala Forest & Octopus View", "Srisailam Dam"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "1-Day express or 2-Day stay", approxFare: "~₹2,800 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Nallamala drive", approxFare: "~₹3,600 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Trusted ghat highway SUV", approxFare: "~₹4,100 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Smooth ghat road comfort", approxFare: "~₹4,600 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "12-Seater Tempo Traveller", seats: "12", note: "2-Day group yatra", approxFare: "~₹6,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "warangal",
    name: "Warangal",
    routeTitle: "Hyderabad to Warangal Cab",
    region: "Telangana",
    image: "/images/place-warangal.jpg",
    distance: "~150 km (One Way)",
    travelTime: "3 – 3.5 Hours (NH163)",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹2,200",
    approxRoundTrip: "~₹4,000",
    highlights: ["Thousand Pillar Temple & Warangal Fort", "Ramappa UNESCO Temple", "Yadadri Highway En Route"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "NH163 highway drop & return", approxFare: "~₹2,200 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family heritage trip", approxFare: "~₹2,800 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Spacious family SUV", approxFare: "~₹3,200 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Executive Warangal + Ramappa tour", approxFare: "~₹3,600 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group heritage & Laknavaram trip", approxFare: "~₹4,800 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "karimnagar",
    name: "Karimnagar",
    routeTitle: "Hyderabad to Karimnagar Cab",
    region: "Telangana",
    image: "/images/place-karimnagar.jpg",
    distance: "~165 km (One Way)",
    travelTime: "3.5 Hours",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹2,400",
    approxRoundTrip: "~₹4,300",
    highlights: ["Lower Manair Dam & Cable Bridge", "Elgandal Fort", "Vemulawada & Kondagattu Add-ons"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Direct Rajiv Rahadari cab", approxFare: "~₹2,400 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family & temple visit", approxFare: "~₹3,000 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Comfortable highway SUV", approxFare: "~₹3,500 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Executive & senior-friendly ride", approxFare: "~₹3,900 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group Kondagattu + Vemulawada", approxFare: "~₹5,200 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "basara",
    name: "Basara Saraswati",
    routeTitle: "Hyderabad to Basara Taxi",
    region: "Telangana",
    image: "/images/temple-circuit.jpg",
    distance: "~210 km (One Way)",
    travelTime: "4 – 4.5 Hours (NH44)",
    tripModes: "One-Way • Same-Day Aksharabhyasam",
    overviewParagraph:
      "Book a private Hyderabad to Basara taxi for Sri Gnana Saraswati Temple darshan and early-morning Aksharabhyasam rituals along the Godavari banks. Clean AC Sedans, Ertiga MUVs, Innova Crystas, and Tempo Travellers with doorstep pickup across Hyderabad and calm temple waiting time.",
    approxOneWay: "~₹2,750",
    approxRoundTrip: "~₹5,000",
    highlights: [
      "Sri Gnana Saraswati Temple & Aksharabhyasam",
      "Veda Vyasa Guha & Godavari River Ghat",
      "Dichpally & Nizamabad En-Route Stops",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "NH44 direct & Aksharabhyasam return", approxFare: "~₹2,750 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Basara temple trip", approxFare: "~₹3,500 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Spacious family SUV", approxFare: "~₹4,000 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Elder-friendly plush SUV", approxFare: "~₹4,500 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group family Aksharabhyasam", approxFare: "~₹5,800 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "ramappa-temple",
    name: "Ramappa Temple",
    routeTitle: "Hyderabad to Ramappa Temple Cab",
    region: "Telangana",
    image: "/images/place-warangal.jpg",
    distance: "~215 km (One Way)",
    travelTime: "4.5 Hours (via Warangal)",
    tripModes: "One-Way • Weekend Heritage & Lake",
    overviewParagraph:
      "Travel comfortably with a dedicated Hyderabad to Ramappa Temple cab covering the UNESCO World Heritage Kakatiya Rudreshwara Temple, Ramappa Lake, Laknavaram Suspension Bridge, and optional Thousand Pillar Temple & Warangal Fort sightseeing in one smooth family road trip.",
    approxOneWay: "~₹2,850",
    approxRoundTrip: "~₹5,200",
    highlights: [
      "UNESCO Kakatiya Ramappa Temple",
      "Laknavaram Suspension Bridge & Islands",
      "Thousand Pillar & Warangal Fort En Route",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "1-Day & weekend Ramappa heritage cab", approxFare: "~₹2,850 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Ramappa + Laknavaram trip", approxFare: "~₹3,600 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Comfortable highway & forest SUV", approxFare: "~₹4,100 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Executive Warangal + Ramappa SUV", approxFare: "~₹4,600 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group heritage & nature trip", approxFare: "~₹6,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "vijayawada",
    name: "Vijayawada",
    routeTitle: "Hyderabad to Vijayawada Cab",
    region: "Andhra Pradesh",
    image: "/images/place-vijayawada.jpg",
    distance: "~275 km (One Way)",
    travelTime: "5 – 5.5 Hours (NH65)",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹3,400",
    approxRoundTrip: "~₹6,200",
    highlights: ["Kanaka Durga Temple", "Prakasam Barrage", "Undavalli Caves & Amaravati"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Direct NH65 highway drop", approxFare: "~₹3,400 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family intercity trip", approxFare: "~₹4,500 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Spacious family highway ride", approxFare: "~₹5,000 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Executive & temple trip", approxFare: "~₹5,500 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group travel", approxFare: "~₹7,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "guntur",
    name: "Guntur",
    routeTitle: "Hyderabad to Guntur Cab",
    region: "Andhra Pradesh",
    image: "/images/place-guntur.jpg",
    distance: "~285 km (One Way)",
    travelTime: "5 – 5.5 Hours",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹3,600",
    approxRoundTrip: "~₹6,500",
    highlights: ["Mangalagiri Panakala Narasimha", "Kondaveedu Fort", "Amaravati Stupa & Undavalli"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Direct Miryalaguda / NH65 route", approxFare: "~₹3,600 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family & Mangalagiri visit", approxFare: "~₹4,700 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Highway comfort SUV", approxFare: "~₹5,200 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Business & executive travel", approxFare: "~₹5,800 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group family travel", approxFare: "~₹7,400 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "rajahmundry",
    name: "Rajahmundry",
    routeTitle: "Hyderabad to Rajahmundry Cab",
    region: "Andhra Pradesh",
    image: "/images/place-rajahmundry.jpg",
    distance: "~425 km (One Way)",
    travelTime: "7.5 – 8.5 Hours",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹5,400",
    approxRoundTrip: "~₹9,800",
    highlights: ["Godavari Arch Bridge & Pushkar Ghat", "Papikondalu Boating Gateway", "Annavaram & Dwarapudi Add-ons"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Direct Konaseema / highway drop", approxFare: "~₹5,400 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Godavari holiday", approxFare: "~₹6,800 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Smooth long-distance SUV", approxFare: "~₹7,600 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Plush 2–3 day coastal trip", approxFare: "~₹8,400 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group Papikondalu & Annavaram", approxFare: "~₹10,800 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "visakhapatnam",
    name: "Visakhapatnam",
    routeTitle: "Hyderabad to Visakhapatnam Cab",
    region: "Andhra Pradesh",
    image: "/images/place-vizag.jpg",
    distance: "~630 km (One Way)",
    travelTime: "11 – 13 Hours",
    tripModes: "One-Way & Holiday Tours",
    approxOneWay: "~₹7,800",
    approxRoundTrip: "~₹14,000",
    highlights: ["RK Beach & Kailasagiri", "Simhachalam Temple", "Araku Valley Extension"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Coastal drop & tour", approxFare: "~₹7,800 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Vizag + Araku", approxFare: "~₹9,500 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Reliable coastal & ghat SUV", approxFare: "~₹10,800 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Premium highway & Araku SUV", approxFare: "~₹12,000 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group holiday van", approxFare: "~₹15,500 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "tirupati",
    name: "Tirupati",
    routeTitle: "Hyderabad to Tirupati Cab",
    region: "Andhra Pradesh",
    image: "/images/place-tirupati.jpg",
    distance: "~560 km (One Way)",
    travelTime: "9 – 10 Hours",
    tripModes: "One-Way & 2–3 Day Package",
    approxOneWay: "~₹7,000",
    approxRoundTrip: "~₹12,500",
    highlights: ["Tirumala Balaji Temple", "Tiruchanoor Padmavathi Temple", "Srikalahasti"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "2–3 day darshan cab", approxFare: "~₹7,000 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Tirumala trip", approxFare: "~₹8,800 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Comfortable overnight family trip", approxFare: "~₹9,800 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Plush long-distance comfort", approxFare: "~₹11,000 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12–17", note: "Joint-family pilgrimage", approxFare: "~₹14,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "bangalore",
    name: "Bangalore",
    routeTitle: "Hyderabad to Bangalore Cab",
    region: "South & Coast",
    image: "/images/bangalore-garden.jpg",
    distance: "~570 km (One Way)",
    travelTime: "8.5 – 9.5 Hours (NH44)",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹7,200",
    approxRoundTrip: "~₹13,000",
    highlights: ["Smooth 4-Lane NH44 Highway", "Anantapur & Kurnool En Route", "Direct City & Airport Drops"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Point-to-point NH44 drop", approxFare: "~₹7,200 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Relocation & family travel", approxFare: "~₹9,000 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Long-route corporate & family", approxFare: "~₹10,200 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Corporate & executive rides", approxFare: "~₹11,500 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group highway trip", approxFare: "~₹14,500 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "chennai",
    name: "Chennai",
    routeTitle: "Hyderabad to Chennai Cab",
    region: "South & Coast",
    image: "/images/chennai-shore.jpg",
    distance: "~630 km (One Way)",
    travelTime: "10.5 – 12 Hours",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹8,000",
    approxRoundTrip: "~₹14,500",
    highlights: ["Direct Intercity & Medical Trips", "Tirupati / Nellore Stop Option", "Marina & Embassy Drops"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "One-way or 2-day round trip", approxFare: "~₹8,000 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family intercity trip", approxFare: "~₹9,800 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Spacious interstate family cab", approxFare: "~₹11,200 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Long-distance comfort", approxFare: "~₹12,500 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "12-Seater Tempo Traveller", seats: "12", note: "Group trip", approxFare: "~₹16,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    routeTitle: "Hyderabad to Pune Cab",
    region: "West & Central",
    image: "/images/place-pune.jpg",
    distance: "~560 km (One Way)",
    travelTime: "9.5 – 10.5 Hours (NH65)",
    tripModes: "One-Way & Round Trip",
    approxOneWay: "~₹7,000",
    approxRoundTrip: "~₹12,800",
    highlights: ["NH65 Solapur Expressway", "IT Park & Corporate Transfers", "Bhimashankar & Lonavala Add-ons"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Direct intercity transfer", approxFare: "~₹7,000 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family trip", approxFare: "~₹8,800 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Comfortable NH65 family SUV", approxFare: "~₹9,800 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Executive & comfort", approxFare: "~₹11,000 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group trip", approxFare: "~₹14,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "shirdi",
    name: "Shirdi",
    routeTitle: "Hyderabad to Shirdi Cab",
    region: "West & Central",
    image: "/images/place-shirdi.jpg",
    distance: "~600 km (One Way)",
    travelTime: "10.5 – 12 Hours",
    tripModes: "One-Way & 2–3 Day Package",
    approxOneWay: "~₹7,500",
    approxRoundTrip: "~₹13,500",
    highlights: ["Sai Baba Samadhi Mandir", "Shani Shingnapur", "Grishneshwar Jyotirlinga"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Small family yatra", approxFare: "~₹7,500 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Sai darshan", approxFare: "~₹9,200 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Trusted pilgrimage cruiser", approxFare: "~₹10,500 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Overnight highway comfort", approxFare: "~₹11,800 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12–17", note: "Group Sai yatra", approxFare: "~₹15,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "nanded",
    name: "Nanded",
    routeTitle: "Hyderabad to Nanded Cab",
    region: "West & Central",
    image: "/images/place-nanded.jpg",
    distance: "~280 km (One Way)",
    travelTime: "5.5 – 6 Hours",
    tripModes: "One-Way & 1–2 Day Yatra",
    approxOneWay: "~₹3,600",
    approxRoundTrip: "~₹6,500",
    highlights: ["Takht Sachkhand Sri Hazur Sahib", "Godavari Gobind Bagh", "Nanded Fort & Kandhar"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "1-Day or 2-Day Hazur Sahib cab", approxFare: "~₹3,600 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family pilgrimage car", approxFare: "~₹4,700 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Spacious interstate cab", approxFare: "~₹5,300 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Senior-citizen comfort SUV", approxFare: "~₹5,900 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group sangat yatra van", approxFare: "~₹7,600 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "bidar",
    name: "Bidar",
    routeTitle: "Hyderabad to Bidar Cab",
    region: "West & Central",
    image: "/images/place-bidar.jpg",
    distance: "~145 km (One Way)",
    travelTime: "3 – 3.5 Hours (NH65)",
    tripModes: "One-Way & Same-Day Return",
    approxOneWay: "~₹2,200",
    approxRoundTrip: "~₹3,900",
    highlights: ["Guru Nanak Jhira Sahib Gurudwara", "Narasimha Jhira Cave Temple", "Bidar Fort & Bahmani Tombs"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "NH65 same-day return or drop", approxFare: "~₹2,200 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Bidar darshan trip", approxFare: "~₹2,800 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Comfortable day tour SUV", approxFare: "~₹3,200 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Premium family comfort", approxFare: "~₹3,600 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12", note: "Group day pilgrimage", approxFare: "~₹4,800 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  {
    slug: "arunachalam",
    name: "Arunachalam",
    routeTitle: "Hyderabad to Arunachalam Cab",
    region: "South & Coast",
    image: "/images/place-arunachalam.jpg",
    distance: "~735 km (One Way)",
    travelTime: "12 – 13 Hours",
    tripModes: "One-Way & 3–4 Day Girivalam Yatra",
    approxOneWay: "~₹9,200",
    approxRoundTrip: "~₹16,800",
    highlights: ["Arunachaleswarar Agni Lingam Temple", "14 km Sacred Girivalam Path", "Sri Ramana Ashram & Vellore Stop"],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "Direct Tiruvannamalai cab", approxFare: "~₹9,200 one-way", approxRoundTripPerKm: "~₹12 / Km" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Pournami Girivalam yatra", approxFare: "~₹11,400 one-way", approxRoundTripPerKm: "~₹15 / Km" },
      { vehicle: "Toyota Innova", seats: "7", note: "Trusted multi-day Tamil Nadu SUV", approxFare: "~₹12,800 one-way", approxRoundTripPerKm: "~₹17 / Km" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Plush overnight comfort for elders", approxFare: "~₹14,200 one-way", approxRoundTripPerKm: "~₹19 / Km" },
      { vehicle: "Tempo Traveller", seats: "12–17", note: "Joint-family Arunachalam yatra", approxFare: "~₹18,000 one-way", approxRoundTripPerKm: "~₹24 / Km" },
    ],
  },
  buildYatraDestinationRoute("swarnagiri", {
    routeTitle: "Hyderabad to Swarnagiri Golden Temple Cab",
    region: "Telangana",
    tripModes: "Half-Day & Yadadri Combo",
    startingPriceLabel: "Approx Day Package (Sedan)",
    highlights: [
      "Swarnagiri Venkateswara Temple",
      "Yadagirigutta Temple (25 min combo)",
      "Bhongir Fort Viewpoint",
    ],
  }),
  buildYatraDestinationRoute("surendrapuri", {
    routeTitle: "Hyderabad to Surendrapuri Temple Museum Cab",
    region: "Telangana",
    tripModes: "Full-Day & Family Devotional Combo",
    startingPriceLabel: "Approx Day Package (Sedan)",
    highlights: [
      "Kundasatya Kaladhamam Museum",
      "Panchamukha Hanuman Shrine",
      "Yadagirigutta Hill Temple (2 km)",
    ],
  }),
  buildYatraDestinationRoute("sabarimala", {
    routeTitle: "Sabarimala Ayyappa Group Yatra Cab (Pampa / Nilakkal)",
    region: "South & Coast",
    tripModes: "5–7 Day Group & Interstate Yatra",
    startingPriceLabel: "Approx Yatra Package (Crysta)",
    highlights: [
      "Pampa Base Camp & Nilakkal",
      "Erumeli Sri Dharma Sastha",
      "Guruvayur / Madurai / Kanyakumari",
    ],
  }),
  {
    slug: "rameswaram-madurai",
    name: "Madurai & Rameswaram",
    routeTitle: "Rameswaram & Madurai Char Dham Yatra Cab",
    region: "South & Coast",
    image: "/images/place-rameswaram.jpg",
    distance: "~1,150 km (From Hyd) / Local TN Pickup",
    travelTime: "5–7 Days (Hyd) or 3–4 Days (TN)",
    tripModes: "Char Dham • Jyotirlinga • Kanyakumari",
    startingPriceLabel: "Approx Yatra Package (Sedan)",
    primaryPriceHeading: "Package / Drop (Approx)",
    secondaryColHeading: "Trip Scope",
    approxRoundTrip: "~₹18,500",
    highlights: [
      "Ramanathaswamy Jyotirlinga & 22 Wells",
      "Madurai Meenakshi Amman Temple",
      "Kanyakumari Vivekananda Rock & Dhanushkodi",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "3–4 Day Madurai–Rameswaram TN pickup", approxFare: "~₹18,500" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "5–7 Day Hyd–Madurai–Rameswaram–Kanyakumari", approxFare: "~₹34,000" },
      { vehicle: "Toyota Innova", seats: "7", note: "Trusted Tamil Nadu temple circuit SUV", approxFare: "~₹38,500" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Captain seats for elder pilgrims", approxFare: "~₹43,000" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "Joint-family South India yatra", approxFare: "~₹54,000" },
    ],
  },
  {
    slug: "kerala-goa",
    name: "Kerala, Munnar & Goa",
    routeTitle: "Kerala Hills, Backwaters & Goa Coastal Cab Tours",
    region: "South & Coast",
    image: "/images/hills-coastal.jpg",
    distance: "~660 km (Goa) / ~1,100 km (Kochi)",
    travelTime: "4–7 Days Custom Holiday",
    tripModes: "Coastal Holidays • Hills • Honeymoon",
    startingPriceLabel: "Approx Tour Package (Sedan)",
    primaryPriceHeading: "Holiday Package (Approx)",
    secondaryColHeading: "Trip Scope",
    approxRoundTrip: "~₹22,000",
    highlights: [
      "Goa Beaches, Fort Aguada & Dudhsagar",
      "Munnar Tea Gardens & Alleppey Backwaters",
      "Guruvayur, Kochi & Gokarna Stops",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "4-Day Hyderabad–Goa or Kochi–Munnar", approxFare: "~₹22,000" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "Family Goa or Munnar hill escape", approxFare: "~₹29,500" },
      { vehicle: "Toyota Innova", seats: "7", note: "Western Ghats & coastal highway SUV", approxFare: "~₹34,000" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Luxury ghat & resort holiday cab", approxFare: "~₹38,500" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "Group coastal & hills tour van", approxFare: "~₹48,000" },
    ],
  },
  {
    slug: "ujjain-omkareshwar",
    name: "Ujjain & Omkareshwar",
    routeTitle: "Ujjain Mahakaleshwar & Omkareshwar Jyotirlinga Cab",
    region: "West & Central",
    image: "/images/temple-circuit.jpg",
    distance: "~860 km (From Hyd) / Indore Base",
    travelTime: "4–6 Days (Hyd) or 2–3 Days (Indore)",
    tripModes: "Twin Jyotirlinga • Bhasma Aarti",
    startingPriceLabel: "Approx Yatra Package (Base/Hyd)",
    primaryPriceHeading: "Yatra Fare (Approx)",
    secondaryColHeading: "Trip Scope",
    approxRoundTrip: "~₹14,500",
    highlights: [
      "Mahakaleshwar Jyotirlinga & Mahakal Lok",
      "Omkareshwar & Mamleshwar Narmada Ghat",
      "Indore Rajwada & Kal Bhairav Temple",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Dzire / Etios)", seats: "Up to 4", note: "2–3 Day Indore–Ujjain–Omkareshwar cab", approxFare: "~₹14,500" },
      { vehicle: "Ertiga MUV", seats: "6–7", note: "5-Day Hyderabad–Ujjain–Omkareshwar", approxFare: "~₹29,000" },
      { vehicle: "Toyota Innova", seats: "7", note: "Direct Central India family SUV", approxFare: "~₹33,500" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Bhasma Aarti VIP dawn transfers", approxFare: "~₹37,500" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "Group Madhya Pradesh yatra", approxFare: "~₹47,000" },
    ],
  },
  {
    slug: "varanasi-ayodhya",
    name: "Varanasi & Ayodhya",
    routeTitle: "Varanasi, Ayodhya Ram Mandir & Prayagraj Yatra Cab",
    region: "North, East & Himalayas",
    image: "/images/place-varanasi-ayodhya.jpg",
    distance: "~1,250 km (Hyd) / Local UP Circuit",
    travelTime: "4–6 Days (Base) / 8–10 Days (Hyd)",
    tripModes: "Kashi Vishwanath • Ram Mandir • Sangam",
    startingPriceLabel: "Approx Yatra Package (UP Base)",
    primaryPriceHeading: "Yatra Fare (Approx)",
    secondaryColHeading: "Trip Scope",
    approxRoundTrip: "~₹22,000",
    highlights: [
      "Sri Kashi Vishwanath Corridor & Ganga Aarti",
      "Sri Ram Janmabhoomi Mandir, Ayodhya",
      "Prayagraj Triveni Sangam & Gaya Add-on",
    ],
    vehicleOptions: [
      { vehicle: "Sedan / Etios (Varanasi / Ayodhya Base)", seats: "Up to 4", note: "4-Day Varanasi–Prayagraj–Ayodhya loop", approxFare: "~₹22,000" },
      { vehicle: "Toyota Innova Crysta (UP Base)", seats: "6–7", note: "5-Day Varanasi–Ayodhya–Naimisharanya SUV", approxFare: "~₹32,000" },
      { vehicle: "Innova Crysta (From Hyderabad)", seats: "6–7", note: "8–10 Day full road yatra via Nagpur", approxFare: "~₹62,000" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "9–10 Day family/group Kashi–Ayodhya yatra", approxFare: "~₹84,000" },
      { vehicle: "27-Seater AC Mini Bus (From Hyderabad)", seats: "27", note: "Large group Kashi + Gaya coach", approxFare: "~₹1,25,000" },
    ],
  },
  {
    slug: "puri-konark",
    name: "Jagannath Puri",
    routeTitle: "Jagannath Puri Dham, Konark & Bhubaneswar Cab",
    region: "North, East & Himalayas",
    image: "/images/place-puri.jpg",
    distance: "~1,040 km (From Hyd) / Bhubaneswar Base",
    travelTime: "3–4 Days (Base) / 6–7 Days (Hyd)",
    tripModes: "Char Dham • Sun Temple • Chilika Lake",
    startingPriceLabel: "Approx Yatra Package (Base)",
    primaryPriceHeading: "Yatra Fare (Approx)",
    secondaryColHeading: "Trip Scope",
    approxRoundTrip: "~₹16,500",
    highlights: [
      "Sri Jagannath Temple Char Dham, Puri",
      "Konark Sun Temple & Chandrabhaga Beach",
      "Lingaraj Bhubaneswar & Chilika Lake",
    ],
    vehicleOptions: [
      { vehicle: "Sedan (Bhubaneswar / Puri Base)", seats: "Up to 4", note: "3–4 Day Puri–Konark–Chilika loop", approxFare: "~₹16,500" },
      { vehicle: "Ertiga MUV (From Hyderabad)", seats: "6–7", note: "6-Day Hyd–Vizag–Puri coastal highway yatra", approxFare: "~₹34,000" },
      { vehicle: "Toyota Innova (From Hyderabad)", seats: "7", note: "6–7 Day family Puri Char Dham SUV", approxFare: "~₹39,000" },
      { vehicle: "Toyota Innova Crysta", seats: "7", note: "Plush Odisha + Simhachalam tour", approxFare: "~₹44,000" },
      { vehicle: "12–17 Seater Tempo Traveller", seats: "12–17", note: "Group Jagannath Dham yatra", approxFare: "~₹56,000" },
    ],
  },
  buildYatraDestinationRoute("badrinath", {
    routeTitle: "Badrinath Dham Yatra Cab (Hyderabad / Haridwar)",
    region: "North, East & Himalayas",
    tripModes: "6–8 Day Base & 14 Day Group Yatra",
    highlights: [
      "Sri Badrinath Temple & Tapt Kund",
      "Mana Village & Joshimath",
      "Devprayag & Rudraprayag",
    ],
  }),
  buildYatraDestinationRoute("kedarnath", {
    routeTitle: "Kedarnath Yatra Cab (Hyderabad / Haridwar)",
    region: "North, East & Himalayas",
    tripModes: "5–7 Day Base & Helipad Drop Yatra",
    highlights: [
      "Kedarnath Jyotirlinga (Sonprayag)",
      "Phata / Sersi / Guptkashi Helipads",
      "Triyuginarayan & Rishikesh",
    ],
  }),
  buildYatraDestinationRoute("amarnath", {
    routeTitle: "Amarnath Yatra Cab (Hyderabad / Srinagar)",
    region: "North, East & Himalayas",
    tripModes: "Baltal / Pahalgam Base & Vaishno Devi",
    highlights: [
      "Baltal & Pahalgam Base Camps",
      "Neelgrath Helipad & Sonmarg",
      "Srinagar & Katra Vaishno Devi",
    ],
  }),
];

export const panIndiaExtraHubs: Array<{
  title: string;
  region: string;
  stops: string;
}> = [
  {
    title: "Dwarka & Somnath",
    region: "Gujarat (West Char Dham)",
    stops: "Dwarkadhish Char Dham, Somnath Jyotirlinga, Nageshwar & Gir",
  },
  {
    title: "Delhi, Agra & Jaipur",
    region: "Golden Triangle (North India)",
    stops: "Taj Mahal, Fatehpur Sikri, Amber Fort, India Gate & Mathura",
  },
  {
    title: "Haridwar, Rishikesh & Mathura",
    region: "Uttarakhand & Braj",
    stops: "Har Ki Pauri Ganga Aarti, Laxman Jhula, Vrindavan & Barsana",
  },
  {
    title: "Vaishno Devi & Amritsar",
    region: "Jammu & Punjab",
    stops: "Katra Mata Vaishno Devi Bhawan, Golden Temple & Wagah Border",
  },
  {
    title: "Kolkata, Gangasagar & Darjeeling",
    region: "East & North-East India",
    stops: "Dakshineswar Kali, Kalighat, Kapil Muni Ashram & Himalayan foothills",
  },
  {
    title: "Mysuru, Coorg & Ooty",
    region: "Karnataka & Nilgiris",
    stops: "Mysore Palace, Chamundi Hills, Abbey Falls & Ooty Botanical Gardens",
  },
  {
    title: "Mumbai, Lonavala & Trimbakeshwar",
    region: "Konkan & Sahyadri",
    stops: "Siddhivinayak, Trimbakeshwar Jyotirlinga, Bhimashankar & Mahabaleshwar",
  },
  {
    title: "Gaya, Bodh Gaya & Kamakhya",
    region: "Bihar & Assam",
    stops: "Vishnupad Gaya Shraddha rituals, Mahabodhi Temple & Kamakhya Shaktipeeth",
  },
];

export const defaultTripExclusions: string[] = [
  "Temple entry fees & special darshan tickets",
  "Customer hotel accommodation & lodging",
  "Personal meals (Breakfast / Lunch / Dinner)",
  "Sightseeing guide charges (if required)",
  "Extra kilometer charges beyond agreed limit",
  "Driver food / night halt if outside package quote",
  "Multiple off-route pickups or unscheduled drops",
];

export const tripImportantTerms: string[] = [
  "One calendar day counts from 12:00 AM to 11:59 PM for multi-day outstation bookings.",
  "Extra kilometers or hours beyond your agreed itinerary are billed transparently per tier.",
  "Single pickup and single drop standard; multi-stop pickups arranged on advance request.",
  "Night halt / driver batta terms for round trips are clarified upfront before dispatch.",
];

export const whyChooseRouteHighlights: string[] = [
  "Experienced long-distance & ghat-certified chauffeurs",
  "Clean, sanitized AC cabs serviced before every outstation run",
  "Transparent approximate fares shown upfront with honest direct quotes",
  "24/7 customer support on Call (+91 63013 48083) & WhatsApp",
  "Safe, senior-citizen friendly and punctual pickup across Hyderabad & Yadadri",
];

export function getRouteInclusions(routeTitle: string): string[] {
  return [
    `Private AC cab for ${routeTitle} (One-Way or Round-Trip as booked)`,
    "Doorstep pickup & drop from home, hotel, railway station, or RGIA Airport",
    "Verified highway chauffeur with driver allowance terms confirmed upfront",
    "Toll gate charges (included in package quotes or billed cleanly at actuals)",
    "Parking & state border permit guidance handled before departure",
    "24/7 trip coordinator assistance throughout your journey",
  ];
}

export function getExploringFaqs(
  subject: string,
  kind: "route" | "package" = "route"
): Array<{ question: string; answer: string }> {
  const isRoute = kind === "route";
  return [
    {
      question: isRoute
        ? `Do you provide both one-way and round-trip cabs for ${subject}?`
        : `What cab options are available for ${subject}?`,
      answer: isRoute
        ? `Yes. ${siteInfo.fullBrand} offers both single-side one-way drops and dedicated round-trip packages for ${subject} across Sedans, Ertiga, Innova, Innova Crysta, and Tempo Travellers.`
        : `You can book Sedans, Ertiga MUVs, Innova Crystas, or 12–17 seater Tempo Travellers for ${subject} depending on passenger count and luggage.`,
    },
    {
      question: "Are toll gates, parking, and state permits included?",
      answer:
        "All toll charges, temple/city parking fees, and inter-state permits are either bundled into our all-inclusive quote or itemized transparently upfront before your cab is confirmed — never hidden later.",
    },
    {
      question: "Can we stop for sightseeing or temple darshan on the way?",
      answer:
        "Yes! En-route sightseeing, meals, and temple darshan halts are welcome. Simply let our booking desk know so any extra waiting or kilometer allowance is kept completely clear.",
    },
    {
      question: "Is night or early-morning pickup allowed?",
      answer:
        "Yes. We dispatch 24/7, including 4:00 AM dawn temple departures and late-night airport or outstation drives with experienced highway drivers.",
    },
    {
      question: `How do I confirm my ${subject} booking?`,
      answer: `Tap Confirm Quote on WhatsApp or call us directly at ${siteInfo.phoneDisplay} with your pickup zone, travel date, and preferred vehicle to lock in your cab immediately.`,
    },
  ];
}

export const whyChooseUsItems = [
  {
    title: "Upfront Approx Fares",
    description:
      "Check clear approximate starting tariffs online, then confirm your final custom quote directly with our desk.",
  },
  {
    title: "8 Sanitized Vehicles",
    description:
      "From Vitara Brezza, Swift, Dzire, and Ertiga to Innova Crysta, Toyota Camry, Force Urbania, and Force Tempo Travellers.",
  },
  {
    title: "Experienced Route Chauffeurs",
    description:
      "Verified, polite drivers who know temple timings, ghat roads, and shortcut corridors across Telangana & AP.",
  },
  {
    title: "1-Minute Instant Booking",
    description:
      "Explore cabs, packages, and routes online, then confirm immediately via WhatsApp or a direct call.",
  },
  {
    title: "24/7 RGIA & City Dispatch",
    description:
      "Flight-tracked airport pickups and citywide coverage across Yadagirigutta, Uppal, Secunderabad & Hitech City.",
  },
  {
    title: "Customized Temple & Group Plans",
    description:
      "Flexible darshan halts, multi-stop itineraries, and comfortable senior-citizen drop-offs tailored to your pace.",
  },
] as const;

export const howItWorksSteps = [
  { step: "STEP 1", title: "Explore Cabs, Approx Fares & Routes" },
  { step: "STEP 2", title: "Pick Your Preferred Vehicle & Timing" },
  { step: "STEP 3", title: "Confirm Exact Quote on Call / WhatsApp" },
  { step: "STEP 4", title: "Receive Chauffeur & Cab Confirmation" },
] as const;

export const aboutPillars = [
  {
    label: "Our mission:",
    text: "To make every journey comfortable, personal, and effortless to book.",
  },
  {
    label: "Our service philosophy:",
    text: "Listen first, recommend the right vehicle honestly, and stay reachable 24/7 throughout your trip.",
  },
  {
    label: "Hubs & coverage:",
    text: "Active dispatch across Yadagirigutta, Hyderabad GHMC neighborhoods, RGIA Airport, South India, and Pan-India pilgrimage & holiday corridors.",
  },
] as const;

export interface MockReview {
  id: string;
  name: string;
  city: string;
  trip: string;
  vehicle: string;
  rating: number;
  dateLabel: string;
  quote: string;
}

export const mockReviews: MockReview[] = [
  {
    id: "rev-1",
    name: "Srinivas Rao K.",
    city: "Jubilee Hills, Hyderabad",
    trip: "Yadagirigutta & Swarnagiri Darshan",
    vehicle: "SUV (Innova)",
    rating: 5,
    dateLabel: "Nov 2026",
    quote:
      "Booked a family SUV for my parents' early-morning Yadadri darshan. The driver reached 15 minutes early, knew the exact Swarnagiri route, and waited patiently near the hilltop shuttle.",
  },
  {
    id: "rev-2",
    name: "Ananya & Karthik Reddy",
    city: "Bengaluru / RGIA Airport",
    trip: "Airport Transfer to Yadagirigutta",
    vehicle: "AC Sedan",
    rating: 5,
    dateLabel: "Nov 2026",
    quote:
      "Smooth pickup right outside RGIA Arrivals at 5:45 AM. Clean car, courteous chauffeur, and transparent round-trip timing so we caught our evening return flight comfortably.",
  },
  {
    id: "rev-3",
    name: "Venkateshwarlu G.",
    city: "Kukatpally, Hyderabad",
    trip: "Srisailam 2-Day Family Yatra",
    vehicle: "Tempo Traveller",
    rating: 5,
    dateLabel: "Oct 2026",
    quote:
      "Twelve family members traveled together through the Nallamala ghats. Pushback seats, strong AC, and calm driving made the two-day pilgrimage effortless for our elders.",
  },
  {
    id: "rev-4",
    name: "Padmavathi & Family",
    city: "Secunderabad",
    trip: "Tirupati & Tirumala Package",
    vehicle: "Family MUV",
    rating: 5,
    dateLabel: "Oct 2026",
    quote:
      "Enquired on WhatsApp and got clear options within 10 minutes. Everything from pickup to temple stops was handled smoothly with zero hidden last-minute surprises.",
  },
  {
    id: "rev-5",
    name: "Raghavendra Sharma",
    city: "Uppal, Hyderabad",
    trip: "Surendrapuri & Yadadri Day Tour",
    vehicle: "Premium Car",
    rating: 5,
    dateLabel: "Sep 2026",
    quote:
      "Spotless executive sedan for our guests visiting from Pune. Having one dedicated vehicle and driver for both Yadadri temple and Surendrapuri made the day relaxed.",
  },
  {
    id: "rev-6",
    name: "Maheshwar Naidu",
    city: "LB Nagar, Hyderabad",
    trip: "Wedding Guest Shuttles",
    vehicle: "Mini Bus",
    rating: 5,
    dateLabel: "Sep 2026",
    quote:
      "Coordinated a 27-seater mini bus for relatives traveling between Hyderabad and Yadagirigutta. Punctual pickups, neat interiors, and helpful dispatch team on call throughout.",
  },
];

export const galleryFilters = [
  "All",
  "Our Vehicles",
  "Temple Tours",
  "Family Travel",
  "Road Trips",
  "Holiday Destinations",
  "Group Tours",
  "Travel Experiences",
] as const;

export type GalleryCategory = (typeof galleryFilters)[number];

export interface GalleryAlbumPhoto {
  image: string;
  caption: string;
  label: string;
}

export interface GalleryTileItem {
  id: string;
  title?: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  caption: string;
  album?: GalleryAlbumPhoto[];
}

export const galleryTiles: GalleryTileItem[] = [
  {
    id: "album-innova-crysta",
    title: "Toyota Innova Crysta",
    category: "Our Vehicles",
    image: "/images/fleet-crysta-front.jpg",
    caption: "Toyota Innova Crysta — 6-photo exterior & interior album",
    album: [
      {
        image: "/images/fleet-crysta-front.jpg",
        label: "Front View",
        caption: "Toyota Innova Crysta — silver exterior front stance",
      },
      {
        image: "/images/fleet-crysta-temple.jpg",
        label: "Temple Arrival",
        caption: "Toyota Innova Crysta — ready with puja garland at temple mandapam",
      },
      {
        image: "/images/fleet-crysta-cabin.jpg",
        label: "Passenger Cabin",
        caption: "Toyota Innova Crysta — black leatherette 3-row seating & roof AC vents",
      },
      {
        image: "/images/fleet-crysta-dashboard.jpg",
        label: "Dashboard",
        caption: "Toyota Innova Crysta — clean driver cockpit, AC controls & leather wheel",
      },
      {
        image: "/images/fleet-crysta-sunset.jpg",
        label: "Golden Hour",
        caption: "Toyota Innova Crysta — silver MPV at golden sunset on highway duty",
      },
      {
        image: "/images/fleet-crysta-rear.jpg",
        label: "Rear Quarter",
        caption: "Toyota Innova Crysta — rear profile with Crysta badging & alloy wheels",
      },
    ],
  },
  {
    id: "album-urbania",
    title: "Force Motors Urbania",
    category: "Our Vehicles",
    image: "/images/fleet-urbania-front.jpg",
    caption: "Force Motors Urbania — 5-photo exterior & cabin album",
    album: [
      {
        image: "/images/fleet-urbania-front.jpg",
        label: "Front Exterior",
        caption: "Force Motors Urbania — metallic grey flagship luxury van (front view)",
      },
      {
        image: "/images/fleet-urbania-rear.jpg",
        label: "Side & Rear",
        caption: "Force Motors Urbania — Yadadri Tours & Travels exterior & side profile",
      },
      {
        image: "/images/fleet-urbania-entry.jpg",
        label: "Entry Step",
        caption: "Force Motors Urbania — wide sliding door with retractable footboard step",
      },
      {
        image: "/images/fleet-urbania-interior-front.jpg",
        label: "Full Cabin",
        caption: "Force Motors Urbania — spacious cabin, overhead racks, curtains & roof AC",
      },
      {
        image: "/images/fleet-urbania-interior-seats.jpg",
        label: "Plush Seats",
        caption: "Force Motors Urbania — quilted reclining seats for group comfort",
      },
    ],
  },
  {
    id: "album-vitara-brezza",
    title: "Maruti Suzuki Vitara Brezza",
    category: "Our Vehicles",
    image: "/images/fleet-brezza-front.jpg",
    caption: "Maruti Suzuki Vitara Brezza — 5-photo exterior & cabin album",
    album: [
      {
        image: "/images/fleet-brezza-front.jpg",
        label: "Front View",
        caption: "Maruti Suzuki Vitara Brezza — front grille & projector headlamps",
      },
      {
        image: "/images/fleet-brezza-threequarter.jpg",
        label: "3/4 View",
        caption: "Maruti Suzuki Vitara Brezza — clean pearl white exterior 3/4 view",
      },
      {
        image: "/images/fleet-brezza-side.jpg",
        label: "Side Profile",
        caption: "Maruti Suzuki Vitara Brezza — full side profile with dual-tone alloy wheels",
      },
      {
        image: "/images/fleet-brezza-rear.jpg",
        label: "Rear View",
        caption: "Maruti Suzuki Vitara Brezza — rear tailgate & bumper styling",
      },
      {
        image: "/images/fleet-brezza-interior.jpg",
        label: "Cockpit & Seats",
        caption: "Maruti Suzuki Vitara Brezza — black quilted leatherette seats & steering cockpit",
      },
    ],
  },
  {
    id: "g6",
    title: "12-Seater Tempo Traveller",
    category: "Group Tours",
    image: "/images/fleet-tempo-12seater.jpg",
    caption: "12-Seater AC Tempo Traveller for group yatras and outstation tours",
  },
  {
    id: "g2",
    category: "Temple Tours",
    image: "/images/place-yadadri.jpg",
    caption: "Sri Lakshmi Narasimha Swamy Temple at Yadagirigutta",
  },
  {
    id: "g3",
    category: "Family Travel",
    image: "/images/family-roadtrip.jpg",
    caption: "Multi-generational family road trips across scenic Deccan hills",
  },
  {
    id: "g4",
    category: "Road Trips",
    image: "/images/hills-coastal.jpg",
    caption: "Winding misty ghats and scenic highway drives",
  },
  {
    id: "g5",
    category: "Holiday Destinations",
    image: "/images/place-vizag.jpg",
    caption: "Kailasagiri, Rushikonda & South Indian holiday getaways",
  },
  {
    id: "g7",
    category: "Travel Experiences",
    image: "/images/place-hyderabad.jpg",
    caption: "Hyderabad Charminar sightseeing and heritage city tours",
  },
  {
    id: "g8",
    category: "Temple Tours",
    image: "/images/tirupati-temple.jpg",
    caption: "Sacred pilgrimage circuits to Tirumala, Srisailam & Shirdi",
  },
  {
    id: "g9",
    category: "Travel Experiences",
    image: "/images/place-warangal.jpg",
    caption: "Thousand Pillar Temple, Ramappa & Warangal weekend heritage tours",
  },
  {
    id: "g10",
    category: "Temple Tours",
    image: "/images/place-badrinath.jpg",
    caption: "Badrinath Dham & Alaknanda Garhwal Himalayan Yatra groups",
  },
  {
    id: "g11",
    category: "Temple Tours",
    image: "/images/place-kedarnath.jpg",
    caption: "Kedarnath Jyotirlinga peak vistas via Haridwar & Sonprayag",
  },
  {
    id: "g12",
    category: "Holiday Destinations",
    image: "/images/place-amarnath.jpg",
    caption: "Amarnath Kashmir valley base camps & Vaishno Devi group charters",
  },
];

export const faqQuestions: Array<{ question: string; answer: string }> = [
  {
    question: "How does online cab booking work for 24-hour doorstep taxi service in Hyderabad?",
    answer:
      "You can book a taxi in Hyderabad online in seconds via WhatsApp or Call (+91 63013 48083). Our 24-hour dispatch confirms your pickup time, private AC vehicle, driver details, and transparent approximate fare with doorstep pickup anywhere in Hyderabad and nearby towns.",
  },
  {
    question: "What local taxi packages & private car rentals with driver do you offer in Hyderabad?",
    answer:
      "We offer affordable 4 Hrs / 40 Km, 8 Hrs / 80 Km, and 12 Hrs / 120 Km local taxi services, Hyderabad sightseeing taxis, and private car rentals with driver across Hatchbacks, Sedans, Ertiga family cabs, Innova Crystas, luxury cars, and Tempo Travellers.",
  },
  {
    question: "Do you provide one-way, round-trip & long-distance outstation cabs from Hyderabad?",
    answer:
      "Yes! We provide affordable one-way outstation taxis, round-trip family cabs, intercity taxi services, and multi-day outstation car rentals with driver from Hyderabad across Telangana, Andhra Pradesh, Karnataka, Maharashtra, and all over India.",
  },
  {
    question: "Do you offer 24/7 RGIA Shamshabad airport pickups & drops?",
    answer:
      "Yes. Our Airport Express Desk tracks your flight arrival for punctual 24/7 pickups from RGIA Arrivals straight to Yadagirigutta, Hyderabad city hotels, Secunderabad, or outstation destinations.",
  },
  {
    question: "Which Telangana temple tour packages and outstation routes from Hyderabad are popular?",
    answer:
      "Our top bookings include Hyderabad to Yadagirigutta cabs, Hyderabad to Srisailam taxis & 2-day packages, Hyderabad to Tirupati cabs, Hyderabad to Vijayawada & Warangal cabs, Hyderabad to Basara Saraswati & Ramappa Temple cabs, and custom Telangana temple tour packages.",
  },
  {
    question: "How accurate are the cab fares shown and can I customize my trip?",
    answer:
      "Every fare shown (~₹) is a transparent starting estimate so you can plan upfront. Final exact pricing—accounting for pickup zone, tolls, parking, and state permits—is confirmed on Call or WhatsApp before your cab departs.",
  },
];

export interface LocationRecommendation {
  value: string;
  label: string;
  sublabel?: string;
  category: string;
  meta?: string;
  tripModeHint?: "One Way" | "Round Trip" | "Multi-Day Trip";
}

export const pickupLocationRecommendations: LocationRecommendation[] = [
  {
    value: "RGIA Airport (Shamshabad) — Arrivals",
    label: "RGIA Airport (Shamshabad)",
    sublabel: "24/7 Flight-tracked arrivals & departures",
    category: "Airports & Transit Hubs",
  },
  {
    value: "Secunderabad Railway Station",
    label: "Secunderabad Railway Station",
    sublabel: "Platform 1 / Bhoiguda Gate pickup",
    category: "Airports & Transit Hubs",
  },
  {
    value: "Kacheguda Railway Station",
    label: "Kacheguda Railway Station",
    sublabel: "Main Entrance pickup zone",
    category: "Airports & Transit Hubs",
  },
  {
    value: "Hyderabad Deccan (Nampally) Railway Station",
    label: "Nampally Railway Station",
    sublabel: "Hyderabad Deccan main gate",
    category: "Airports & Transit Hubs",
  },
  {
    value: "MGBS Bus Station (Imlibun)",
    label: "MGBS Bus Station (Imlibun)",
    sublabel: "Mahatma Gandhi Bus Stand",
    category: "Airports & Transit Hubs",
  },
  {
    value: "JBS Bus Station (Parade Ground)",
    label: "JBS Bus Station (Secunderabad)",
    sublabel: "Jubilee Bus Station hub",
    category: "Airports & Transit Hubs",
  },
  ...hyderabadPickupAreas
    .filter((area) => area !== "RGIA Airport (Shamshabad)")
    .map((area) => ({
      value:
        area === "Yadagirigutta"
          ? "Yadagirigutta, Telangana"
          : `${area}, Hyderabad`,
      label: area,
      sublabel:
        area === "Yadagirigutta"
          ? "Temple Hill Main Approach"
          : "15–30 min doorstep pickup",
      category: "Hyderabad & Yadadri Pickup Zones",
    })),
  {
    value: "Kondapur, Hyderabad",
    label: "Kondapur",
    sublabel: "15–30 min doorstep pickup",
    category: "Hyderabad & Yadadri Pickup Zones",
  },
  {
    value: "Begumpet, Hyderabad",
    label: "Begumpet",
    sublabel: "15–30 min doorstep pickup",
    category: "Hyderabad & Yadadri Pickup Zones",
  },
  {
    value: "Financial District, Gachibowli",
    label: "Financial District",
    sublabel: "IT & corporate pickup zone",
    category: "Hyderabad & Yadadri Pickup Zones",
  },
];

export const localDropRecommendations: LocationRecommendation[] = [
  {
    value: "RGIA Airport (Shamshabad)",
    label: "RGIA Airport (Shamshabad)",
    sublabel: "Departures / Terminal drop",
    category: "Airports & Stations",
  },
  {
    value: "Secunderabad Railway Station",
    label: "Secunderabad Railway Station",
    sublabel: "Station drop-off",
    category: "Airports & Stations",
  },
  {
    value: "Kacheguda Railway Station",
    label: "Kacheguda Railway Station",
    sublabel: "Station drop-off",
    category: "Airports & Stations",
  },
  {
    value: "Hitech City / Cyber Towers, Hyderabad",
    label: "Hitech City / Cyber Towers",
    sublabel: "IT corridor & Mindspace",
    category: "IT Hubs & City Zones",
  },
  {
    value: "Gachibowli / Financial District, Hyderabad",
    label: "Gachibowli / Financial District",
    sublabel: "Corporate campuses & ISB",
    category: "IT Hubs & City Zones",
  },
  {
    value: "Banjara Hills / Jubilee Hills, Hyderabad",
    label: "Banjara Hills & Jubilee Hills",
    sublabel: "Hotels, dining & hospitals",
    category: "IT Hubs & City Zones",
  },
  {
    value: "Charminar & Laad Bazaar, Hyderabad",
    label: "Charminar & Old City",
    sublabel: "Heritage & market district",
    category: "Landmarks & Malls",
  },
  {
    value: "Golconda Fort, Hyderabad",
    label: "Golconda Fort",
    sublabel: "Historic monument",
    category: "Landmarks & Malls",
  },
  {
    value: "Ramoji Film City, Hyderabad",
    label: "Ramoji Film City",
    sublabel: "NH65 Studio Complex",
    category: "Landmarks & Malls",
  },
  {
    value: "Yadagirigutta Temple, Telangana",
    label: "Yadagirigutta Temple",
    sublabel: "Hilltop Sri Lakshmi Narasimha Swamy",
    category: "Landmarks & Malls",
  },
  {
    value: "Birla Mandir & Tank Bund, Hyderabad",
    label: "Birla Mandir & Tank Bund",
    sublabel: "Hussain Sagar lakefront",
    category: "Landmarks & Malls",
  },
  {
    value: "AIG Hospitals, Gachibowli",
    label: "AIG Hospitals, Gachibowli",
    sublabel: "Medical & hospital drop",
    category: "Hospitals & Shopping",
  },
  {
    value: "Apollo Hospital, Jubilee Hills",
    label: "Apollo Hospital, Jubilee Hills",
    sublabel: "Medical & hospital drop",
    category: "Hospitals & Shopping",
  },
  {
    value: "Sarath City Capital Mall, Kondapur",
    label: "Sarath City Capital Mall",
    sublabel: "Kondapur shopping & dining",
    category: "Hospitals & Shopping",
  },
  {
    value: "Inorbit Mall, Madhapur",
    label: "Inorbit Mall, Madhapur",
    sublabel: "Cyberabad shopping hub",
    category: "Hospitals & Shopping",
  },
];

export const airportLocationRecommendations: LocationRecommendation[] = [
  {
    value: "RGIA Airport (Shamshabad) — Domestic Departures",
    label: "RGIA — Domestic Departures",
    sublabel: "Shamshabad Terminal Drop",
    category: "RGIA Airport Zones",
  },
  {
    value: "RGIA Airport (Shamshabad) — International Departures",
    label: "RGIA — International Departures",
    sublabel: "Shamshabad Terminal Drop",
    category: "RGIA Airport Zones",
  },
  {
    value: "RGIA Airport (Shamshabad) — Domestic Arrivals",
    label: "RGIA — Domestic Arrivals",
    sublabel: "Flight-tracked Meet & Greet",
    category: "RGIA Airport Zones",
  },
  {
    value: "RGIA Airport (Shamshabad) — International Arrivals",
    label: "RGIA — International Arrivals",
    sublabel: "Flight-tracked Meet & Greet",
    category: "RGIA Airport Zones",
  },
  {
    value: "RGIA Aero Plaza / Novotel Shamshabad",
    label: "RGIA Aero Plaza / Novotel",
    sublabel: "Airport hotel & business zone",
    category: "RGIA Airport Zones",
  },
  ...hyderabadPickupAreas
    .filter((area) => area !== "RGIA Airport (Shamshabad)")
    .map((area) => ({
      value:
        area === "Yadagirigutta"
          ? "Yadagirigutta, Telangana"
          : `${area}, Hyderabad`,
      label: area,
      sublabel: "Direct express highway transfer",
      category: "City & Yadadri Destinations",
    })),
];

export const hourlyZoneRecommendations: LocationRecommendation[] = [
  {
    value: "City Sightseeing Loop (Charminar, Golconda, Birla Mandir)",
    label: "Hyderabad City Sightseeing Loop",
    sublabel: "Charminar • Golconda Fort • Birla Mandir",
    category: "Popular Hourly Plans",
  },
  {
    value: "IT Corridor & Business Meetings (Hitech City, Gachibowli)",
    label: "IT Corridor & Business Meetings",
    sublabel: "Hitech City • Gachibowli • Financial District",
    category: "Popular Hourly Plans",
  },
  {
    value: "Shopping & Family Errands (Banjara Hills, Jubilee Hills)",
    label: "Shopping & Family Errands",
    sublabel: "Banjara Hills • Jubilee Hills • Panjagutta",
    category: "Popular Hourly Plans",
  },
  {
    value: "Yadagirigutta & Swarnagiri Half-Day Temple Loop",
    label: "Yadagirigutta + Swarnagiri Loop",
    sublabel: "8–12 Hr temple visit plan",
    category: "Popular Hourly Plans",
  },
  {
    value: "Secunderabad, Uppal & LB Nagar Multi-Stop Errands",
    label: "East Hyderabad & Secunderabad Loop",
    sublabel: "Uppal • LB Nagar • Secunderabad",
    category: "Popular Hourly Plans",
  },
];

export const outstationDropRecommendations: LocationRecommendation[] =
  popularDestinations
    .filter((d) => d.slug !== "hyderabad")
    .map((d) => ({
      value: d.name,
      label: d.name,
      sublabel: `${d.distance} • ${d.travelTime}`,
      category: d.region,
      meta: d.approxOneWay || d.approxRoundTrip,
    }));

const SAME_DAY_PILGRIMAGE_SLUGS = new Set([
  "yadagirigutta",
  "swarnagiri",
  "surendrapuri",
]);

export const pilgrimageDropRecommendations: LocationRecommendation[] =
  pilgrimageTours.map((p) => ({
    value: p.title,
    label: p.title,
    sublabel: `${p.duration} • ${p.distance}`,
    category: SAME_DAY_PILGRIMAGE_SLUGS.has(p.slug)
      ? "Same-Day Telangana Shrines"
      : "Multi-Day & Jyotirlinga Yatras",
    meta: p.approxStartingFrom,
    tripModeHint: SAME_DAY_PILGRIMAGE_SLUGS.has(p.slug)
      ? "Round Trip"
      : "Multi-Day Trip",
  }));

const MULTI_DAY_PACKAGE_SLUGS = new Set([
  "spiritual-temple-circuit",
  "weekend-getaways",
  "holiday-packages",
  "group-tours",
  "nature-hill-stations",
]);

export const tourPackageRecommendations: LocationRecommendation[] = [
  ...tourPackagesList,
  ...hyderabadSightseeingSpecificPackages,
].map((p) => ({
  value: p.sightseeingTitle || p.title,
  label: p.title,
  sublabel: `${p.duration} • ${p.stops.slice(0, 2).join(" • ")}`,
  category: MULTI_DAY_PACKAGE_SLUGS.has(p.slug)
    ? "Multi-Day & Group Packages"
    : "1-Day & Sightseeing Packages",
  meta: p.approxStartingFrom,
  tripModeHint: MULTI_DAY_PACKAGE_SLUGS.has(p.slug)
    ? "Multi-Day Trip"
    : "Round Trip",
}));

export const airportTerminals = [
  "Domestic Terminal",
  "International Terminal",
  "GMR Aero Plaza",
] as const;

export const darshanTimeSlots = [
  "Early Morning (4–7 AM)",
  "Morning (7–11 AM)",
  "Afternoon (12–4 PM)",
  "Evening Aarti (5–8 PM)",
  "Flexible",
] as const;

export const hourlyPurposeChips = [
  "City Sightseeing",
  "Shopping & Malls",
  "Office Meetings",
  "Hospital Visits",
  "Ramoji / Outskirts",
  "Local Temples",
] as const;
