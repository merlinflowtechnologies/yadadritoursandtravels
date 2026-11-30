export const siteInfo = {
  brandTop: "Yadadri",
  brandBottom: "TOURS & TRAVELS",
  fullBrand: "Yadadri Tours & Travels",
  tagline: "Your Journey, Our Responsibility",
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsappDigits: "910000000000",
  email: "info@example.com",
  officeAddress: "Office address to be confirmed",
  footerTagline:
    "Local rides, outstation trips, tour packages and pilgrimage journeys — travel planned with care.",
} as const;

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${siteInfo.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export const defaultWhatsAppUrl = buildWhatsAppEnquiryUrl(
  "Hello Yadadri Tours & Travels, I'd like to enquire about a trip."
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

export const tripTypes = [
  "One Way",
  "Round Trip",
  "Multi-Day Trip",
] as const;

export const vehiclePreferences = [
  "Any vehicle",
  "Hatchbacks",
  "Sedans",
  "SUVs",
  "MUVs",
  "Premium Cars",
  "Luxury Cars",
  "Tempo Travellers",
  "Mini Buses",
  "Large Group Vehicles",
] as const;

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const servicesList: ServiceItem[] = [
  {
    title: "Local Cab Services",
    description:
      "Comfortable rides around the city for errands, visits and daily travel.",
    image: "/images/fleet-hatchback.jpg",
    alt: "Compact white hatchback parked along a city avenue for local cab rides",
  },
  {
    title: "Airport Pickup and Drop",
    description: "Timely transfers to and from the airport.",
    image: "/images/fleet-sedan.jpg",
    alt: "Clean white sedan waiting outside airport terminal arrivals",
  },
  {
    title: "Outstation Cab Services",
    description: "Travel to other cities in comfort.",
    image: "/images/fleet-innova.jpg",
    alt: "Innova SUV on an outstation highway overlooking Deccan hills",
  },
  {
    title: "One-Way Taxi Services",
    description: "Pay for the distance you travel, one direction.",
    image: "/images/fleet-muv.jpg",
    alt: "Spacious silver MPV on an open highway for one-way intercity drops",
  },
  {
    title: "Round-Trip Taxi Services",
    description: "Go and return with the same vehicle and driver.",
    image: "/images/fleet-premium.jpg",
    alt: "Executive sedan ready for comfortable family round-trip journeys",
  },
  {
    title: "Car Rentals",
    description: "Rent a vehicle with a driver for your plans.",
    image: "/images/fleet-luxury.jpg",
    alt: "Chauffeur-driven luxury sedan parked at a heritage hotel portico",
  },
];

export interface FleetCategory {
  title: string;
  description: string;
  seats: string;
  luggage: string;
  acNote: string;
  image: string;
}

export const fleetCategories: FleetCategory[] = [
  {
    title: "Hatchbacks",
    description: "Compact and economical for city rides.",
    seats: "Up to 4",
    luggage: "1–2 bags",
    acNote: "AC available on request",
    image: "/images/fleet-hatchback.jpg",
  },
  {
    title: "Sedans",
    description: "Comfortable for airport and outstation trips.",
    seats: "Up to 4",
    luggage: "2–3 bags",
    acNote: "AC available on request",
    image: "/images/fleet-sedan.jpg",
  },
  {
    title: "SUVs",
    description: "Space and comfort for families.",
    seats: "6–7",
    luggage: "3–4 bags",
    acNote: "AC available on request",
    image: "/images/fleet-innova.jpg",
  },
  {
    title: "MUVs",
    description: "Roomy seating for longer journeys.",
    seats: "6–7",
    luggage: "3–4 bags",
    acNote: "AC available on request",
    image: "/images/fleet-muv.jpg",
  },
  {
    title: "Premium Cars",
    description: "A more refined ride for special trips.",
    seats: "Up to 4",
    luggage: "2–3 bags",
    acNote: "AC available on request",
    image: "/images/fleet-premium.jpg",
  },
  {
    title: "Luxury Cars",
    description: "For weddings, VIPs and occasions.",
    seats: "Up to 4",
    luggage: "2–3 bags",
    acNote: "AC available on request",
    image: "/images/fleet-luxury.jpg",
  },
  {
    title: "Tempo Travellers",
    description: "Ideal for group tours and pilgrimages.",
    seats: "To be confirmed",
    luggage: "Roof & rear space",
    acNote: "AC available on request",
    image: "/images/fleet-tempo.jpg",
  },
  {
    title: "Mini Buses",
    description: "For larger groups and events.",
    seats: "To be confirmed",
    luggage: "Ample",
    acNote: "AC available on request",
    image: "/images/fleet-minibus.jpg",
  },
  {
    title: "Large Group Vehicles",
    description: "Transport for big gatherings.",
    seats: "To be confirmed",
    luggage: "Ample",
    acNote: "AC available on request",
    image: "/images/fleet-coach.jpg",
  },
];

export interface CardTourItem {
  title: string;
  description: string;
  image: string;
}

export const pilgrimageTours: CardTourItem[] = [
  {
    title: "Yadagirigutta",
    description: "Abode of Sri Lakshmi Narasimha Swamy on the hill.",
    image: "/images/place-yadadri.jpg",
  },
  {
    title: "Srisailam",
    description: "Sacred Jyotirlinga amid the Nallamala forests.",
    image: "/images/place-srisailam.jpg",
  },
  {
    title: "Tirupati",
    description: "Darshan of Lord Venkateswara at Tirumala.",
    image: "/images/place-tirupati.jpg",
  },
  {
    title: "Shirdi",
    description: "Visit the holy town of Sai Baba.",
    image: "/images/place-shirdi.jpg",
  },
  {
    title: "Sabarimala",
    description: "Pilgrimage to Lord Ayyappa's hill shrine.",
    image: "/images/place-sabarimala.jpg",
  },
  {
    title: "Swarnagiri",
    description: "The golden hill temple of Lord Venkateswara.",
    image: "/images/place-swarnagiri.jpg",
  },
  {
    title: "Surendrapuri",
    description: "Mythological museum and temple complex.",
    image: "/images/place-surendrapuri.jpg",
  },
  {
    title: "Other Destinations",
    description: "Tell us where you wish to go — we'll plan it.",
    image: "/images/temple-circuit.jpg",
  },
];

export const tourPackagesList: CardTourItem[] = [
  {
    title: "Family Tours",
    description: "Comfortable trips with stops planned for everyone.",
    image: "/images/family-roadtrip.jpg",
  },
  {
    title: "Spiritual Tours",
    description: "Temple circuits with calm, unhurried travel.",
    image: "/images/place-yadadri.jpg",
  },
  {
    title: "Weekend Getaways",
    description: "Short escapes from the city.",
    image: "/images/hills-coastal.jpg",
  },
  {
    title: "Holiday Packages",
    description: "Longer holidays, end-to-end transport.",
    image: "/images/place-vizag.jpg",
  },
  {
    title: "Group Tours",
    description: "Travel together in spacious vehicles.",
    image: "/images/fleet-tempo.jpg",
  },
  {
    title: "City Sightseeing",
    description: "Discover the city's best sights.",
    image: "/images/place-hyderabad.jpg",
  },
  {
    title: "Nature & Hill Stations",
    description: "Green hills, cool air and scenic drives.",
    image: "/images/hills-coastal.jpg",
  },
  {
    title: "Customized Tours",
    description: "Your route, your pace, your plan.",
    image: "/images/fleet-muv.jpg",
  },
];

export const popularDestinations: Array<{ name: string; image: string }> = [
  { name: "Hyderabad", image: "/images/place-hyderabad.jpg" },
  { name: "Yadagirigutta", image: "/images/place-yadadri.jpg" },
  { name: "Srisailam", image: "/images/place-srisailam.jpg" },
  { name: "Vijayawada", image: "/images/place-vijayawada.jpg" },
  { name: "Tirupati", image: "/images/place-tirupati.jpg" },
  { name: "Bangalore", image: "/images/bangalore-garden.jpg" },
  { name: "Chennai", image: "/images/chennai-shore.jpg" },
  { name: "Pune", image: "/images/place-pune.jpg" },
  { name: "Visakhapatnam", image: "/images/place-vizag.jpg" },
  { name: "Shirdi", image: "/images/place-shirdi.jpg" },
];

export const whyChooseUsItems = [
  {
    title: "Comfortable Travel",
    description: "Clean, comfortable vehicles for every trip.",
  },
  {
    title: "Multiple Vehicle Options",
    description: "From hatchbacks to tempo travellers.",
  },
  {
    title: "Experienced Drivers",
    description: "Drivers who know the roads.",
  },
  {
    title: "Easy Booking",
    description: "Enquire in a minute on WhatsApp.",
  },
  {
    title: "Reliable Customer Support",
    description: "Reach us by phone or WhatsApp.",
  },
  {
    title: "Customized Travel Solutions",
    description: "Trips planned around your needs.",
  },
] as const;

export const howItWorksSteps = [
  { step: "STEP 1", title: "Select Your Travel Service" },
  { step: "STEP 2", title: "Enter Your Journey Details" },
  { step: "STEP 3", title: "Submit Your Booking Enquiry" },
  { step: "STEP 4", title: "Receive Booking Confirmation" },
] as const;

export const aboutPillars = [
  {
    label: "Our mission:",
    text: "To make every journey comfortable, safe and simple to book.",
  },
  {
    label: "Our service philosophy:",
    text: "Listen first, plan carefully and stay reachable throughout the trip.",
  },
  {
    label: "Transport & tourism:",
    text: "Cabs, group vehicles and tour planning, all in one place.",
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

export const galleryTiles: Array<{
  id: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  caption: string;
}> = [
  {
    id: "g1",
    category: "Our Vehicles",
    image: "/images/fleet-luxury.jpg",
    caption: "Executive luxury sedans & sanitized SUVs for special journeys",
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
    id: "g6",
    category: "Group Tours",
    image: "/images/fleet-tempo.jpg",
    caption: "Spacious Tempo Travellers and coaches for group yatras",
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
    image: "/images/place-tirupati.jpg",
    caption: "Sacred pilgrimage circuits to Tirumala, Srisailam & Shirdi",
  },
];

export const faqQuestions: Array<{ question: string; answer: string }> = [
  {
    question: "How can I book a vehicle?",
    answer:
      "Use the booking form at the top of the page or tap WhatsApp / Call Now anywhere on the site. Once you send your pickup, destination, date, and vehicle preference, our team confirms availability and pricing.",
  },
  {
    question: "Do you offer airport transfers?",
    answer:
      "Yes. We provide timely airport pickups and drops for solo passengers, families, and larger groups with Hatchbacks, Sedans, SUVs, and Tempo Travellers.",
  },
  {
    question: "Are one-way trips available?",
    answer:
      "Yes, One-Way Taxi Services are available so you only pay for the direction you travel on supported intercity and temple routes.",
  },
  {
    question: "Do you provide round-trip bookings?",
    answer:
      "Yes. Round-Trip Taxi Services let you travel and return comfortably with the same dedicated vehicle and driver.",
  },
  {
    question: "Can I book a vehicle for pilgrimage tours?",
    answer:
      "Yes. We cover Yadagirigutta, Srisailam, Tirupati, Shirdi, Sabarimala, Swarnagiri, Surendrapuri, and custom temple itineraries tailored for elders and families.",
  },
  {
    question: "What types of vehicles are available?",
    answer:
      "Our fleet includes Hatchbacks, Sedans, SUVs, MUVs, Premium Cars, Luxury Cars, Tempo Travellers, Mini Buses, and Large Group Vehicles.",
  },
  {
    question: "Can I book a customized tour?",
    answer:
      "Yes. Share your preferred dates, stops, and group size via WhatsApp or our enquiry form and we will plan the route around your pace.",
  },
  {
    question: "How can I get a price quotation?",
    answer:
      "Submit your journey details using the 'Find My Ride' form or click 'Enquire Now' on any vehicle or tour package—your details open directly in WhatsApp so our team can share an exact quote.",
  },
  {
    question: "How can I contact your team?",
    answer:
      "You can reach us directly by Phone, WhatsApp, Email, or via the Send an Enquiry form in the Contact section.",
  },
];

export const footerServiceNames = [
  "Local Cab Services",
  "Airport Pickup and Drop",
  "Outstation Cab Services",
  "One-Way Taxi Services",
  "Round-Trip Taxi Services",
  "Car Rentals",
] as const;

export const footerPackageNames = [
  "Family Tours",
  "Spiritual Tours",
  "Weekend Getaways",
  "Holiday Packages",
] as const;
