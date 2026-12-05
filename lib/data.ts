import {
  Brand,
  Category,
  GalleryItem,
  Product,
  SiteSettings,
  Testimonial,
} from "@/lib/types";

export const siteSettings: SiteSettings = {
  companyName: "Ocean Lighting Solutions",
  tagline: "Premium Lighting & Bathware - Negombo, Sri Lanka",
  address: "591, Chilaw Road, Kattuwa, Negombo, Sri Lanka",
  email: "oceanlighting303@gmail.com",
  website: "www.oceanlighting.lk",
  telephone: "0314 300 657",
  mobile: "077 9 900 657",
  whatsapp: "94779900657",
  businessHours: {
    weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
    saturday: "Saturday: 8:00 AM - 4:00 PM",
    sunday: "Sunday: Closed",
  },
  socialMedia: {
    facebook: "https://facebook.com/oceanlighting",
    instagram: "https://instagram.com/oceanlighting",
    youtube: "",
  },
  heroTitle: "Illuminate & Elevate Your Spaces",
  heroSubtitle:
    "Sri Lanka's trusted destination for premium LED lighting, electrical items, and luxury bathware.",
  aboutText: "",
  metaDescription:
    "Ocean Lighting Solutions - Premium LED lighting, electrical items, and luxury bathware in Negombo, Sri Lanka. Visit our showroom at 591, Chilaw Road, Kattuwa.",
};

export const brands: Brand[] = [
  {
    id: "1",
    name: "Philips LED",
    logo: "/images/brands/philips.svg",
    website: "https://www.philips.com",
    sortOrder: 1,
    sort_order: 1,
  },
  {
    id: "2",
    name: "Osram",
    logo: "/images/brands/osram.svg",
    website: "https://www.osram.com",
    sortOrder: 2,
    sort_order: 2,
  },
  {
    id: "3",
    name: "Schneider Electric",
    logo: "/images/brands/schneider.svg",
    website: "https://www.se.com",
    sortOrder: 3,
    sort_order: 3,
  },
  {
    id: "4",
    name: "Kohler Bathware",
    logo: "/images/brands/kohler.svg",
    website: "https://www.kohler.com",
    sortOrder: 4,
    sort_order: 4,
  },
  {
    id: "5",
    name: "Grohe",
    logo: "/images/brands/grohe.svg",
    website: "https://www.grohe.com",
    sortOrder: 5,
    sort_order: 5,
  },
  {
    id: "6",
    name: "TOTO",
    logo: "/images/brands/toto.svg",
    website: "https://www.toto.com",
    sortOrder: 6,
    sort_order: 6,
  },
];

