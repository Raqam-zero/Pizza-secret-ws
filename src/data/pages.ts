export interface WhyChooseCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  signature: string;
  signatureWidth: number;
  signatureHeight: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type MenuCategory =
  | "Main Course"
  | "Starters"
  | "Seafood"
  | "Grill & BBQ"
  | "Pasta & Pizza"
  | "Desserts";

export interface MenuDish {
  id: string;
  title: string;
  badge: string;
  description: string;
  price: string;
  image: string;
  width: number;
  height: number;
  categories: MenuCategory[];
}

export interface EventPageItem {
  id: string;
  day: string;
  month: string;
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
}

export interface ContactCardItem {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: string;
  external?: boolean;
}

export const WHY_CHOOSE_CARDS: WhyChooseCard[] = [
  {
    id: "craft",
    title: "Authentic Culinary Craft",
    description:
      "Refined recipes and rich flavors crafted with premium ingredients.",
    icon: "/svg/icon-why-craft.svg",
  },
  {
    id: "atmosphere",
    title: "Premium Dining Atmosphere",
    description:
      "Elegant interiors and warm hospitality designed for memorable moments.",
    icon: "/svg/icon-why-atmosphere.svg",
  },
  {
    id: "ingredients",
    title: "Fresh & Finest Ingredients",
    description:
      "Carefully selected seasonal ingredients served with exceptional freshness.",
    icon: "/svg/icon-why-ingredients.svg",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "olivia-bennett",
    name: "Olivia Bennett",
    role: "Executive Chef",
    image: "/images/team-olivia.png",
    imageWidth: 1696,
    imageHeight: 1984,
    signature: "/svg/sig-olivia.svg",
    signatureWidth: 165,
    signatureHeight: 40,
  },
  {
    id: "sophia-carter",
    name: "Sophia Carter",
    role: "Culinary Director",
    image: "/images/team-sophia.jpg",
    imageWidth: 424,
    imageHeight: 636,
    // Note: reference places Ethan's signature SVG under Sophia Carter (flagged in DESIGN.md)
    signature: "/svg/sig-ethan-under-sophia.svg",
    signatureWidth: 147,
    signatureHeight: 40,
  },
  {
    id: "ethan-walker",
    name: "Ethan Walker",
    role: "Guest Experience Manager",
    image: "/images/team-ethan.jpg",
    imageWidth: 2731,
    imageHeight: 4096,
    // Note: reference places Sophia's signature SVG under Ethan Walker (flagged in DESIGN.md)
    signature: "/svg/sig-sophia-under-ethan.svg",
    signatureWidth: 134,
    signatureHeight: 40,
  },
];

// Answers preserved verbatim from reference (leftover Keri/Valoria/ALELIER placeholder copy, flagged in DESIGN.md)
export const ABOUT_FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Do I need a reservation?",
    answer:
      "Getting started on Keri is simple. Browse our curated listings using the search bar — filter by location, budget, property type, or number of bedrooms. Once you find a property that interests you, you can save it to your Wishlist.",
  },
  {
    id: "faq-2",
    question: "Do you offer vegetarian and vegan options?",
    answer:
      "Start by using the search bar to explore our listings. Filter by location like Valoria, price range, or property type. Save favorites to your Wishlist!",
  },
  {
    id: "faq-3",
    question: "Can I host private events or celebrations?",
    answer:
      "We offer a diverse range of properties, including apartments, houses, villas, and commercial spaces. Explore options in vibrant cities or peaceful countryside.",
  },
  {
    id: "faq-4",
    question: "Do you provide takeaway",
    answer:
      "ALELIER is available in multiple countries! Check our locations to see if we operate in your area. We're expanding to new markets regularly.",
  },
  {
    id: "faq-5",
    question: "Do you provide takeaway and delivery services?",
    answer:
      "Yes, you can easily schedule property viewings online. Simply select a property and choose a convenient time slot. Our agents are ready to assist you!",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  "Main Course",
  "Starters",
  "Seafood",
  "Grill & BBQ",
  "Pasta & Pizza",
  "Desserts",
];

