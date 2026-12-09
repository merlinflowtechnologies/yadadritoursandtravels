export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  detail: string;
}

export interface DetailedService {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  image: string;
  alt: string;
  bookingTab: string;
  defaultTripType?: "One Way" | "Round Trip" | "Multi-Day Trip";
  whatIsService: string;
  whyChoose: string[];
  whatMakesEfficient: string[];
  facilitiesProvided: string[];
  customerBenefits: string[];
  idealUseCases: string[];
  availableVehicles: Array<{
    category: string;
    capacity: string;
    note: string;
  }>;
  tripFlexibility: string[];
  safetyAndConvenience: string[];
  howItWorks: ServiceStep[];
  bookingProcess: string[];
  faqs: ServiceFaq[];
}

export const detailedServices: DetailedService[] = [
  {
    slug: "airport-transfer",
    title: "Airport Transfer",
    shortTitle: "Airport Pickup and Drop",
    tagline: "Punctual, door-to-terminal airport rides with flight arrival tracking",
    shortDescription:
      "Timely pickups and drops between RGIA Shamshabad Airport, Hyderabad city, and Yadagirigutta.",
    image: "/images/fleet-crysta-sunset.jpg",
    alt: "Toyota Innova Crysta golden hour front view for RGIA Hyderabad airport transfers",
    bookingTab: "Airport Transfer",
    whatIsService:
      "Our Airport Transfer service provides dedicated, pre-scheduled private cabs for arrivals and departures—primarily connecting Rajiv Gandhi International Airport (RGIA) in Shamshabad with Yadagirigutta, Hyderabad neighborhoods, Secunderabad, and nearby Telangana towns. Instead of waiting in taxi queues or worrying about surge pricing after a long flight, your vehicle and chauffeur are arranged ahead of time.",
    whyChoose: [
      "Pre-assigned vehicle and driver details shared before pickup",
      "Direct Outer Ring Road (ORR) highway routing between RGIA and Yadadri",
      "Dedicated space for family suitcases and travel bags",
      "24/7 early-morning and late-night airport coverage",
    ],
    whatMakesEfficient: [
      "Optional flight-number tracking so dispatch monitors early or delayed landings (where supported)",
      "Familiarity with RGIA arrival pick-up lanes and ORR exits for faster exit from the airport zone",
      "Clear pickup coordination directly over phone and WhatsApp",
    ],
    facilitiesProvided: [
      "Air-conditioned passenger cabin (on request / standard across categories)",
      "Clean luggage boot space sized to your chosen vehicle category",
      "Experienced chauffeur familiar with Hyderabad, ORR, and Yadadri routes",
      "Direct coordination support if flight timings change",
    ],
    customerBenefits: [
      "Zero last-minute cab hunting after midnight or early-dawn flights",
      "Private ride strictly for your family or colleagues—no ride sharing",
      "Seamless single ride from airport arrivals directly to Yadadri Temple or home",
      "Clear quotation shared upfront when confirming via WhatsApp",
    ],
    idealUseCases: [
      "NRI and outstation pilgrims flying into RGIA specifically for Yadadri Darshan",
      "Families arriving with multiple suitcases and elderly passengers",
      "Early-morning business flyers needing guaranteed on-time airport drop-off",
      "Group arrivals requiring an SUV, MUV, or Tempo Traveller",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Swift (Hatchback)", capacity: "Up to 4 passengers • 1–2 bags", note: "Solo flyers & light luggage" },
      { category: "Maruti Suzuki Dzire (Sedan)", capacity: "Up to 4 passengers • 2–3 bags", note: "Most popular for airport transfers" },
      { category: "Toyota Innova Crysta / Ertiga", capacity: "6–8 passengers • 3–4 bags", note: "Families & extra luggage" },
      { category: "12-Seater Tempo Traveller", capacity: "12 passengers • Roof & rear space", note: "Large family or team arrivals" },
    ],
    tripFlexibility: [
      "Choose Pickup from Airport or Drop to Airport directly in the booking form",
      "Option to turn an airport pickup into a Round Trip wait-and-return darshan visit",
      "Adjustable pickup time if your flight schedule updates in advance",
    ],
    safetyAndConvenience: [
      "Verified chauffeurs experienced on the ORR and Shamshabad expressway",
      "Well-maintained, clean interiors inspected before airport dispatch",
      "Direct helpline & WhatsApp desk reachable throughout your transit",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Choose Airport Direction & Flight Info",
        detail: "Select Pickup from Airport or Drop to Airport, enter your airport name, flight number, date, and time.",
      },
      {
        step: "02",
        title: "Select Vehicle & Luggage Size",
        detail: "Pick Hatchback, Sedan, SUV, MUV, or Tempo Traveller based on passenger and suitcase count.",
      },
      {
        step: "03",
        title: "Review & Confirm Enquiry",
        detail: "Verify your booking summary and submit on WhatsApp for fare confirmation and chauffeur assignment.",
      },
    ],
    bookingProcess: [
      "Enter airport direction, airport name, city pickup/drop address, flight number, date, and time.",
      "Opt into flight arrival tracking if you are arriving at the airport.",
      "Review the complete trip summary and confirm availability with our dispatch desk.",
    ],
    faqs: [
      {
        question: "Do you track flight delays for airport pickups?",
        answer: "Yes, where flight status is available, share your flight number and enable the flight tracking option so our team adjusts dispatch around arrival updates.",
      },
      {
        question: "Can we travel directly from RGIA Airport to Yadagirigutta Temple?",
        answer: "Yes, direct RGIA Airport ↔ Yadagirigutta transfers via the Outer Ring Road are one of our most requested routes.",
      },
      {
        question: "Which vehicle should we pick for 4 passengers with 4 large suitcases?",
        answer: "For 4 guests with 3–4 large suitcases, we recommend choosing an SUV or MUV so luggage fits comfortably without crowding the cabin.",
      },
    ],
  },
  {
    slug: "outstation-trips",
    title: "Outstation Trips",
    shortTitle: "Outstation Cab Services",
    tagline: "Comfortable intercity highway travel with experienced drivers",
    shortDescription:
      "Travel comfortably from Yadadri or Hyderabad to cities, temples, and holiday spots across South and Central India.",
    image: "/images/fleet-crysta-front.jpg",
    alt: "Toyota Innova Crysta front view ready for outstation highway travel",
    bookingTab: "Outstation",
    defaultTripType: "One Way",
    whatIsService:
      "Outstation Trips offer private, chauffeur-driven vehicles for travel outside city limits—connecting Yadagirigutta and Hyderabad with destinations like Warangal, Vijayawada, Tirupati, Srisailam, Shirdi, Visakhapatnam, Bengaluru, Chennai, and Pune. Choose a single-direction drop, a same-day return, or an extended multi-day route.",
    whyChoose: [
      "Door-to-door pickup without hauling luggage through bus or train stations",
      "Experienced highway chauffeurs familiar with Telangana, AP, Karnataka & Maharashtra routes",
      "Freedom to pause for meals, tea breaks, or scenic halts along the way",
      "Vehicle options spanning Hatchbacks to Tempo Travellers",
    ],
    whatMakesEfficient: [
      "Direct highway routing planned around your preferred departure hour",
      "Supports One-Way, Round-Trip, and Multi-Day travel modes from one booking desk",
      "Single dedicated vehicle and driver throughout your trip",
    ],
    facilitiesProvided: [
      "Comfortable seating designed for longer highway durations",
      "Air conditioning available across categories",
      "Boot and roof carrier options (category dependent) for outstation bags",
      "Phone and WhatsApp coordinator support during your journey",
    ],
    customerBenefits: [
      "Travel on your own departure time rather than fixed public transport schedules",
      "Privacy and quiet comfort for elders, children, and families",
      "Custom route stops at temples or family homes along the highway",
    ],
    idealUseCases: [
      "Intercity family visits to Vijayawada, Warangal, Karimnagar, or Bengaluru",
      "Weekend highway getaways and corporate outstation meetings",
      "One-way relocations or airport-to-hometown drops across districts",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Swift (Hatchback)", capacity: "Up to 4 passengers • 1–2 bags", note: "Economical short intercity trips" },
      { category: "Maruti Suzuki Dzire (Sedan)", capacity: "Up to 4 passengers • 2–3 bags", note: "Smooth highway rides for couples & small families" },
      { category: "Toyota Innova Crysta / Ertiga", capacity: "6–8 passengers • 3–4 bags", note: "Long-distance family comfort" },
      { category: "Force Motors Urbania & 12-Seater Tempo Traveller", capacity: "12-seater & luxury group seating • Ample luggage", note: "Group outstation outings" },
    ],
    tripFlexibility: [
      "Switch cleanly between One-Way drop, Round Trip, or Multi-Day journey",
      "Add en-route halts or detours while confirming your itinerary",
    ],
    safetyAndConvenience: [
      "Road-tested vehicles serviced regularly for long highway runs",
      "Calm, experienced outstation drivers accustomed to ghat and expressway driving",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Choose Outstation & Trip Mode",
        detail: "Pick One Way, Round Trip, or Multi-Day and select your pickup and destination cities.",
      },
      {
        step: "02",
        title: "Add Schedule & Group Details",
        detail: "Enter travel dates, departure time, passengers, luggage, and preferred vehicle category.",
      },
      {
        step: "03",
        title: "Confirm Availability & Quote",
        detail: "Review your booking summary and confirm pricing and driver assignment via WhatsApp.",
      },
    ],
    bookingProcess: [
      "Select Outstation in the booking form and enter your pickup and destination.",
      "Choose One Way, Round Trip, or Multi-Day depending on your return plan.",
      "Validate your summary and send your enquiry to receive an exact quotation.",
    ],
    faqs: [
      {
        question: "Can I book a one-way outstation cab without paying return fare?",
        answer: "One-Way Taxi Services are available on supported routes—select One Way in the booking form and our team will share the exact one-way quotation.",
      },
      {
        question: "Can we stop for breakfast or temple visits on the highway?",
        answer: "Yes, private cabs allow convenient meal, restroom, and sightseeing stops along your route.",
      },
    ],
  },
  {
    slug: "pilgrimage-tours",
    title: "Pilgrimage Tours",
    shortTitle: "Pilgrimage & Temple Tours",
    tagline: "Calm, respectful journeys to sacred temples across South & Central India",
    shortDescription:
      "Dedicated family and group temple trips to Yadagirigutta, Srisailam, Tirupati, Shirdi, Sabarimala, Swarnagiri, and Surendrapuri.",
    image: "/images/place-yadadri.jpg",
    alt: "Sri Lakshmi Narasimha Swamy Temple gopuram and stone courtyard at Yadagirigutta",
    bookingTab: "Pilgrimage Tours",
    defaultTripType: "Round Trip",
    whatIsService:
      "Our Pilgrimage Tours are thoughtfully organized cab and group coach journeys tailored around temple darshan timings, senior citizen comfort, and sacred shrine circuits. From local visits to Yadagirigutta Sri Lakshmi Narasimha Swamy Temple, Swarnagiri, and Surendrapuri to multi-day yatras to Srisailam, Tirupati, Shirdi, and Sabarimala, we handle the driving calmly and respectfully.",
    whyChoose: [
      "Drivers experienced with Yadadri hilltop access, shuttle drop-off points, and temple timings",
      "Patient waiting times while your family completes abhishekam, sevas, and prasadam",
      "Senior-citizen friendly seating in Sedans, SUVs, MUVs, and Tempo Travellers",
      "Custom multi-temple loops combining nearby shrines in one comfortable trip",
    ],
    whatMakesEfficient: [
      "Early-morning departure planning timed to beat peak darshan queues",
      "Smooth ghat driving on forest and hill routes like Srisailam and Tirumala approaches",
      "Flexible wait-and-return or multi-day overnight options",
    ],
    facilitiesProvided: [
      "Private air-conditioned cab strictly for your family or yatra group",
      "Roomy luggage space for pooja items, bags, and prasadam",
      "Experienced multilingual chauffeurs (Telugu, Hindi, English)",
    ],
    customerBenefits: [
      "Unhurried spiritual visits with zero rush between shrines",
      "Doorstep pickup from home, hotel, railway station, or RGIA airport",
      "Easy pairing of Yadagirigutta with Swarnagiri and Surendrapuri",
    ],
    idealUseCases: [
      "Family darshan visits to Yadagirigutta, Swarnagiri, and Surendrapuri",
      "2-day Srisailam Jyotirlinga & Nallamala temple circuits",
      "Extended family yatras to Tirupati, Shirdi, or Sabarimala",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Dzire (Sedan)", capacity: "Up to 4 passengers • 2–3 bags", note: "Couples & small family temple visits" },
      { category: "Toyota Innova Crysta / Vitara Brezza", capacity: "4–8 passengers • 2–4 bags", note: "Elders & multi-generational families" },
      { category: "Force Motors Urbania & 12-Seater Tempo Traveller", capacity: "12-seater & reclining group seating • Roof & rear space", note: "Extended family & bhajan groups" },
      { category: "AC Tourist Mini Bus / Coach", capacity: "Group capacity on enquiry • Ample", note: "Community & temple yatras" },
    ],
    tripFlexibility: [
      "Add multiple temples to your route using Multi-Day Trip mode",
      "Choose whether the vehicle waits during darshan or schedules a later pickup",
    ],
    safetyAndConvenience: [
      "Drivers briefed on ghat road timings and temple parking regulations",
      "Clean, well-maintained vehicles suitable for senior pilgrims",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Pick Your Sacred Destination(s)",
        detail: "Select Yadagirigutta, Srisailam, Tirupati, Shirdi, or list multiple temples in your route.",
      },
      {
        step: "02",
        title: "Choose Darshan Dates & Wait Preference",
        detail: "Use Round Trip or Multi-Day Trip to specify departure/return times or overnight stay needs.",
      },
      {
        step: "03",
        title: "Confirm Vehicle & Driver",
        detail: "Check your booking summary and confirm via WhatsApp with our pilgrimage travel desk.",
      },
    ],
    bookingProcess: [
      "Select Pilgrimage Tours in the booking widget and choose Round Trip or Multi-Day Trip.",
      "Specify temple destinations, dates, passenger count, and any elderly assistance notes.",
      "Confirm the summarized itinerary with our dispatch team.",
    ],
    faqs: [
      {
        question: "Can we combine Yadagirigutta, Swarnagiri, and Surendrapuri in one trip?",
        answer: "Yes! Those three shrines sit along the same Bhongir–Yadadri corridor and are frequently covered together in a comfortable single-day round trip.",
      },
      {
        question: "Will the driver wait while we complete darshan and prasadam?",
        answer: "Yes. On Round Trip and Multi-Day pilgrimage bookings, your dedicated driver waits comfortably at the designated parking/shuttle zone.",
      },
    ],
  },
  {
    slug: "tour-packages",
    title: "Tour Packages",
    shortTitle: "Tour Packages",
    tagline: "Tailored family holidays, sightseeing circuits, and weekend getaways",
    shortDescription:
      "End-to-end private transport packages for Family Tours, Spiritual Circuits, City Sightseeing, and Weekend Getaways.",
    image: "/images/fleet-urbania-front.jpg",
    alt: "Force Motors Urbania luxury van front view for family & group tour packages",
    bookingTab: "Tour Packages",
    defaultTripType: "Multi-Day Trip",
    whatIsService:
      "Our Tour Packages give families, friends, and groups complete private transport tailored around their chosen itinerary—covering Family Tours, Spiritual Tours, Weekend Getaways, Holiday Packages, City Sightseeing, Nature & Hill Stations, and Customized Tours without rigid group-bus schedules.",
    whyChoose: [
      "100% private vehicle customized to your family's pace and interests",
      "Transparent itinerary planning shared upon enquiry",
      "Vehicle options ranging from comfortable Sedans to 27+ seater coaches",
      "Single coordinator contact from first enquiry until drop-off back home",
    ],
    whatMakesEfficient: [
      "Pre-planned sightseeing sequence so you cover more landmarks with less highway fatigue",
      "Multi-day scheduling with clear start/end dates and vehicle counts",
      "Door-to-door pickups eliminating local transit transfers",
    ],
    facilitiesProvided: [
      "Dedicated AC cab, SUV, or Tempo Traveller for the full package duration",
      "Driver knowledgeable about local sightseeing spots and highway dining stops",
      "Flexible luggage capacity matching trip length",
    ],
    customerBenefits: [
      "Freedom to linger at viewpoints or temples your family enjoys most",
      "No mixing with strangers—travel exclusively with your own group",
      "Easy scaling to 2 or more vehicles for big family reunions",
    ],
    idealUseCases: [
      "Hyderabad City Sightseeing & Ramoji Film City family days",
      "2–4 day hill station or coastal holiday road trips",
      "Customized wedding guest sightseeing & spiritual tours",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Dzire / Vitara Brezza", capacity: "Up to 4–5 passengers • 2–3 bags", note: "Couples & nuclear family tours" },
      { category: "Toyota Innova Crysta / Ertiga", capacity: "6–8 passengers • 3–4 bags", note: "Most popular for family packages" },
      { category: "Force Motors Urbania & 12-Seater Tempo Traveller", capacity: "12-seater & luxury group seating • Overhead racks & boot", note: "Group holiday packages" },
      { category: "Maruti Suzuki Ertiga / Swift", capacity: "4–7 passengers • 1–4 bags", note: "City & flexible sightseeing" },
    ],
    tripFlexibility: [
      "Customize start date, end date, vehicle count, and sightseeing stops",
      "Adjust driver stay / accommodation preference right in the booking form",
    ],
    safetyAndConvenience: [
      "Clean, inspected fleet prepared for multi-day family travel",
      "Courteous drivers trained for family and tourist hospitality",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Choose Your Package Style",
        detail: "Pick Family, Spiritual, Weekend, Sightseeing, or Customized tour details in the booking form.",
      },
      {
        step: "02",
        title: "Enter Dates, Group & Multi-Stop Route",
        detail: "Specify start/end dates, passenger count, number of vehicles, and desired stops.",
      },
      {
        step: "03",
        title: "Receive Tailored Package Confirmation",
        detail: "Review your summary and confirm inclusions and pricing directly with our team.",
      },
    ],
    bookingProcess: [
      "Select Tour Packages and enter your starting point, destinations, and travel dates.",
      "Note any special requirements like senior comfort or extra vehicles.",
      "Confirm the complete itinerary and vehicle assignment via WhatsApp.",
    ],
    faqs: [
      {
        question: "Are tour package durations and stops fixed?",
        answer: "No—every tour package is customized around your preferred dates, sightseeing stops, and group size upon enquiry.",
      },
      {
        question: "Can we book multiple vehicles for a large family holiday?",
        answer: "Yes. Under Multi-Day Trip, you can select the exact number of vehicles required or choose a Tempo Traveller / Mini Bus.",
      },
    ],
  },
  {
    slug: "hourly-rentals",
    title: "Hourly Rentals",
    shortTitle: "Local & Hourly Car Rentals",
    tagline: "Keep a dedicated cab and driver on standby for city visits & errands",
    shortDescription:
      "Rent a chauffeur-driven vehicle by the hour for city meetings, shopping, hospital visits, and local functions.",
    image: "/images/fleet-brezza-threequarter.jpg",
    alt: "Maruti Suzuki Vitara Brezza pearl white exterior ready for hourly city rentals",
    bookingTab: "Hourly Rentals",
    whatIsService:
      "Hourly Rentals let you hire a clean vehicle with a dedicated driver for flexible local travel within city limits. Instead of booking separate point-to-point cabs for every stop, your vehicle stays ready as you move between meetings, family visits, shopping markets, or local temples.",
    whyChoose: [
      "Keep one vehicle across multiple city stops without re-booking",
      "Leave bags or shopping safely inside while attending appointments",
      "Wide choice from Maruti Suzuki Swift & Dzire to Vitara Brezza & Toyota Innova Crysta",
      "Experienced local drivers who know city shortcuts and parking zones",
    ],
    whatMakesEfficient: [
      "Zero wait time between consecutive errands or client meetings",
      "Punctual doorstep pickup at your requested start time",
      "Easy extension if your city schedule runs longer than planned",
    ],
    facilitiesProvided: [
      "Chauffeur-driven private AC vehicle (on request / standard across fleet)",
      "Multiple-stop local travel convenience",
      "Clean, comfortable cabin for business or family guests",
    ],
    customerBenefits: [
      "Predictable, stress-free local mobility for full or half-day plans",
      "Ideal for outstation visitors who need reliable transport around Hyderabad or Yadadri",
      "Polite, uniformed chauffeurs for corporate or wedding guest movements",
    ],
    idealUseCases: [
      "Multi-stop wedding shopping, temple visits, and family functions",
      "Full-day corporate meetings across HITEC City, Financial District & Banjara Hills",
      "Elderly hospital appointments and city sightseeing",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Swift (Hatchback)", capacity: "Up to 4 passengers • 1–2 bags", note: "Nimble city errands" },
      { category: "Maruti Suzuki Dzire (Sedan)", capacity: "Up to 4 passengers • 2–3 bags", note: "Everyday city & business travel" },
      { category: "Maruti Suzuki Vitara Brezza", capacity: "Up to 4–5 passengers • 2–3 bags", note: "Comfortable compact SUV for city visits" },
      { category: "Toyota Innova Crysta / Ertiga", capacity: "6–8 passengers • 3–4 bags", note: "Family outings & group shopping" },
    ],
    tripFlexibility: [
      "Start from home, hotel, office, or railway station",
      "Visit as many local stops as needed within your booking window",
    ],
    safetyAndConvenience: [
      "Verified local drivers experienced in city traffic and parking",
      "Clean, reliable vehicles kept ready at every stop",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Choose Hourly Package & Pickup",
        detail: "Select Hourly Rentals, choose your duration slab (4 Hrs, 8 Hrs, 12 Hrs, or Custom Hours), pickup location, date, and reporting time.",
      },
      {
        step: "02",
        title: "Select Vehicle Category",
        detail: "Pick Maruti Suzuki Swift, Dzire, Vitara Brezza, Toyota Innova Crysta, or Ertiga to fit your occasion.",
      },
      {
        step: "03",
        title: "Confirm Local Package",
        detail: "Review your hourly rental summary and confirm package availability on WhatsApp.",
      },
    ],
    bookingProcess: [
      "Select Hourly Rentals in the booking form and choose your Rental Package (4 Hrs / 8 Hrs / 12 Hrs / Custom Hours).",
      "Enter your Pickup Location, Date, Reporting Time, and any optional planned city stops.",
      "Review your summary and send the enquiry to confirm hourly package terms.",
    ],
    faqs: [
      {
        question: "Can I make multiple stops around the city on an hourly rental?",
        answer: "Yes, keeping the same cab across multiple stops is the primary benefit of Hourly Rentals.",
      },
      {
        question: "Can we book an Innova Crysta or Force Motors Urbania for wedding guests?",
        answer: "Yes, you can select Toyota Innova Crysta, Force Motors Urbania, 12-Seater Tempo Traveller, or Maruti Suzuki Dzire in Vehicle Preference and our team will confirm exact availability.",
      },
    ],
  },
  {
    slug: "round-trips",
    title: "Round Trips",
    shortTitle: "Round-Trip Taxi Services",
    tagline: "Go and return comfortably with the same dedicated vehicle and driver",
    shortDescription:
      "Seamless return journeys between Hyderabad, Yadadri, and outstation cities with your choice of wait-and-return or scheduled pickup.",
    image: "/images/fleet-crysta-temple.jpg",
    alt: "Toyota Innova Crysta outside a South Indian temple ready for round-trip family travel",
    bookingTab: "Outstation",
    defaultTripType: "Round Trip",
    whatIsService:
      "Round Trips cover your complete outbound and return journey in a single booking with the same dedicated vehicle and chauffeur. Whether it is a same-day Yadagirigutta darshan from Hyderabad or a weekend visit to another city, you never have to worry about finding a reliable ride back.",
    whyChoose: [
      "Same vehicle and familiar driver from start to finish",
      "Dedicated fields for departure date/time and return date/pickup time",
      "Flexible choice between keeping the vehicle waiting or scheduling return pickup",
      "Guaranteed return ride even from rural temple towns or late evenings",
    ],
    whatMakesEfficient: [
      "Upfront departure and return timeline eliminates return-trip delays",
      "Automatic trip duration tracking between departure and return dates",
      "Single booking and single transparent billing settlement",
    ],
    facilitiesProvided: [
      "Dedicated vehicle available for your entire round-trip window",
      "Ample boot space to leave non-essential bags safely while sightseeing or at darshan",
      "Air-conditioned comfort for both directions",
    ],
    customerBenefits: [
      "Zero stress searching for cabs late in the evening after darshan or events",
      "More economical and reliable than booking two separate last-minute taxis",
      "Ideal for elders, kids, and full-day family schedules",
    ],
    idealUseCases: [
      "Same-day Hyderabad ↔ Yadagirigutta + Swarnagiri family darshan",
      "Weekend family functions or temple visits in nearby Telangana districts",
      "Same-day Warangal / Ramappa / Nagarjuna Sagar excursions",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Swift (Hatchback)", capacity: "Up to 4 passengers • 1–2 bags", note: "Budget same-day return rides" },
      { category: "Maruti Suzuki Dzire (Sedan)", capacity: "Up to 4 passengers • 2–3 bags", note: "Most popular for same-day round trips" },
      { category: "Toyota Innova Crysta / Ertiga", capacity: "6–8 passengers • 3–4 bags", note: "Family round trips with luggage" },
      { category: "12-Seater Tempo Traveller", capacity: "12 passengers • Ample luggage", note: "Group return yatras" },
    ],
    tripFlexibility: [
      "Specify in the Round Trip tab whether you want the vehicle to wait on-site or return later",
      "Easily extend return pickup time by coordinating with your driver or desk",
    ],
    safetyAndConvenience: [
      "Consistent driver accountability throughout your outbound and return legs",
      "Vehicles inspected for safe return night driving when needed",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Select Round Trip Option",
        detail: "Choose Round Trip in the booking bar to unlock departure and return date/time fields.",
      },
      {
        step: "02",
        title: "Specify Wait or Return Preference",
        detail: "Pick whether the vehicle waits on-site or arranges a return pickup, and see trip duration.",
      },
      {
        step: "03",
        title: "Confirm & Travel Stress-Free",
        detail: "Validate your summary and confirm your round-trip booking with our WhatsApp team.",
      },
    ],
    bookingProcess: [
      "Switch to Round Trip in the booking system.",
      "Fill Pickup, Destination, Departure Date & Time, Return Date & Time, and Wait/Return option.",
      "Verify the booking summary and submit when ready.",
    ],
    faqs: [
      {
        question: "Can I select different dates for departure and return?",
        answer: "Yes! Round Trip lets you enter both your Departure Date/Time and Return Date/Pickup Time, showing your total trip duration automatically.",
      },
      {
        question: "Can we ask the driver to wait while we attend a wedding or darshan?",
        answer: "Yes—simply select 'Keep vehicle waiting during trip' under the Round Trip wait preference.",
      },
    ],
  },
  {
    slug: "multi-day-trips",
    title: "Multi-Day Trips",
    shortTitle: "Multi-Day Tours & Yatras",
    tagline: "Multi-destination road trips, pilgrimage loops & group charters over 2+ days",
    shortDescription:
      "Plan multi-stop trips across multiple cities or temples with dedicated multi-vehicle support and driver stay options.",
    image: "/images/fleet-tempo-12seater.jpg",
    alt: "12-Seater white and blue Tempo Traveller ready for group and multi-day trips",
    bookingTab: "Tour Packages",
    defaultTripType: "Multi-Day Trip",
    whatIsService:
      "Multi-Day Trips are built for journeys spanning two or more days across one or several destinations—such as Srisailam–Mahanandi, Vemulawada–Kondagattu–Kaleshwaram, Tirupati–Srikalahasti–Kanipakam, or Shirdi–Nashik–Trimbakeshwar. Customize multi-stop routes, number of vehicles, and driver stay arrangements all in one enquiry.",
    whyChoose: [
      "Supports multi-destination routes in a single continuous itinerary",
      "Option to request multiple vehicles when traveling in large extended families",
      "Dedicated driver stay / accommodation requirement selection",
      "Consistent driver and vehicle accompanying you across every stop",
    ],
    whatMakesEfficient: [
      "Automatic calculation of trip duration (days) from start and end dates",
      "Structured capture of route stops, vehicle count, and special requirements",
      "Experienced multi-day highway chauffeurs comfortable across state borders",
    ],
    facilitiesProvided: [
      "Comfortable reclining/family seating for consecutive days on the road",
      "Spacious luggage racks and under-seat/boot storage",
      "24/7 coordinator backup throughout all days of your tour",
    ],
    customerBenefits: [
      "Cover multiple sacred shrines or tourist cities without packing/unpacking at bus stands",
      "Tailored daily schedules designed around your elders and children",
      "Unified logistics even when booking 2+ cars or a Tempo Traveller + Mini Bus",
    ],
    idealUseCases: [
      "2–5 day South India temple circuits (Srisailam, Tirupati, Shirdi, Sabarimala)",
      "Multi-vehicle wedding convoys and corporate offsite retreats",
      "Family road trips combining hill stations, heritage forts, and coastal towns",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Dzire (Sedan)", capacity: "Up to 4 passengers • 2–3 bags", note: "2–3 day small family trips" },
      { category: "Toyota Innova Crysta / Ertiga", capacity: "6–8 passengers • 3–4 bags", note: "Top choice for comfortable multi-day family travel" },
      { category: "Force Motors Urbania & 12-Seater Tempo Traveller", capacity: "12-seater & luxury group seating • Overhead & rear space", note: "Group yatras & multi-day tours" },
      { category: "AC Tourist Mini Bus / Coach", capacity: "Large group seating on enquiry • Ample", note: "Community pilgrimages & big groups" },
    ],
    tripFlexibility: [
      "List multiple stops or cities in your travel route",
      "Choose multiple vehicles if your group needs 2+ cars",
      "Specify driver accommodation preference upfront",
    ],
    safetyAndConvenience: [
      "Pre-checked mechanical condition for long multi-state routes",
      "Experienced drivers familiar with inter-state permits, ghat roads, and night halts",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Choose Multi-Day Trip",
        detail: "Select Multi-Day Trip to access multi-stop route, start/end dates, vehicle count, and stay options.",
      },
      {
        step: "02",
        title: "Add Multiple Destinations & Group Needs",
        detail: "List all stops along your route, passenger count, number of vehicles, and driver stay preferences.",
      },
      {
        step: "03",
        title: "Confirm Multi-Day Plan",
        detail: "Check your complete summary and confirm availability and tariff terms on WhatsApp.",
      },
    ],
    bookingProcess: [
      "Select Multi-Day Trip in the booking form.",
      "Enter starting location, multi-destination route, start/end dates, number of vehicles, and stay notes.",
      "Validate and review your complete trip summary before sending.",
    ],
    faqs: [
      {
        question: "Can I include 3 or 4 different temples or cities in one Multi-Day booking?",
        answer: "Yes! Use the Destination / Travel Route field in Multi-Day mode to list every stop in sequence, or tap quick-add route chips.",
      },
      {
        question: "How is driver stay handled on multi-day trips?",
        answer: "You can choose right in the form whether driver allowance/bata covers driver stay or if accommodation is arranged on-site.",
      },
    ],
  },
  {
    slug: "local-cab-services",
    title: "Local Cab Services",
    shortTitle: "Local Cab Services",
    tagline: "Reliable point-to-point & errands cabs across Yadagirigutta and Hyderabad",
    shortDescription:
      "Comfortable rides around the city for errands, temple visits, family gatherings, and daily local travel.",
    image: "/images/fleet-brezza-front.jpg",
    alt: "Maruti Suzuki Vitara Brezza front view ready for local city rides",
    bookingTab: "Local Travel",
    defaultTripType: "One Way",
    whatIsService:
      "Our Local Cab Services give residents and visitors clean, punctual private cars for short local rides across Yadagirigutta, Bhuvanagiri, Uppal, Secunderabad, and Hyderabad—whether visiting relatives, attending functions, or traveling across town.",
    whyChoose: [
      "Clean, well-kept Hatchbacks, Sedans, SUVs & MUVs on demand",
      "Polite local drivers who know neighborhood lanes and shortcuts",
      "Available for single local drops or return errands",
    ],
    whatMakesEfficient: [
      "Quick pickup coordination across Yadadri & Hyderabad zones",
      "Auto-location detection helps pinpoint your pickup spot rapidly",
    ],
    facilitiesProvided: [
      "Comfortable AC cabin",
      "Clean seats & luggage space for daily bags",
      "Direct phone & WhatsApp support",
    ],
    customerBenefits: [
      "Dependable doorstep pickups without app cancellations",
      "Easy upgrade to SUVs or MUVs when traveling with elders",
    ],
    idealUseCases: [
      "Local Yadagirigutta town & railway station transfers",
      "Hyderabad family visits, shopping & local temple trips",
    ],
    availableVehicles: [
      { category: "Maruti Suzuki Swift (Hatchback)", capacity: "Up to 4 passengers • 1–2 bags", note: "Economical city rides" },
      { category: "Maruti Suzuki Dzire / Vitara Brezza", capacity: "Up to 4–5 passengers • 2–3 bags", note: "Extra legroom & boot space" },
      { category: "Toyota Innova Crysta / Ertiga", capacity: "6–8 passengers • 3–4 bags", note: "Family group rides" },
    ],
    tripFlexibility: [
      "Book One-Way local drops or switch to Round Trip / Hourly Rentals easily",
    ],
    safetyAndConvenience: [
      "Verified drivers familiar with local roads and traffic",
      "Clean, regularly serviced vehicles",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Set Pickup & Local Destination",
        detail: "Allow current location or type your pickup area and drop landmark.",
      },
      {
        step: "02",
        title: "Choose Date, Time & Vehicle",
        detail: "Select when you want to leave and the cab category you prefer.",
      },
      {
        step: "03",
        title: "Review & Confirm",
        detail: "Check your summary and confirm cab dispatch with our team.",
      },
    ],
    bookingProcess: [
      "Enter mandatory Pickup Location, Destination, Date, and Time.",
      "Review your summary and submit via WhatsApp if you wish to confirm.",
    ],
    faqs: [
      {
        question: "Do you provide local cabs inside Yadagirigutta and Bhongir?",
        answer: "Yes, we operate locally around Yadagirigutta, Bhuvanagiri, and across Hyderabad.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): DetailedService | undefined {
  return detailedServices.find((svc) => svc.slug === slug);
}