export const categories: Category[] = [
  {
    id: "1",
    name: "Indoor Lighting",
    slug: "indoor-lighting",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Premium indoor LED chandeliers, pendant lights, and ambient fixtures.",
    icon: "🏮",
    image:
      "https://i.pinimg.com/736x/39/5b/70/395b7075ac0acd930699fd2506bfad7f.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "2",
    name: "Outdoor Lighting",
    slug: "outdoor-lighting",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Weatherproof LED floodlights, bollards, garden lights, and wall sconces.",
    icon: "🏡",
    image:
      "https://i.pinimg.com/736x/0a/8f/2c/0a8f2c8eead96f5845ef3a81eba8df4a.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "3",
    name: "Commercial Lighting",
    slug: "commercial-lighting",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "High-efficiency office panel lights, track lights, and industrial high bays.",
    icon: "🏬",
    image:
      "https://i.pinimg.com/1200x/5c/d7/d5/5cd7d599540490f2e036eaeeaa020f66.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "4",
    name: "LED Bulbs",
    slug: "led-bulbs",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Energy saving LED bulbs, smart bulbs, filament bulbs, and decorative lamps.",
    icon: "💡",
    image:
      "https://i.pinimg.com/1200x/ba/34/b5/ba34b5b99c030542c2295a2b1a68579d.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "5",
    name: "LED Tube Lights",
    slug: "led-tube-lights",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "T8 and T5 LED tube lights for linear illumination and ceiling troffers.",
    icon: "💫",
    image:
      "https://i.pinimg.com/1200x/c2/46/58/c24658d53adb6a66bc4ed1ba7fd978a7.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "6",
    name: "LED Ceiling Lights",
    slug: "led-ceiling-lights",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Flush mount ceiling lights, recessed downlights, and decorative ceiling panels.",
    icon: "🌟",
    image:
      "https://i.pinimg.com/1200x/d0/55/9b/d0559b61a3bb73b11dd1986aa95447f0.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "7",
    name: "LED Strip Lighting",
    slug: "led-strip-lighting",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Flexible COB and RGB LED strip lights for cove and accent lighting.",
    icon: "🌈",
    image:
      "https://i.pinimg.com/1200x/77/b3/51/77b35129cca60937114fe512b7ec7035.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "8",
    name: "LED Mirror Lights",
    slug: "led-mirror-lights",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Vanity mirror front lights, anti-fog illuminated LED mirrors, and wall bars.",
    icon: "🪞",
    image:
      "https://i.pinimg.com/736x/63/ff/bd/63ffbdb5300aaa34aefc68d7cbb40f14.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "9",
    name: "LED Step Lights",
    slug: "led-step-lights",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Recessed wall and staircase LED step lights for safe pathway lighting.",
    icon: "🪜",
    image:
      "https://i.pinimg.com/736x/42/b0/d4/42b0d4d3d843e5cedeef9cf72e84f278.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "10",
    name: "Electrical Items",
    slug: "electrical-items",
    mainCategory: "lighting",
    main_category: "lighting",
    description:
      "Switches, sockets, MCB distribution boards, wire conduits, and accessories.",
    icon: "🔌",
    image:
      "https://i.pinimg.com/736x/02/7b/91/027b919d0bdaf61731fc40ba212fdd99.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "11",
    name: "Toilets (WC)",
    slug: "toilets-wc",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Water closets, wall-hung toilets, rimless one-piece WC suites, and bidets.",
    icon: "🚽",
    image:
      "https://i.pinimg.com/1200x/28/3b/d0/283bd0d15ba8c0df36db2ea169c0ee64.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "12",
    name: "Wash Basins",
    slug: "wash-basins",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Countertop ceramic basins, pedestal sinks, wall-hung basins, and art basins.",
    icon: "🚿",
    image:
      "https://i.pinimg.com/736x/05/d0/ad/05d0ade479e3f339e1588a7bd80719e9.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "13",
    name: "Faucets & Mixers",
    slug: "faucets-mixers",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Brass basin mixers, wall-mounted taps, bath fillers, and thermostatic valves.",
    icon: "🚰",
    image:
      "https://i.pinimg.com/1200x/f5/78/d8/f578d82b8f02adbc1748012300f9cbc6.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "14",
    name: "Showers",
    slug: "showers",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Rain shower heads, concealed shower mixers, hand shower sets, and massage columns.",
    icon: "🛁",
    image:
      "https://i.pinimg.com/736x/c7/6c/86/c76c86cad43351ccc6ba66b897cd0c59.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "15",
    name: "Bathroom Accessories",
    slug: "bathroom-accessories",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Towel bars, soap dispensers, glass shelves, robe hooks, and paper holders.",
    icon: "🧴",
    image:
      "https://i.pinimg.com/1200x/71/40/cf/7140cf4c69913404287928eb7f11bbc6.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "16",
    name: "Bathroom Mirrors",
    slug: "bathroom-mirrors",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Smart touch LED mirrors, demister mirrors, framed vanity mirrors, and cabinets.",
    icon: "🪟",
    image:
      "https://i.pinimg.com/736x/73/4e/d6/734ed66811fba487394af3d328c27e7c.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "17",
    name: "Vanity Units",
    slug: "vanity-units",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Plywood and PVC waterproof bathroom vanity cabinets with ceramic basins.",
    icon: "🗄️",
    image:
      "https://i.pinimg.com/1200x/06/e5/e7/06e5e725cf270e2e01303251e1e2c8a7.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "18",
    name: "Kitchen Sinks & Faucets",
    slug: "kitchen-sinks-faucets",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Stainless steel double bowl sinks, pull-out kitchen spray faucets, and drains.",
    icon: "🍳",
    image:
      "https://i.pinimg.com/1200x/94/99/f4/9499f48860a907c7d16e85bc3e5413dc.jpg",
    productCount: 1,
    product_count: 1,
  },
  {
    id: "19",
    name: "Plumbing Accessories",
    slug: "plumbing-accessories",
    mainCategory: "bathware",
    main_category: "bathware",
    description:
      "Brass angle valves, bottle traps, pop-up waste couplings, and flex hoses.",
    icon: "🔧",
    image:
      "https://i.pinimg.com/736x/4e/05/0c/4e050c50f2852c698f7390023ea9058c.jpg",
    productCount: 1,
    product_count: 1,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Luxury Modern LED Chandelier",
    slug: "luxury-modern-led-chandelier",
    category: "indoor-lighting",
    subcategory: "indoor-lighting",
    modelNumber: "OLS-CH-60W-001",
    model_number: "OLS-CH-60W-001",
    description:
      "Premium architectural LED chandelier designed for living rooms, dining spaces, and hotel lobbies.",
    shortDescription:
      "Modern architectural LED chandelier with dimmable warm white illumination.",
    short_description:
      "Modern architectural LED chandelier with dimmable warm white illumination.",
    images: [
      "https://i.pinimg.com/736x/6b/63/04/6b63047b2ac39a7500fb211ef06fb240.jpg",
    ],
    specifications: {
      Wattage: "60W",
      "Color Temperature": "3000K Warm White",
      Material: "Brushed Brass & Acrylic",
      Warranty: "3 Years",
    },
    features: [
      "Energy Efficient LED",
      "Dimmable Driver Included",
      "Adjustable Hanging Cable",
      "Modern Minimalist Design",
    ],
    isFeatured: true,
    isNew: true,
    badge: "Best Seller",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "2",
    name: "Heavy Duty Outdoor LED Floodlight",
    slug: "heavy-duty-outdoor-led-floodlight",
    category: "outdoor-lighting",
    subcategory: "outdoor-lighting",
    modelNumber: "OLS-FL-100W-002",
    model_number: "OLS-FL-100W-002",
    description:
      "IP66 waterproof die-cast aluminum LED floodlight for building facades, gardens, and security.",
    shortDescription:
      "IP66 weatherproof outdoor LED floodlight with high lumen output.",
    short_description:
      "IP66 weatherproof outdoor LED floodlight with high lumen output.",
    images: [
      "https://i.pinimg.com/1200x/34/dc/bb/34dcbbc9c9bd81e7660a59ad38504d1f.jpg",
    ],
    specifications: {
      Wattage: "100W",
      "IP Rating": "IP66 Waterproof",
      "Lumen Output": "11,000 LM",
      Warranty: "2 Years",
    },
    features: [
      "Die-cast Aluminum Body",
      "Tempered Glass Lens",
      "Surge Protection Built-in",
      "Wide Beam Angle",
    ],
    isFeatured: true,
    isNew: false,
    badge: "Outdoor",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "3",
    name: "Commercial Recessed LED Panel Light 60x60",
    slug: "commercial-recessed-led-panel-light-60x60",
    category: "commercial-lighting",
    subcategory: "commercial-lighting",
    modelNumber: "OLS-PL-40W-003",
    model_number: "OLS-PL-40W-003",
    description:
      "Ultra-slim 600x600mm LED ceiling panel for modern offices, hospitals, and retail environments.",
    shortDescription:
      "Slim 60x60cm LED office panel light providing flicker-free illumination.",
    short_description:
      "Slim 60x60cm LED office panel light providing flicker-free illumination.",
    images: [
      "https://i.pinimg.com/736x/81/01/ff/8101ff73af03a71b47d3fb06114b6dc4.jpg",
    ],
    specifications: {
      Size: "600x600mm",
      Wattage: "40W",
      "Color Temperature": "6500K Cool Daylight",
      "Flicker Free": "Yes",
    },
    features: [
      "Flicker-free Constant Current Driver",
      "Even Light Distribution",
      "Low Glare UGR<19",
      "50,000 Hours Lifespan",
    ],
    isFeatured: false,
    isNew: false,
    badge: "Commercial",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "4",
    name: "Premium E27 LED Bulb 12W",
    slug: "premium-e27-led-bulb-12w",
    category: "led-bulbs",
    subcategory: "led-bulbs",
    modelNumber: "OLS-BB-12W-004",
    model_number: "OLS-BB-12W-004",
    description:
      "High efficacy E27 screw base LED bulb replacing 100W incandescent lamps.",
    shortDescription:
      "Energy saving 12W E27 LED bulb with instant full brightness.",
    short_description:
      "Energy saving 12W E27 LED bulb with instant full brightness.",
    images: [
      "https://i.pinimg.com/1200x/67/1b/76/671b76a0d98e20790b72799d9b2cd3de.jpg",
    ],
    specifications: {
      Base: "E27 Screw",
      Wattage: "12W",
      Equivalent: "100W Incandescent",
      Voltage: "220-240V",
    },
    features: [
      "Instant On Without Delay",
      "85% Energy Saving",
      "Over-voltage Protection",
      "High Color Rendering index",
    ],
    isFeatured: false,
    isNew: true,
    badge: "Eco Friendly",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "5",
    name: "Industrial T8 LED Tube Light 4ft",
    slug: "industrial-t8-led-tube-light-4ft",
    category: "led-tube-lights",
    subcategory: "led-tube-lights",
    modelNumber: "OLS-TB-18W-005",
    model_number: "OLS-TB-18W-005",
    description:
      "Single-ended powered T8 LED glass tube replacing traditional fluorescent tubes.",
    shortDescription:
      "High lumen 4ft T8 LED tube light for commercial and industrial fixtures.",
    short_description:
      "High lumen 4ft T8 LED tube light for commercial and industrial fixtures.",
    images: [
      "https://i.pinimg.com/736x/4d/96/4e/4d964e21bcd8d9a575df9297d0219b96.jpg",
    ],
    specifications: {
      Length: "1200mm (4ft)",
      Wattage: "18W",
      "Lumen Output": "2,100 LM",
      "Tube Type": "T8 Glass",
    },
    features: [
      "No Starter or Ballast Required",
      "Shatterproof Safety Coating",
      "High Efficiency 115 LM/W",
    ],
    isFeatured: false,
    isNew: false,
    badge: "",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "6",
    name: "Ultra Slim Flush Mount LED Ceiling Light",
    slug: "ultra-slim-flush-mount-led-ceiling-light",
    category: "led-ceiling-lights",
    subcategory: "led-ceiling-lights",
    modelNumber: "OLS-CL-24W-006",
    model_number: "OLS-CL-24W-006",
    description:
      "Modern round surface mount ceiling light for bedrooms, hallways, and living areas.",
    shortDescription:
      "Sleek round LED ceiling fixture with uniform edge-lit diffusion.",
    short_description:
      "Sleek round LED ceiling fixture with uniform edge-lit diffusion.",
    images: [
      "https://i.pinimg.com/1200x/40/1e/f3/401ef31ebe4df8222287fb0b1e166c6b.jpg",
    ],
    specifications: {
      Diameter: "300mm",
      Wattage: "24W",
      "Color Temperature": "4000K Natural White",
    },
    features: [
      "Dustproof Sealed Structure",
      "Easy Twist-Lock Installation",
      "Slim 25mm Profile",
    ],
    isFeatured: true,
    isNew: false,
    badge: "Popular",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "7",
    name: "COB High Density Flexible LED Strip Light 24V",
    slug: "cob-high-density-flexible-led-strip-light-24v",
    category: "led-strip-lighting",
    subcategory: "led-strip-lighting",
    modelNumber: "OLS-ST-10W-007",
    model_number: "OLS-ST-10W-007",
    description:
      "Continuous dotless COB LED tape light for cove lighting, cabinets, and architectural accents.",
    shortDescription:
      "Dot-free 24V COB LED strip light with uniform linear light output.",
    short_description:
      "Dot-free 24V COB LED strip light with uniform linear light output.",
    images: [
      "https://i.pinimg.com/1200x/43/39/06/433906952795a92e3b0e00e63518d523.jpg",
    ],
    specifications: {
      Voltage: "24V DC",
      "LEDs per Meter": "480 LEDs",
      "PCB Width": "8mm",
      "Wattage/m": "10W/m",
    },
    features: [
      "No Spotting or Dark Areas",
      "Cuttable Every 50mm",
      "3M Adhesive Backing",
    ],
    isFeatured: false,
    isNew: true,
    badge: "New Arrival",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "8",
    name: "Modern LED Vanity Mirror Light Bar",
    slug: "modern-led-vanity-mirror-light-bar",
    category: "led-mirror-lights",
    subcategory: "led-mirror-lights",
    modelNumber: "OLS-ML-14W-008",
    model_number: "OLS-ML-14W-008",
    description:
      "Wall mounted chrome finished LED light fixture for bathroom mirrors and dressing tables.",
    shortDescription:
      "Contemporary IP44 bathroom mirror front LED light bar.",
    short_description:
      "Contemporary IP44 bathroom mirror front LED light bar.",
    images: [
      "https://i.pinimg.com/736x/cd/e3/ec/cde3ecfc0f6e319d4d223999d6c40959.jpg",
    ],
    specifications: {
      Finish: "Polished Chrome",
      "IP Rating": "IP44",
      Wattage: "14W",
      Length: "600mm",
    },
    features: [
      "IP44 Splashproof Rating",
      "Anti-glare Frosted Diffuser",
      "Solid Stainless Steel Base",
    ],
    isFeatured: false,
    isNew: false,
    badge: "",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "9",
    name: "Recessed Outdoor Staircase LED Step Light",
    slug: "recessed-outdoor-staircase-led-step-light",
    category: "led-step-lights",
    subcategory: "led-step-lights",
    modelNumber: "OLS-SL-3W-009",
    model_number: "OLS-SL-3W-009",
    description:
      "Low profile recessed footlight for indoor and outdoor stair treads and perimeter walls.",
    shortDescription:
      "Compact 3W recessed LED step light for safe walkway illumination.",
    short_description:
      "Compact 3W recessed LED step light for safe walkway illumination.",
    images: [
      "https://i.pinimg.com/1200x/c0/9c/08/c09c08f281f42aeff89aecce7eab94e7.jpg",
    ],
    specifications: {
      Wattage: "3W",
      "IP Rating": "IP65 Waterproof",
      Cutout: "80x80mm",
      Material: "Aluminum",
    },
    features: [
      "Glareshield Louver Plate",
      "Embedded Backbox Included",
      "Long Life CREE LED Chip",
    ],
    isFeatured: false,
    isNew: false,
    badge: "",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "10",
    name: "Modular 2-Gang 1-Way Switch Panel",
    slug: "modular-2-gang-1-way-switch-panel",
    category: "electrical-items",
    subcategory: "electrical-items",
    modelNumber: "OLS-SW-16A-010",
    model_number: "OLS-SW-16A-010",
    description:
      "Sleek tempered glass plate electrical wall switch with indicator light.",
    shortDescription:
      "Luxury 2-gang electrical switch panel with durable brass terminals.",
    short_description:
      "Luxury 2-gang electrical switch panel with durable brass terminals.",
    images: [
      "https://i.pinimg.com/1200x/02/4e/a1/024ea1c8555529df8b6299458579e439.jpg",
    ],
    specifications: {
      "Rated Current": "16A",
      Voltage: "250V",
      Material: "Fire Retardant Polycarbonate",
      Warranty: "5 Years",
    },
    features: [
      "Silver Alloy Contact Points",
      "Child Safety Shutter",
      "Sleek Modern Plate",
    ],
    isFeatured: false,
    isNew: false,
    badge: "",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "11",
    name: "Tornado Rimless One-Piece Flushing WC Toilet",
    slug: "tornado-rimless-one-piece-flushing-wc-toilet",
    category: "toilets-wc",
    subcategory: "toilets-wc",
    modelNumber: "OLS-WC-300S-011",
    model_number: "OLS-WC-300S-011",
    description:
      "Modern ceramic rimless WC suite with dual tornado flush technology and soft-close seat.",
    shortDescription:
      "Luxury one-piece rimless ceramic toilet with water-saving dual flush.",
    short_description:
      "Luxury one-piece rimless ceramic toilet with water-saving dual flush.",
    images: [
      "https://i.pinimg.com/1200x/96/79/12/96791244a1d88b607b3fc538aefd5439.jpg",
    ],
    specifications: {
      "Rough-in": "300mm S-Trap",
      "Flush Volume": "3.5L / 5L Dual Flush",
      "Seat Cover": "UF Soft Close",
    },
    features: [
      "Rimless Hygienic Bowl Design",
      "Tornado Flush Technology",
      "Nano Self-Cleaning Glaze",
      "Soft Close Seat Included",
    ],
    isFeatured: true,
    isNew: true,
    badge: "Top Rated",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "12",
    name: "Countertop Luxury Ceramic Art Wash Basin",
    slug: "countertop-luxury-ceramic-art-wash-basin",
    category: "wash-basins",
    subcategory: "wash-basins",
    modelNumber: "OLS-BS-5038-012",
    model_number: "OLS-BS-5038-012",
    description:
      "Handcrafted oval vessel sink in matte white ceramic glaze for modern vanity countertops.",
    shortDescription:
      "Elegant oval countertop vessel basin with scratch resistant ceramic finish.",
    short_description:
      "Elegant oval countertop vessel basin with scratch resistant ceramic finish.",
    images: [
      "https://i.pinimg.com/1200x/86/f2/29/86f229bdc14a084334b9ddde4c4bf00d.jpg",
    ],
    specifications: {
      Dimensions: "500x380x140mm",
      Mounting: "Countertop Vessel",
      Color: "Matte White",
    },
    features: [
      "High Temperature Vitrified Porcelain",
      "Smooth Stain Resistant Glaze",
      "Standard 45mm Waste Hole",
    ],
    isFeatured: true,
    isNew: false,
    badge: "Luxury",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "13",
    name: "Tall Monobloc Brass Basin Mixer Faucet",
    slug: "tall-monobloc-brass-basin-mixer-faucet",
    category: "faucets-mixers",
    subcategory: "faucets-mixers",
    modelNumber: "OLS-FM-BG-013",
    model_number: "OLS-FM-BG-013",
    description:
      "Contemporary single lever tall basin tap designed for countertop vessel sinks.",
    shortDescription:
      "Solid brass tall basin mixer faucet in brushed gold finish.",
    short_description:
      "Solid brass tall basin mixer faucet in brushed gold finish.",
    images: [
      "https://i.pinimg.com/1200x/9c/49/19/9c4919944f1d5b29d56301c30257d113.jpg",
    ],
    specifications: {
      Material: "H59 Solid Brass",
      Finish: "Brushed Gold",
      Cartridge: "Sedal Ceramic Disk",
    },
    features: [
      "Swiss Neoperl Honeycomb Aerator",
      "High Quality Ceramic Disc Cartridge",
      "Hot & Cold Flexible Hoses Included",
    ],
    isFeatured: true,
    isNew: false,
    badge: "Hot Selling",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "14",
    name: "Thermostatic Rain Shower Column System",
    slug: "thermostatic-rain-shower-column-system",
    category: "showers",
    subcategory: "showers",
    modelNumber: "OLS-SH-250T-014",
    model_number: "OLS-SH-250T-014",
    description:
      "Luxury thermostatic shower column featuring 10-inch overhead rain shower and handheld sprayer.",
    shortDescription:
      "Complete thermostatic shower column set with anti-scald temperature control.",
    short_description:
      "Complete thermostatic shower column set with anti-scald temperature control.",
    images: [
      "https://i.pinimg.com/1200x/d1/08/1f/d1081f485310d4bbb3ce4b02adfd4c88.jpg",
    ],
    specifications: {
      "Head Size": "250x250mm (10 inch)",
      "Thermostatic Lock": "38°C Safety Button",
      "Valve Material": "Solid Brass",
    },
    features: [
      "38°C Safety Anti-Scald Valve",
      "Silicone Easy-Clean Nozzles",
      "Adjustable Height Slide Bar",
    ],
    isFeatured: true,
    isNew: true,
    badge: "Premium",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "15",
    name: "5-Piece Stainless Steel Bathroom Accessory Set",
    slug: "5-piece-stainless-steel-bathroom-accessory-set",
    category: "bathroom-accessories",
    subcategory: "bathroom-accessories",
    modelNumber: "OLS-BA-5PC-015",
    model_number: "OLS-BA-5PC-015",
    description:
      "Includes towel bar, toilet paper holder, robe hook, soap dish, and towel ring.",
    shortDescription:
      "Complete 5-piece bathroom accessory set in matte black stainless steel.",
    short_description:
      "Complete 5-piece bathroom accessory set in matte black stainless steel.",
    images: [
      "https://i.pinimg.com/736x/b9/9e/71/b99e71c74b29c3f0b3dbe74442f0efa7.jpg",
    ],
    specifications: {
      Material: "SUS304 Stainless Steel",
      Finish: "Matte Black",
      Installation: "Concealed Screw Mount",
    },
    features: [
      "Rust & Corrosion Resistant SUS304",
      "Concealed Mounting Hardware Included",
      "Durable Electroplated Finish",
    ],
    isFeatured: false,
    isNew: false,
    badge: "",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "16",
    name: "Smart Touch Screen LED Anti-Fog Bathroom Mirror",
    slug: "smart-touch-screen-led-anti-fog-bathroom-mirror",
    category: "bathroom-mirrors",
    subcategory: "bathroom-mirrors",
    modelNumber: "OLS-MR-8060-016",
    model_number: "OLS-MR-8060-016",
    description:
      "Frameless illuminated bathroom mirror with built-in demister pad and touch sensor button.",
    shortDescription:
      "Smart LED bathroom mirror with integrated anti-fog heating pad.",
    short_description:
      "Smart LED bathroom mirror with integrated anti-fog heating pad.",
    images: [
      "https://i.pinimg.com/1200x/d9/cf/44/d9cf44e6e9969229f1b4bad860a0f35b.jpg",
    ],
    specifications: {
      Dimensions: "800x600mm",
      "Light Color": "Dimmable 3000K-6000K",
      Glass: "5mm Copper-Free Silver Mirror",
    },
    features: [
      "Built-in Heating Demister Pad",
      "Touch Control Dimmer Switch",
      "Explosion-Proof Safety Membrane",
    ],
    isFeatured: true,
    isNew: false,
    badge: "Smart Tech",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "17",
    name: "Wall-Hung Waterproof Vanity Cabinet Unit",
    slug: "wall-hung-waterproof-vanity-cabinet-unit",
    category: "vanity-units",
    subcategory: "vanity-units",
    modelNumber: "OLS-VU-750P-017",
    model_number: "OLS-VU-750P-017",
    description:
      "75cm floating vanity cabinet in dark walnut texture with integrated ceramic sink basin.",
    shortDescription:
      "Floating waterproof PVC vanity unit with soft-closing drawers and ceramic sink.",
    short_description:
      "Floating waterproof PVC vanity unit with soft-closing drawers and ceramic sink.",
    images: [
      "https://i.pinimg.com/1200x/d7/60/ef/d760ef02dbe0b4cad2bb66ae3e1e0ab6.jpg",
    ],
    specifications: {
      "Cabinet Size": "750x460x500mm",
      Material: "100% Waterproof PVC",
      Basin: "Integrated Seamless Ceramic",
    },
    features: [
      "100% Waterproof PVC Construction",
      "DTC Soft Close Drawer Slides",
      "Spacious Storage Compartment",
    ],
    isFeatured: false,
    isNew: true,
    badge: "New",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "18",
    name: "Handmade Stainless Steel Double Bowl Kitchen Sink",
    slug: "handmade-stainless-steel-double-bowl-kitchen-sink",
    category: "kitchen-sinks-faucets",
    subcategory: "kitchen-sinks-faucets",
    modelNumber: "OLS-KS-8245-018",
    model_number: "OLS-KS-8245-018",
    description:
      "Heavy duty 1.2mm SUS304 handmade double bowl kitchen sink with sound dampening pads.",
    shortDescription:
      "Undermount / Topmount SUS304 double bowl kitchen sink with drain strainer basket.",
    short_description:
      "Undermount / Topmount SUS304 double bowl kitchen sink with drain strainer basket.",
    images: [
      "https://i.pinimg.com/1200x/c5/e2/ae/c5e2ae73936afddfaf05441168f86f41.jpg",
    ],
    specifications: {
      "Steel Gauge": "1.2mm Thickness (18 Gauge)",
      "Overall Size": "820x450x220mm",
      Material: "Grade 304 Stainless Steel",
    },
    features: [
      "Acoustic Sound Dampening Pads",
      "Protective Undercoating Prevents Condensation",
      "Includes Stainless Steel Waste Strainer",
    ],
    isFeatured: false,
    isNew: false,
    badge: "",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
  {
    id: "19",
    name: "Solid Brass Pop-Up Drain Waste Coupling",
    slug: "solid-brass-pop-up-drain-waste-coupling",
    category: "plumbing-accessories",
    subcategory: "plumbing-accessories",
    modelNumber: "OLS-PW-125-019",
    model_number: "OLS-PW-125-019",
    description:
      "Universal 1-1/4 inch pop up drain assembly with overflow slot for ceramic wash basins.",
    shortDescription:
      "Heavy duty brass pop-up waste coupling with silicone sealing gaskets.",
    short_description:
      "Heavy duty brass pop-up waste coupling with silicone sealing gaskets.",
    images: [
      "https://i.pinimg.com/1200x/9c/07/6a/9c076a3b6dfef93de6c9570053178336.jpg",
    ],
    specifications: {
      Connection: "G 1-1/4 Standard",
      Material: "Solid Brass Body",
      Type: "With Overflow",
    },
    features: [
      "Brass Spring Mechanism",
      "Leak-free Silicone Gaskets",
      "Tarnish Resistant Chrome Plating",
    ],
    isFeatured: false,
    isNew: false,
    badge: "",
    createdAt: "2026-08-27T05:14:48.000Z",
    updatedAt: "2026-08-28T04:19:23.000Z",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dilshan Fernando",
    role: "Architect",
    company: "Studio Forma",
    content:
      "Ocean Lighting Solutions provided outstanding architectural LED fixtures for our hotel project in Galle. High quality and excellent customer service!",
    rating: 5,
    avatar: "/images/avatars/user1.jpg",
  },
  {
    id: "2",
    name: "Nirosha Perera",
    role: "Home Owner",
    company: "Negombo",
    content:
      "Bought all our bathroom sanitaryware and LED ceiling lights from Ocean Lighting. The team in Negombo showroom was super helpful and prices were very fair.",
    rating: 5,
    avatar: "/images/avatars/user2.jpg",
  },
  {
    id: "3",
    name: "Kasun Jayawardena",
    role: "Interior Designer",
    company: "Col 03",
    content:
      "Their LED strip lights and thermostatic shower columns are top tier. I regularly recommend Ocean Lighting to my residential clients.",
    rating: 5,
    avatar: "/images/avatars/user3.jpg",
  },
];

export const galleryItems: GalleryItem[] = [];

export const projects: any[] = [];

export function getProductBySlug(slug: string): Product | null {
  const product = products.find((p) => p.slug === slug || p.id === slug);
  if (!product) return null;

  const effectiveParentId = product.parentId || product.id;
  const family = products.filter(
    (p) => (p.parentId || p.parent_id) === effectiveParentId || p.id === effectiveParentId
  );

  return {
    ...product,
    variants: family.length > 0 ? family : [product],
    parent: family.find((v) => v.id === String(effectiveParentId)) || null,
  };
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
