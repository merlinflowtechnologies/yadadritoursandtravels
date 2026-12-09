export const siteInfo = {
  brandTop: "Yadadri",
  brandBottom: "TOURS & TRAVELS",
  fullBrand: "Yadadri Tours & Travels",
  tagline: "Your Journey, Our Responsibility",
  phoneDisplay: "+91 63013 48083",
  phoneHref: "tel:+916301348083",
  whatsappDigits: "916301348083",
  email: "info@example.com",
  officeAddress: "New Shanthi Nagar, Plot No. 11, Uppal, Hyderabad",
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
  "Force Motors Urbania",
  "Toyota Innova Crysta",
  "Maruti Suzuki Vitara Brezza",
  "12-Seater Tempo Traveller",
  "Maruti Suzuki Swift (Hatchback)",
  "Maruti Suzuki Dzire (Sedan)",
  "Maruti Suzuki Ertiga (MUV)",
  "AC Tourist Mini Bus",
  "Luxury Touring Coach Bus",
] as const;

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageClass?: string;
}

export const servicesList: ServiceItem[] = [
  {
    slug: "airport-transfer",
    title: "Airport Transfer",
    description: "Timely pickups and drops between RGIA Airport, Hyderabad & Yadadri.",
    image: "/images/fleet-crysta-sunset.jpg",
    alt: "Toyota Innova Crysta front view on highway duty for RGIA airport transfers",
    imageClass: "object-[50%_62%]",
  },
  {
    slug: "outstation-trips",
    title: "Outstation Trips",
    description: "Travel comfortably to other cities and districts across South India.",
    image: "/images/fleet-crysta-front.jpg",
    alt: "Toyota Innova Crysta front view ready for outstation highway travel",
  },
  {
    slug: "pilgrimage-tours",
    title: "Pilgrimage Tours",
    description: "Calm, respectful temple journeys to Yadadri, Srisailam, Tirupati & Shirdi.",
    image: "/images/place-yadadri.jpg",
    alt: "Sri Lakshmi Narasimha Swamy Temple at Yadagirigutta",
  },
  {
    slug: "tour-packages",
    title: "Tour Packages",
    description: "Tailored family tours, city sightseeing, and weekend holiday transport.",
    image: "/images/fleet-urbania-front.jpg",
    alt: "Force Motors Urbania luxury tourist van front view for group & family tour packages",
  },
  {
    slug: "hourly-rentals",
    title: "Hourly Rentals",
    description: "Rent a dedicated chauffeur-driven vehicle for city errands and meetings.",
    image: "/images/fleet-brezza-threequarter.jpg",
    alt: "Maruti Suzuki Vitara Brezza exterior view ready for hourly city rentals",
  },
  {
    slug: "round-trips",
    title: "Round Trips",
    description: "Go and return with the same dedicated vehicle and driver.",
    image: "/images/fleet-crysta-temple.jpg",
    alt: "Toyota Innova Crysta outside a South Indian temple ready for round-trip family travel",
    imageClass: "object-[50%_65%]",
  },
  {
    slug: "multi-day-trips",
    title: "Multi-Day Trips",
    description: "Multi-destination road trips and extended group yatras over 2+ days.",
    image: "/images/fleet-tempo-12seater.jpg",
    alt: "12-Seater white and blue Tempo Traveller ready for group and multi-day trips",
  },
  {
    slug: "local-cab-services",
    title: "Local Cab Services",
    description: "Comfortable city rides for errands, visits, and daily local travel.",
    image: "/images/fleet-brezza-front.jpg",
    alt: "Maruti Suzuki Vitara Brezza front view ready for city rides",
  },
];

export interface FleetPhoto {
  src: string;
  alt: string;
  label: string;
}

export interface FleetCategory {
  title: string;
  description: string;
  seats: string;
  luggage: string;
  acNote: string;
  bestSuitedTrips: string[];
  image: string;
  galleryImages?: FleetPhoto[];
}

