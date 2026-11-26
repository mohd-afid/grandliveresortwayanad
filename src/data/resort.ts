export interface RoomCategory {
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string[];
  priceLabel: string;
  priceNumeric: string;
  occupancy: string;
  bedType: string;
  unitsAvailable: string;
  heroImage: string;
  cardImage: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  amenities: string[];
  highlights: string[];
}

export interface NearbyPlace {
  id: string;
  name: string;
  category: string;
  distance: string;
  driveTimeNote: string;
  description: string;
  mapsUrl: string;
  image: string;
  imageAlt: string;
  isFeaturedFromProject?: boolean;
}

export const RESORT_INFO = {
  name: "GrandLivet Resort",
  fullName: "GrandLivet Resort Wayanad",
  parentCompany: "DREAMS HOLIDAYS GROUP",
  category: "3-Star Boutique Mountain Resort",
  baseUrl: "https://grandlivetresortwayanad.com",
  tagline: "Discover Your Next Luxurious Escape in Wayanad",
  shortAddress: "Settukunnu Road, Vythiri, Wayanad, Kerala 673575",
  fullAddress:
    "6 Mail, Settukunnu, Dam Road, Valiyapara, Vengapally, Vythiri, Wayanad, Kerala 673575, India",
  phonePrimary: "+91 82819 68888",
  phonePrimaryHref: "tel:+918281968888",
  phoneSecondary: "+91 97479 68888",
  phoneSecondaryHref: "tel:+919747968888",
  whatsappNumber: "918281968888",
  email: "Grandlivetresorts@gmail.com",
  emailHref: "mailto:Grandlivetresorts@gmail.com",
  instagramHandle: "@grandlivetresortwayanad",
  instagramUrl: "https://www.instagram.com/grandlivetresortwayanad",
  googleShareUrl: "https://share.google/3qOlnfwNUox7v4aXz",
  googleMapsUrl: "https://maps.app.goo.gl/bdJtHpJTLMcP4GcP6?g_st=iw",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=JX9W%2B27X+GrandLivet+Resort,+Vengapally,+Kerala+673575&output=embed",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  rating: "4.6",
  totalRoomsSummary: "8 Boutique Rooms (4 Studio Villas & 4 Suite Rooms)",
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello GrandLivet Resort Wayanad, I would like to inquire about room availability and booking.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${RESORT_INFO.whatsappNumber}?text=${text}`;
}

export const RESORT_AMENITIES: string[] = [
  "Infinity Swimming Pool",
  "Luxury King Size Bed",
  "Complimentary Wi-Fi",
  "24 Hours Hot Water",
  "In-House Restaurant",
  "3-Star Amenities",
  "Premium Air Conditioned Rooms",
  "Car Parking",
  "Tea & Coffee Maker in Rooms",
  "Kids Play Area",
  "All Rooms With Mountain View Balcony",
  "Seasonal Monsoon Waterfalls",
  "Complimentary Buffet Breakfast",
  "Check-In Time @ 2:00 PM",
  "Check-Out Time @ 11:00 AM",
];

export const CORE_SERVICES = [
  {
    title: "Infinity Swimming Pool",
    description:
      "Unwind beside serene mountain greenery in our outdoor infinity pool with a dedicated kids pool space.",
  },
  {
    title: "Complimentary Wi-Fi",
    description:
      "Stay effortlessly connected across villas, suites, and common lounge spaces throughout your stay.",
  },
  {
    title: "In-House Restaurant",
    description:
      "Start every morning with complimentary buffet breakfast and enjoy curated Kerala and multi-cuisine meals.",
  },
  {
    title: "Mountain View Balconies",
    description:
      "Every villa and suite features a private balcony opening to Wayanad’s misty hills and tranquil valleys.",
  },
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    slug: "premium-single-studio-villa",
    name: "Premium Single Studio Villa",
    shortName: "Single Studio Villa",
    badge: "4 Villas Available",
    tagline:
      "An intimate, private studio villa with mountain view balcony and luxury king-size comforts.",
    shortDescription:
      "Elegant, fully furnished studio villa designed for privacy and comfort with scenic mountain views.",
    fullDescription: [
      "Crafted for couples, honeymooners, and solo travellers seeking quiet luxury in Vythiri, the Premium Single Studio Villa blends warm interiors with uninterrupted Wayanad mountain vistas.",
      "Each studio villa features a plush king-size bed, relaxed seating corner, tea and coffee setup, modern air conditioning, 24-hour hot water, and a private balcony where cool mountain breezes greet you every morning.",
      "Guests enjoy full access to the infinity swimming pool, in-house restaurant, complimentary buffet breakfast, high-speed Wi-Fi, and secure on-site parking.",
    ],
    priceLabel: "From ₹6,999 / night",
    priceNumeric: "6999",
    occupancy: "2 Adults (Max 3 Guests)",
    bedType: "Luxury King Size Bed",
    unitsAvailable: "4 Studio Villas",
    heroImage: "/images/villa/interior.jpeg",
    cardImage: "/images/villa/suit.jpeg",
    gallery: [
      {
        src: "/images/villa/bed.jpeg",
        alt: "Premium Single Studio Villa king size bed with warm lighting",
        caption: "King Size Luxury Bed",
      },
      {
        src: "/images/villa/interior.jpeg",
        alt: "Premium Single Studio Villa refined interior view",
        caption: "Elegant Villa Interior",
      },
      {
        src: "/images/villa/interior2.jpeg",
        alt: "Premium Single Studio Villa relaxed seating space",
        caption: "Relaxed Seating Space",
      },
      {
        src: "/images/villa/view.jpeg",
        alt: "Wayanad mountain view from villa balcony",
        caption: "Mountain View Balcony",
      },
      {
        src: "/images/villa/suit.jpeg",
        alt: "GrandLivet Resort villa exterior and suite overview",
        caption: "Private Villa Retreat",
      },
    ],
    amenities: [
      "Private mountain view balcony",
      "Luxury king size bed with crisp linens",
      "Infinity swimming pool access",
      "Complimentary buffet breakfast",
      "Premium air conditioning",
      "Complimentary Wi-Fi & smart TV",
      "Tea & coffee maker with welcome tray",
      "24 hours hot water & bath amenities",
    ],
    highlights: [
      "Ideal for couples & serene solo retreats",
      "Check-In: 2:00 PM | Check-Out: 11:00 AM",
      "Direct access to poolside & garden spaces",
    ],
  },
  {
    slug: "premium-suite-rooms",
    name: "Premium Suite Rooms",
    shortName: "Premium Suite Rooms",
    badge: "4 Suites Available",
    tagline:
      "Spacious mountain-facing suites with dedicated lounge seating, luxury bath, and private balcony.",
    shortDescription:
      "Spacious suites with generous lounge areas, private balconies, and thoughtful 3-star resort comforts.",
    fullDescription: [
      "Designed for families, small groups, and executive travellers who appreciate extra room to unwind, our Premium Suite Rooms combine spacious living quarters with refined craftsmanship.",
      "Inside each suite, you will find a luxurious king-size bed, an inviting lounge space for morning coffee or evening conversations, modern bathroom fittings with 24-hour hot water, and a private balcony overlooking the Wayanad hills.",
      "Your stay includes complimentary buffet breakfast, full infinity swimming pool access, kids play area privileges, high-speed Wi-Fi, and personalized concierge assistance for local sightseeing.",
    ],
    priceLabel: "From ₹6,999 / night",
    priceNumeric: "6999",
    occupancy: "2–4 Guests (Family Friendly)",
    bedType: "Large King Size Bed + Lounge Seating",
    unitsAvailable: "4 Suite Rooms",
    heroImage: "/images/suite/interior1.jpeg",
    cardImage: "/images/suite/view.jpeg",
    gallery: [
      {
        src: "/images/suite/interior.jpeg",
        alt: "Premium Suite Room bright interior and bedding",
        caption: "Stylish Suite Interior",
      },
      {
        src: "/images/suite/interior1.jpeg",
        alt: "Premium Suite Room spacious lounge and seating area",
        caption: "Dedicated Lounge Space",
      },
      {
        src: "/images/suite/view.jpeg",
        alt: "Sweeping Wayanad hills view from suite balcony",
        caption: "Mountain View Balcony",
      },
      {
        src: "/images/suite/washroom.jpeg",
        alt: "Modern luxury washroom in Premium Suite Room",
        caption: "Luxury Washroom",
      },
      {
        src: "/images/suite/staircase.jpeg",
        alt: "Architectural staircase and entry at GrandLivet Resort",
        caption: "Suite Architectural Entry",
      },
    ],
    amenities: [
      "Expansive suite layout with lounge space",
      "Private mountain view balcony",
      "Luxury king size bed",
      "Modern washroom with 24h hot water",
      "Infinity swimming pool & kids play area",
      "Complimentary buffet breakfast",
      "Premium air conditioning & Wi-Fi",
      "Tea & coffee maker in room",
    ],
    highlights: [
      "Ideal for families & longer Wayanad getaways",
      "Check-In: 2:00 PM | Check-Out: 11:00 AM",
      "Dedicated seating & workspace comfort",
    ],
  },
  {
    slug: "family-duplex-suite",
    name: "Family Duplex Suite",
    shortName: "Family Duplex Suite",
    badge: "Family & Group Stay",
    tagline:
      "Elevated duplex-style suite configuration crafted for families and small groups seeking privacy and space.",
    shortDescription:
      "Multi-zone suite experience featuring spacious lounging, executive staircase entry, and panoramic hill views.",
    fullDescription: [
      "Tailored for families and close-knit groups travelling together to Wayanad, the Family Duplex Suite pairs GrandLivet Resort’s executive staircase entry and expansive common living spaces with serene mountain balcony views.",
      "Guests enjoy generous room to gather, unwind after sightseeing around Banasura Sagar Dam and Vythiri, and wake up refreshed to complimentary buffet breakfast in our in-house restaurant.",
      "Equipped with air conditioning, high-speed Wi-Fi, tea and coffee facilities, 24-hour hot water, and full access to the infinity swimming pool and kids play area, it offers effortless comfort for memorable group getaways.",
    ],
    priceLabel: "From ₹6,999 / night",
    priceNumeric: "6999",
    occupancy: "Up to 4 Guests (Contact for Custom Tariff)",
    bedType: "King Size Bed + Family Lounge",
    unitsAvailable: "Select Boutique Configuration",
    heroImage: "/images/common/interior2.jpeg",
    cardImage: "/images/suite/staircase.jpeg",
    gallery: [
      {
        src: "/images/common/interior2.jpeg",
        alt: "GrandLivet Resort spacious suite interior and furnishings",
        caption: "Spacious Living Quarters",
      },
      {
        src: "/images/suite/staircase.jpeg",
        alt: "Duplex staircase and executive suite entry",
        caption: "Executive Duplex Entry",
      },
      {
        src: "/images/suite/interior1.jpeg",
        alt: "Family lounge seating space in suite",
        caption: "Family Lounge & Seating",
      },
      {
        src: "/images/suite/view.jpeg",
        alt: "Scenic Wayanad valley view from balcony",
        caption: "Panoramic Balcony View",
      },
      {
        src: "/images/suite/washroom.jpeg",
        alt: "Spacious modern bathroom with hot water",
        caption: "En-Suite Modern Bath",
      },
    ],
    amenities: [
      "Executive duplex entry & spacious lounge",
      "Mountain view private balcony",
      "Infinity swimming pool & kids play area",
      "Complimentary buffet breakfast",
      "Premium air conditioning & Wi-Fi",
      "Tea & coffee maker with welcome tray",
      "24 hours hot water",
      "On-site car parking & restaurant dining",
    ],
    highlights: [
      "Best suited for families & group celebrations",
      "Check-In: 2:00 PM | Check-Out: 11:00 AM",
      "Custom family tariff available via WhatsApp",
    ],
  },
];

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    id: "banasura-sagar-dam",
    name: "Boating in Banasura Reservoir (Banasura Sagar Dam)",
    category: "Dam & Boating",
    distance: "Approx. 7 km",
    driveTimeNote: "Padinjarathara, Wayanad 673575",
    description:
      "Explore India’s largest earthen dam surrounded by mist-draped Western Ghats peaks. Enjoy speed boating, pedal boating, and scenic reservoir walks just a short drive from GrandLivet Resort.",
    mapsUrl: "https://maps.app.goo.gl/4irnvcdTNNWwZyWL9?g_st=iw",
    image: "/images/nearby/banasura-sagar-dam.jpg",
    imageAlt: "Banasura Sagar Dam reservoir and mountain islands in Wayanad",
    isFeaturedFromProject: true,
  },
  {
    id: "banasuramala-meenmutty-waterfalls",
    name: "Banasuramala Meenmutty Waterfalls",
    category: "Waterfalls & Nature",
    distance: "Approx. 10 km",
    driveTimeNote: "Padinjarathara, Wayanad 673575",
    description:
      "A breathtaking cascade tucked into lush forest slopes near Banasura hills. Ideal for morning nature walks, photography, and refreshing mountain air—especially vibrant during and after the monsoon.",
    mapsUrl: "https://maps.app.goo.gl/UficgArGQvZWfT6m9?g_st=iw",
    image: "/images/nearby/banasuramala-meenmutty-waterfalls.jpg",
    imageAlt: "Meenmutty Waterfalls cascading down rocky cliffs in Wayanad",
    isFeaturedFromProject: true,
  },
  {
    id: "karlad-lake",
    name: "Karlad Lake",
    category: "Adventure & Lake",
    distance: "Approx. 4 km",
    driveTimeNote: "Thariyode / Vythiri Area, Wayanad",
    description:
      "One of Wayanad’s serene freshwater lakes offering kayaking, zip-lining, bamboo rafting, and peaceful lakeside trails—located minutes away from the resort along Dam Road.",
    mapsUrl: "https://maps.google.com/maps?q=Karlad+Lake+Wayanad+Kerala",
    image: "/images/nearby/karlad-lake.jpg",
    imageAlt: "Karlad Lake surrounded by lush Wayanad greenery",
  },
  {
    id: "pookode-lake",
    name: "Pookode Lake",
    category: "Freshwater Lake",
    distance: "Approx. 14.6 km",
    driveTimeNote: "Vythiri, Wayanad",
    description:
      "A picturesque natural freshwater lake nestled inside evergreen forestland near Vythiri, featuring shaded walking paths, boating, and cool highland weather throughout the day.",
    mapsUrl: "https://maps.google.com/maps?q=Pookode+Lake+Vythiri+Wayanad",
    image: "/images/nearby/pookode-lake.jpg",
    imageAlt: "Pedal boats and forested hills at Pookode Lake in Vythiri, Wayanad",
  },
  {
    id: "lakkidi-view-point",
    name: "Lakkidi View Point",
    category: "Mountain Viewpoint",
    distance: "Approx. 18.4 km",
    driveTimeNote: "Gateway of Wayanad, Vythiri",
    description:
      "Known as the gateway to Wayanad, Lakkidi View Point offers dramatic cliffside panoramas over the winding Thamarassery ghat road, mist-filled valleys, and golden sunsets.",
    mapsUrl: "https://maps.google.com/maps?q=Lakkidi+View+Point+Wayanad",
    image: "/images/nearby/lakkidi-view-point.jpg",
    imageAlt: "Misty valley and winding ghat road seen from Lakkidi View Point, Wayanad",
  },
];

export const RESORT_GALLERY = [
  {
    src: "/images/villa/suit.jpeg",
    alt: "GrandLivet Resort Wayanad villa exterior and greenery",
    label: "Resort Grounds",
  },
  {
    src: "/images/villa/bed.jpeg",
    alt: "Luxury king-size bed inside Studio Villa",
    label: "Studio Villa Bedroom",
  },
  {
    src: "/images/suite/interior.jpeg",
    alt: "Premium Suite interior with warm ambient lighting",
    label: "Suite Living Interior",
  },
  {
    src: "/images/suite/interior1.jpeg",
    alt: "Lounge and seating space inside Premium Suite",
    label: "Suite Lounge Area",
  },
  {
    src: "/images/villa/view.jpeg",
    alt: "Scenic Wayanad hills from private balcony",
    label: "Mountain View Balcony",
  },
  {
    src: "/images/suite/washroom.jpeg",
    alt: "Modern luxury washroom at GrandLivet Resort",
    label: "Luxury Bath Suite",
  },
  {
    src: "/images/common/interior2.jpeg",
    alt: "Executive suite furnishings and seating",
    label: "Executive Suite Space",
  },
  {
    src: "/images/suite/staircase.jpeg",
    alt: "Duplex staircase and suite entrance",
    label: "Duplex Suite Entry",
  },
];