// Exact category-to-dish mapping extracted from the live reference (including mismatches, flagged in DESIGN.md)
export const MENU_DISHES: MenuDish[] = [
  {
    id: "woodfire-margherita-pizza",
    title: "Woodfire Margherita Pizza",
    badge: "Bold & Fresh",
    description:
      "Classic wood-fired pizza with fresh mozzarella, basil leaves, and tomato sauce.",
    price: "$13.99",
    image: "/images/menu-margherita-pizza.png",
    width: 600,
    height: 390,
    categories: ["Main Course", "Desserts"],
  },
  {
    id: "signature-seafood-platter",
    title: "Signature Seafood Platter",
    badge: "Fresh & Crispy",
    description:
      "Fresh prawns, grilled fish, mussels, and calamari served with garlic butter sauce.",
    price: "$12.99",
    image: "/images/menu-seafood-platter.png",
    width: 600,
    height: 390,
    categories: ["Main Course", "Pasta & Pizza"],
  },
  {
    id: "spicy-chicken-burger",
    title: "Spicy Chicken Burger",
    badge: "Fresh & Tasty",
    description:
      "Loaded with crispy chicken, spicy sauce, cheddar cheese, and toasted brioche buns.",
    price: "$11.99",
    image: "/images/menu-spicy-chicken-burger.png",
    width: 600,
    height: 390,
    categories: ["Main Course", "Grill & BBQ"],
  },
  {
    id: "crispy-calamari-rings",
    title: "Crispy Calamari Rings",
    badge: "Hot & Crispy",
    description:
      "Golden fried calamari served with house-made lemon aioli and fresh herbs.",
    price: "$15.99",
    image: "/images/menu-calamari-rings.png",
    width: 600,
    height: 390,
    categories: ["Main Course", "Seafood"],
  },
  {
    id: "flame-grilled-steak",
    title: "Flame Grilled Steak",
    badge: "Bold & Fresh",
    description:
      "Juicy premium beef grilled to perfection and served with roasted seasonal vegetables.",
    price: "$19.99",
    image: "/images/menu-flame-steak.png",
    width: 600,
    height: 390,
    categories: ["Main Course", "Desserts"],
  },
  {
    id: "truffle-mushroom-pasta",
    title: "Truffle Mushroom Pasta",
    badge: "Chef's Special",
    description:
      "Creamy pasta tossed with garlic butter, parmesan, & fresh herbs for a rich savory taste.",
    price: "$49.99",
    image: "/images/menu-truffle-pasta.png",
    width: 600,
    height: 390,
    categories: ["Main Course", "Starters"],
  },
];

// All 4 cards display "05 / January" on /event in the reference
export const EVENT_PAGE_ITEMS: EventPageItem[] = [
  {
    id: "jazz-evenings",
    day: "05",
    month: "January",
    title: "Curated Flavors & Smooth Jazz Evenings",
    description:
      "An elevated dining experience where refined flavors meet the rhythm of smooth live jazz.",
    image: "/images/event-page-01-jazz.png",
    width: 2464,
    height: 1680,
  },
  {
    id: "signature-recipes",
    day: "05",
    month: "January",
    title: "Behind the Kitchen Our Signature Recipes",
    description:
      "Explore the techniques and passion behind the dishes and team our guests love most always.",
    image: "/images/event-page-02-recipes.png",
    width: 2464,
    height: 1680,
  },
  {
    id: "seafood-festival",
    day: "05",
    month: "January",
    title: "Summer Seafood Festival Begins",
    description:
      "Enjoy fresh seafood item, chef specials, and vibrant coastal flavours item and food this summer.",
    image: "/images/event-03-seafood-festival.png",
    width: 2464,
    height: 1680,
  },
  {
    id: "live-jazz-specials",
    day: "05",
    month: "January",
    title: "Live Jazz Night and Chef Specials",
    description:
      "Enjoy an evening of live music, signature dishes, and handcrafted drinks.",
    image: "/images/event-page-04-specials.png",
    width: 2464,
    height: 1680,
  },
];

export const CONTACT_OPENING_HOURS = [
  "Tue - Fri : 1:30PM - 12 PM",
  "Monday : Closed",
  "Sat - Sun : 11 AM - 12 PM",
  "Event : Always Open",
] as const;

export const CONTACT_CARDS: ContactCardItem[] = [
  {
    id: "email",
    label: "Email us",
    value: "INFO@UMAMI.COM",
    href: "mailto:INFO@UMAMI.COM",
    icon: "/svg/icon-contact-email.svg",
  },
  {
    id: "phone",
    label: "Phone us",
    value: "(00) 345 687 990",
    href: "tel:00345687990",
    icon: "/svg/icon-contact-phone.svg",
  },
  {
    id: "address",
    label: "Address",
    value: "94/A - NEW WAY, PARISH",
    href: "https://maps.google.com/?q=94/A+New+Way+Parish",
    icon: "/svg/icon-contact-address.svg",
    external: true,
  },
];