export const fleetCategories: FleetCategory[] = [
  {
    title: "Force Motors Urbania",
    description:
      "Premium wide-body luxury van with quilted reclining seats, individual AC vents, pleated curtains, and wide sliding entry.",
    seats: "Luxury group seating (capacity on enquiry)",
    luggage: "Overhead racks & rear luggage space",
    acNote: "Overhead cabin AC with individual vents",
    bestSuitedTrips: ["Group Tours", "Pilgrimage Tours", "Multi-Day Trips"],
    image: "/images/fleet-urbania-front.jpg",
    galleryImages: [
      {
        src: "/images/fleet-urbania-front.jpg",
        alt: "Force Motors Urbania metallic grey luxury van front exterior view",
        label: "Front Exterior",
      },
      {
        src: "/images/fleet-urbania-rear.jpg",
        alt: "Force Motors Urbania rear and side view with Yadadri Tours & Travels branding",
        label: "Side & Rear",
      },
      {
        src: "/images/fleet-urbania-entry.jpg",
        alt: "Force Motors Urbania wide sliding passenger entry door and retractable footboard step",
        label: "Sliding Door Step",
      },
      {
        src: "/images/fleet-urbania-interior-front.jpg",
        alt: "Force Motors Urbania spacious aisle, overhead parcel racks, AC vents, and curtains",
        label: "Cabin View",
      },
      {
        src: "/images/fleet-urbania-interior-seats.jpg",
        alt: "Force Motors Urbania quilted leatherette individual reclining seats and pleated curtains",
        label: "Reclining Seats",
      },
    ],
  },
  {
    title: "Toyota Innova Crysta",
    description:
      "Executive silver 3-row family MPV with black leatherette seats, rear AC vents, and smooth highway refinement.",
    seats: "7–8 passengers",
    luggage: "3–4 suitcases",
    acNote: "Dual-zone AC with roof rear vents",
    bestSuitedTrips: ["Pilgrimage Tours", "Family Tours", "Airport Transfer", "Outstation"],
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
  },
  {
    title: "Maruti Suzuki Vitara Brezza",
    description:
      "Compact white SUV with projector headlamps, black quilted interior seats, dual-tone alloy wheels, and agile ride comfort.",
    seats: "Up to 4–5 passengers",
    luggage: "2–3 bags",
    acNote: "AC with cabin climate control",
    bestSuitedTrips: ["Local Travel", "Airport Transfer", "Outstation", "Hourly Rentals"],
    image: "/images/fleet-brezza-front.jpg",
    galleryImages: [
      {
        src: "/images/fleet-brezza-front.jpg",
        alt: "Maruti Suzuki Vitara Brezza white front exterior view with projector headlamps",
        label: "Front View",
      },
      {
        src: "/images/fleet-brezza-threequarter.jpg",
        alt: "Maruti Suzuki Vitara Brezza pearl white 3/4 exterior angle with alloy wheels",
        label: "3/4 View",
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
  },
  {
    title: "12-Seater Tempo Traveller",
    description:
      "Clean 12-seater group Tempo Traveller with roof AC, luggage rails, and tinted panoramic windows for group tours and yatras.",
    seats: "12 passengers",
    luggage: "Roof & rear space",
    acNote: "AC with roof unit & vents",
    bestSuitedTrips: ["Group Tours", "Pilgrimage Tours", "Multi-Day Trips"],
    image: "/images/fleet-tempo-12seater.jpg",
  },
  {
    title: "Maruti Suzuki Swift (Hatchback)",
    description: "Compact and economical 4-seater hatchback for city rides and short drops.",
    seats: "Up to 4 passengers",
    luggage: "1–2 bags",
    acNote: "AC available on request",
    bestSuitedTrips: ["Local Travel", "One-Way Drop", "Hourly Rentals"],
    image: "/images/fleet-hatchback.jpg",
  },
  {
    title: "Maruti Suzuki Dzire (Sedan)",
    description: "Comfortable compact sedan for airport transfers, darshan, and outstation trips.",
    seats: "Up to 4 passengers",
    luggage: "2–3 bags",
    acNote: "AC available on request",
    bestSuitedTrips: ["Airport Transfer", "One-Way", "Round Trip"],
    image: "/images/fleet-sedan.jpg",
  },
  {
    title: "Maruti Suzuki Ertiga (MUV)",
    description: "Roomy three-row MUV for longer family journeys and group errands.",
    seats: "6–7 passengers",
    luggage: "3–4 bags",
    acNote: "AC available on request",
    bestSuitedTrips: ["Family Tours", "Round Trip", "Airport Transfer"],
    image: "/images/fleet-muv.jpg",
  },
  {
    title: "AC Tourist Mini Bus",
    description: "Spacious AC mini bus seating for larger groups and family events.",
    seats: "Group capacity on enquiry",
    luggage: "Ample",
    acNote: "AC available on request",
    bestSuitedTrips: ["Group Tours", "Multi-Day Trips", "Weddings"],
    image: "/images/fleet-minibus.jpg",
  },
  {
    title: "Luxury Touring Coach Bus",
    description: "Dedicated group touring coach for community gatherings and temple yatras.",
    seats: "Large group capacity on enquiry",
    luggage: "Ample",
    acNote: "AC available on request",
    bestSuitedTrips: ["Community Yatras", "Corporate Events", "Multi-Day Trips"],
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
    image: "/images/fleet-tempo-12seater.jpg",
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
    image: "/images/fleet-brezza-threequarter.jpg",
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
    vehicle: "Toyota Innova Crysta",
    rating: 5,
    dateLabel: "Sep 2026",
    quote:
      "Spotless Innova Crysta for our guests visiting from Pune. Having one dedicated vehicle and driver for both Yadadri temple and Surendrapuri made the day relaxed.",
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
    id: "g1",
    title: "Maruti Suzuki Dzire (Sedan)",
    category: "Our Vehicles",
    image: "/images/fleet-sedan.jpg",
    caption: "Maruti Suzuki Dzire AC sedans for comfortable airport and highway journeys",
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
    title: "12-Seater Tempo Traveller",
    category: "Group Tours",
    image: "/images/fleet-tempo-12seater.jpg",
    caption: "12-Seater AC Tempo Traveller for group yatras and outstation tours",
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
      "Our fleet includes Force Motors Urbania, Toyota Innova Crysta, Maruti Suzuki Vitara Brezza, 12-Seater Tempo Traveller, Maruti Suzuki Swift, Maruti Suzuki Dzire, Maruti Suzuki Ertiga, AC Tourist Mini Buses, and Luxury Touring Coaches.",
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

export const footerServiceLinks = [
  { label: "Airport Transfer", slug: "airport-transfer" },
  { label: "Outstation Trips", slug: "outstation-trips" },
  { label: "Pilgrimage Tours", slug: "pilgrimage-tours" },
  { label: "Tour Packages", slug: "tour-packages" },
  { label: "Hourly Rentals", slug: "hourly-rentals" },
  { label: "Round Trips", slug: "round-trips" },
  { label: "Multi-Day Trips", slug: "multi-day-trips" },
  { label: "Local Cab Services", slug: "local-cab-services" },
] as const;

export const footerPackageNames = [
  "Family Tours",
  "Spiritual Tours",
  "Weekend Getaways",
  "Holiday Packages",
] as const;
