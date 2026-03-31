export interface Artisan {
  id: number;
  name: string;
  service: string;
  location: string;
  phone: string;
  whatsapp: string;
  shortBio: string;
  fullBio: string;
  featured: boolean;
  profileImage: string;
  coverImage: string;
  galleryImages: string[];
}

export const services = [
  "All",
  "Barber",
  "Tailor",
  "POS Agent",
  "Plumber",
  "Electrician",
  "Hair Stylist",
  "Mechanic",
] as const;

export const locations = [
  "All",
  "Yaba",
  "Surulere",
  "Lekki",
  "Ikeja",
  "Ajah",
  "Ikorodu",
  "Owerri",
] as const;

export const artisans: Artisan[] = [
  {
    id: 1,
    name: "Bright Cuts",
    service: "Barber",
    location: "Yaba",
    phone: "08123456789",
    whatsapp: "https://wa.me/2348123456789?text=Hello%20I%20saw%20your%20barbing%20service%20on%20SwiftHands",
    shortBio: "Clean fades and modern styles. Professional barber with 5+ years experience.",
    fullBio: "Professional barber with over 5 years experience in modern and classic cuts. I specialize in skin fades, low cuts, and beard grooming. My shop is equipped with state-of-the-art tools and I use premium products for the best results. Home service available within Yaba and surrounding areas. Book your appointment today and experience the Bright Cuts difference!",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 2,
    name: "Ade Tailoring",
    service: "Tailor",
    location: "Surulere",
    phone: "08098765432",
    whatsapp: "https://wa.me/2348098765432?text=Hello%20I%20saw%20your%20tailoring%20service%20on%20SwiftHands",
    shortBio: "Custom suits, traditional wear, and alterations. Precision stitching guaranteed.",
    fullBio: "Ade Tailoring has been serving Lagos for over 8 years. We specialize in bespoke suits, traditional Nigerian attire (agbada, senator wears, ankara styles), and professional alterations. Our team of skilled tailors ensures every stitch is perfect. We use high-quality fabrics and offer consultations to help you choose the best style for any occasion. Same-day alterations available for urgent needs.",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1593032465175-d529cb1e790e?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 3,
    name: "Chika POS Services",
    service: "POS Agent",
    location: "Lekki",
    phone: "07034567890",
    whatsapp: "https://wa.me/2347034567890?text=Hello%20I%20saw%20your%20POS%20service%20on%20SwiftHands",
    shortBio: "Fast withdrawals, transfers, and bill payments. Reliable 24/7 service.",
    fullBio: "Chika POS Services offers reliable financial transactions in Lekki and surrounding areas. We provide cash withdrawals, money transfers, airtime purchase, data subscription, cable TV subscription, and electricity bill payments. Our POS terminal is always operational with minimal downtime. We offer competitive rates and fast service. Open 7 days a week from 7 AM to 10 PM.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 4,
    name: "Emeka Plumbing",
    service: "Plumber",
    location: "Ikeja",
    phone: "08145678901",
    whatsapp: "https://wa.me/2348145678901?text=Hello%20I%20saw%20your%20plumbing%20service%20on%20SwiftHands",
    shortBio: "Emergency repairs, installations, and maintenance. Available 24/7.",
    fullBio: "Emeka Plumbing Solutions provides comprehensive plumbing services across Ikeja and Lagos mainland. We handle everything from minor leak repairs to complete bathroom installations. Our services include pipe repairs, toilet repairs, water heater installation, drainage clearing, and plumbing maintenance. We use quality materials and offer warranty on all our work. Emergency services available round the clock.",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 5,
    name: "Tolu Electricals",
    service: "Electrician",
    location: "Ajah",
    phone: "08023456789",
    whatsapp: "https://wa.me/2348023456789?text=Hello%20I%20saw%20your%20electrical%20service%20on%20SwiftHands",
    shortBio: "House wiring, repairs, and inverter installations. Licensed professional.",
    fullBio: "Tolu Electricals is a licensed electrical contractor serving Ajah and Lekki areas. We specialize in residential and commercial electrical installations, repairs, and maintenance. Our services include house wiring, electrical fault finding, inverter and solar installation, generator repairs, and electrical appliance installation. Safety is our priority - all work meets Nigerian electrical standards.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 6,
    name: "Miracle Sunday",
    service: "Hair Stylist",
    location: "Owerri",
    phone: "08131890163",
    whatsapp: "https://wa.me/2348131890163?text=Hello%20I%20saw%20your%20hair%20styling%20service%20on%20SwiftHands",
    shortBio: "Box braids, cornrows, wigs, and natural hair care. Just a one call away.",
    fullBio: "Mimi Essence is your go-to hair stylist in Owerri for all types of braiding and hair care services. We specialize in box braids, knotless braids, cornrows, Ghana weaving, wig installation, and natural hair treatments. We use quality hair extensions and products that promote healthy hair growth. Our salon is clean and comfortable, and we also offer good service for you. Book now for a beautiful new look!",
    featured: true,
    profileImage: "https://res.cloudinary.com/dchx8lhox/image/upload/v1774963406/IMG-20260304-WA0133_re6rdr.jpg",
    coverImage: "https://res.cloudinary.com/dchx8lhox/image/upload/v1774963602/file_0000000075a0720a9baa15272bb69302_g0j7xh.png",
    galleryImages: [
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 7,
    name: "Musa Auto Works",
    service: "Mechanic",
    location: "Ikorodu",
    phone: "08178901234",
    whatsapp: "https://wa.me/2348178901234?text=Hello%20I%20saw%20your%20mechanic%20service%20on%20SwiftHands",
    shortBio: "General repairs, servicing, and diagnostics. All car brands welcome.",
    fullBio: "Musa Auto Works is a full-service auto repair shop in Ikorodu. We service all vehicle makes and models, offering engine repairs, brake services, suspension work, electrical diagnostics, air conditioning repair, and routine maintenance. Our experienced mechanics use modern diagnostic tools to quickly identify and fix problems. We use genuine spare parts and offer competitive pricing. Your car is in safe hands with us.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1530041539828-114de669390e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 8,
    name: "Kunle Classic Cuts",
    service: "Barber",
    location: "Lekki",
    phone: "08056789012",
    whatsapp: "https://wa.me/2348056789012?text=Hello%20I%20saw%20your%20barbing%20service%20on%20SwiftHands",
    shortBio: "Premium barbing experience with hot towel treatment and massage.",
    fullBio: "Kunle Classic Cuts offers a premium barbing experience in the heart of Lekki. Our services include precision haircuts, beard sculpting, hot towel treatments, and relaxing head massages. We use imported products and maintain the highest hygiene standards. The shop features a comfortable lounge area with complimentary drinks. Appointment recommended but walk-ins welcome. Experience barbing at its finest!",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 9,
    name: "Amaka Fashion House",
    service: "Tailor",
    location: "Ikeja",
    phone: "07089012345",
    whatsapp: "https://wa.me/2347089012345?text=Hello%20I%20saw%20your%20tailoring%20service%20on%20SwiftHands",
    shortBio: "Bridal wear, aso-ebi, and corporate outfits. Fast turnaround time.",
    fullBio: "Amaka Fashion House is a leading fashion design studio in Ikeja, specializing in bridal wear, aso-ebi designs, and corporate outfits. With over 10 years of experience, we create stunning pieces that make you stand out. We offer personalized consultations, fabric sourcing, and fittings to ensure perfect results. Our team can handle bulk orders for weddings and events. Rush orders accepted with advance notice.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1593032465175-d529cb1e790e?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 10,
    name: "Femi POS & More",
    service: "POS Agent",
    location: "Surulere",
    phone: "08101234567",
    whatsapp: "https://wa.me/2348101234567?text=Hello%20I%20saw%20your%20POS%20service%20on%20SwiftHands",
    shortBio: "Cash withdrawal, transfers, and utility payments. Zero network downtime.",
    fullBio: "Femi POS & More is your reliable financial service partner in Surulere. We offer instant cash withdrawals, bank transfers, airtime and data top-up, cable TV subscription, electricity bill payment, and exam pin vending. Our terminal has excellent network connectivity ensuring smooth transactions every time. We operate extended hours to serve you better. Friendly service and accurate transactions guaranteed.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 11,
    name: "Olu Pipe Masters",
    service: "Plumber",
    location: "Lekki",
    phone: "08034567890",
    whatsapp: "https://wa.me/2348034567890?text=Hello%20I%20saw%20your%20plumbing%20service%20on%20SwiftHands",
    shortBio: "Bathroom fittings, kitchen plumbing, and leak detection experts.",
    fullBio: "Olu Pipe Masters is a trusted plumbing service provider in Lekki Phase 1 and surrounding areas. We specialize in bathroom and kitchen installations, leak detection and repair, water pump installation, and drainage solutions. Our team is experienced in both residential and commercial plumbing projects. We respond quickly to emergency calls and provide lasting solutions. Free estimates provided for all jobs.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 12,
    name: "Ibrahim Power Solutions",
    service: "Electrician",
    location: "Ikorodu",
    phone: "07067890123",
    whatsapp: "https://wa.me/2347067890123?text=Hello%20I%20saw%20your%20electrical%20service%20on%20SwiftHands",
    shortBio: "Solar installation, generator repairs, and electrical maintenance.",
    fullBio: "Ibrahim Power Solutions provides comprehensive electrical services in Ikorodu and beyond. We specialize in solar power installation, inverter systems, generator repairs and maintenance, and general electrical work. Our certified electricians ensure all installations meet safety standards. We also sell quality electrical materials and offer maintenance contracts for commercial clients. Power your home or business with us!",
    featured: true,
    profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 13,
    name: "Chioma Glam Studio",
    service: "Hair Stylist",
    location: "Surulere",
    phone: "08123456780",
    whatsapp: "https://wa.me/2348123456780?text=Hello%20I%20saw%20your%20hair%20styling%20service%20on%20SwiftHands",
    shortBio: "Locs, twists, silk press, and hair coloring. Professional hair care.",
    fullBio: "Chioma Glam Studio is a modern hair salon in Surulere offering a wide range of hair services. We specialize in dreadlocks maintenance, two-strand twists, silk press, hair coloring, and treatments. Our stylists stay updated with the latest trends and techniques. We use premium products that nourish and protect your hair. The salon provides a relaxing atmosphere with great music and complimentary refreshments.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 14,
    name: "Tunde Motors",
    service: "Mechanic",
    location: "Yaba",
    phone: "08090123456",
    whatsapp: "https://wa.me/2348090123456?text=Hello%20I%20saw%20your%20mechanic%20service%20on%20SwiftHands",
    shortBio: "Toyota and Honda specialist. Engine overhaul and transmission repairs.",
    fullBio: "Tunde Motors is a specialized auto repair workshop in Yaba, focusing on Toyota and Honda vehicles. We offer engine overhaul, transmission repairs, brake services, suspension work, and computer diagnostics. Our lead mechanic has 15+ years of experience with Japanese vehicles. We source genuine parts directly and offer warranty on repairs. Free vehicle inspection and estimate provided.",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 15,
    name: " Shade's Touch",
    service: "Hair Stylist",
    location: "Ajah",
    phone: "07045678901",
    whatsapp: "https://wa.me/2347045678901?text=Hello%20I%20saw%20your%20hair%20styling%20service%20on%20SwiftHands",
    shortBio: "Wig making, installation, and styling. Transform your look instantly.",
    fullBio: "Shade's Touch is a premium hair studio in Ajah specializing in wig making, installation, and styling. We create custom wigs from scratch using quality human hair, offer professional wig installation services, and provide styling options from sleek straight to bouncy curls. We also sell ready-made wigs and offer maintenance services. Let us help you achieve your dream hair look!",
    featured: false,
    profileImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&h=400&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=400&fit=crop",
    ],
  },
];

export const getFeaturedArtisans = () => artisans.filter((a) => a.featured);

export const getArtisanById = (id: number) => artisans.find((a) => a.id === id);

export const filterArtisans = (service: string, location: string, searchQuery: string) => {
  return artisans.filter((artisan) => {
    const matchesService = service === "All" || artisan.service === service;
    const matchesLocation = location === "All" || artisan.location === location;
    const matchesSearch =
      searchQuery === "" ||
      artisan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artisan.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artisan.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesService && matchesLocation && matchesSearch;
  });
};
