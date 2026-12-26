export interface SignatureItem {
  id: string;
  name: string;
  price: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface LovedDish {
  id: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  source: string;
  portrait: string;
  width: number;
  height: number;
}

export interface GalleryCard {
  id: string;
  image: string;
  alt: string;
  intrinsicWidth: number;
  intrinsicHeight: number;
  desktopWidth: number;
  desktopHeight: number;
  tabletWidth: number;
  tabletHeight: number;
  mobileWidth: number;
  mobileHeight: number;
  rotation: number;
}

export interface EventItem {
  id: string;
  day: string;
  month: string;
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export const MENU_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#signature" },
  { label: "Event", href: "#events" },
  { label: "Reservation", href: "#reservation" },
  { label: "Contact", href: "#footer" },
] as const;

export const INTRO_OVALS = [
  {
    id: "burger-bite",
    src: "/images/intro-oval-burger-bite.png",
    width: 930,
    height: 1110,
    alt: "Guest enjoying a fresh grilled burger",
  },
  {
    id: "pizza-share",
    src: "/images/intro-oval-pizza-share.jpg",
    width: 4096,
    height: 2731,
    alt: "Friends sharing wood-fired pepperoni pizza and hot dogs",
  },
  {
    id: "fries-share",
    src: "/images/intro-oval-fries-share.jpg",
    width: 4096,
    height: 2731,
    alt: "Hands sharing crispy fries and fried chicken tenders",
  },
] as const;

export const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    id: "herb-roasted-bruger",
    // Template spelling preserved verbatim and flagged in DESIGN.md
    name: "Herb Roasted bruger",
    price: "$28",
    image: "/images/signature-herb-roasted-burger.png",
    width: 2240,
    height: 2580,
    alt: "Herb Roasted burger platter with crispy sides",
  },
  {
    id: "firewood-pepperoni-pizza",
    name: "Firewood Pepperoni Pizza",
    price: "$21",
    image: "/images/signature-pepperoni-pizza.jpg",
    width: 1920,
    height: 2562,
    alt: "Firewood Pepperoni Pizza freshly baked",
  },
  {
    id: "steak-and-fries",
    name: "Steak & Fries",
    price: "$35",
    image: "/images/signature-steak-fries.jpg",
    width: 1920,
    height: 1280,
    alt: "Char-grilled steak served with golden fries",
  },
  {
    id: "crispy-calamari",
    name: "Crispy Calamari",
    price: "$16",
    image: "/images/signature-crispy-calamari.jpg",
    width: 1920,
    height: 1440,
    alt: "Golden crispy calamari rings with dipping sauce",
  },
  {
    id: "vanilla-cheesecake",
    name: "Vanilla Cheesecake",
    price: "$11",
    image: "/images/signature-vanilla-cheesecake.jpg",
    width: 1920,
    height: 2880,
    alt: "Creamy vanilla cheesecake slice",
  },
];

export const MOST_LOVED_DISHES: LovedDish[] = [
  {
    id: "truffle-beef-burger",
    title: "Truffle Beef Burger",
    badge: "Signature Dish",
    description: "Juicy grilled beef, cheddar cheese & truffle sauce burger",
    image: "/images/dish-truffle-beef-burger.png",
    width: 1176,
    height: 900,
    alt: "Truffle Beef Burger with cheddar cheese",
  },
  {
    id: "french-fry",
    title: "French Fry",
    badge: "Golden Crunch",
    description:
      "Golden, crispy fries lightly salted and served with our house dip",
    image: "/images/dish-french-fry.png",
    width: 1176,
    height: 900,
    alt: "Golden crispy French fries with ketchup drizzle",
  },
  {
    id: "crispy-fried-chicken",
    title: "Crispy Fried Chicken",
    badge: "Hot & Spicy",
    description: "Golden crispy chicken served with house special dip",
    image: "/images/dish-crispy-fried-chicken.png",
    width: 1176,
    height: 900,
    alt: "Hot and spicy crispy fried chicken",
  },
  {
    id: "classic-beef-burger",
    title: "Classic Beef Burger",
    badge: "Customer Favorite",
    description:
      "Char-grilled beef patty with lettuce, tomato, and melted cheddar",
    image: "/images/dish-classic-beef-burger.png",
    width: 1176,
    height: 900,
    alt: "Classic char-grilled beef burger on sesame bun",
  },
  {
    id: "spicy-chicken-pizza",
    title: "Spicy Chicken Pizza",
    badge: "Wood Fired",
    description:
      "Wood-fired pizza topped with spicy chicken, peppers, and mozzarella",
    image: "/images/dish-spicy-chicken-pizza.png",
    width: 1176,
    height: 900,
    alt: "Wood-fired spicy chicken pizza slice",
  },
  {
    id: "creamy-alfredo-pasta",
    title: "Creamy Alfredo Pasta",
    badge: "Chef's Pick",
    description:
      "Silky alfredo pasta tossed with parmesan, garlic, and fresh herbs",
    image: "/images/dish-creamy-alfredo-pasta.png",
    width: 1176,
    height: 900,
    alt: "Creamy Alfredo pasta with parmesan and herbs",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "sarah-mitchell",
    quote:
      "The food was absolutely amazing and the service made us feel right at home. One of the best dining experiences we’ve had.",
    name: "Sarah Mitchell",
    source: "Review from Google",
    portrait: "/images/testimonial-sarah.jpg",
    width: 3456,
    height: 5184,
  },
  {
    id: "james-whitaker",
    quote:
      "Every dish was full of flavour and beautifully plated. The cosy atmosphere made our anniversary dinner truly unforgettable.",
    name: "James Whitaker",
    source: "Review from TripAdvisor",
    portrait: "/images/testimonial-james.jpg",
    width: 2731,
    height: 4096,
  },
  {
    id: "amelia-rodriguez",
    quote:
      "From the warm welcome to the last bite of dessert, everything was perfect. We're already planning our next visit with friends.",
    name: "Amelia Rodriguez",
    source: "Review from Yelp",
    portrait: "/images/testimonial-amelia.jpg",
    width: 4096,
    height: 2731,
  },
];

export const GALLERY_CARDS: GalleryCard[] = [
  {
    id: "sunglasses-burger",
    image: "/images/gallery-01-sunglasses-burger.jpg",
    alt: "Smiling guest with sunglasses holding crispy chicken burger and fries",
    intrinsicWidth: 2730,
    intrinsicHeight: 4096,
    desktopWidth: 460,
    desktopHeight: 580,
    tabletWidth: 440,
    tabletHeight: 520,
    mobileWidth: 320,
    mobileHeight: 400,
    rotation: -10.44,
  },
  {
    id: "diner-drink",
    image: "/images/testimonial-james.jpg",
    alt: "Happy guest sipping a drink with burger meal at diner table",
    intrinsicWidth: 2731,
    intrinsicHeight: 4096,
    desktopWidth: 400,
    desktopHeight: 490,
    tabletWidth: 380,
    tabletHeight: 440,
    mobileWidth: 300,
    mobileHeight: 360,
    rotation: 15.49,
  },
  {
    id: "red-sweater-bite",
    image: "/images/gallery-03-red-sweater-bite.jpg",
    alt: "Guest in red sweater biting into gourmet sandwich with fries",
    intrinsicWidth: 2730,
    intrinsicHeight: 4096,
    desktopWidth: 460,
    desktopHeight: 583,
    tabletWidth: 440,
    tabletHeight: 520,
    mobileWidth: 360,
    mobileHeight: 403,
    rotation: -15,
  },
  {
    id: "fries-tenders",
    image: "/images/gallery-04-fries-tenders.png",
    alt: "Overhead shot of golden fries, crispy chicken tenders, and dipping sauce",
    intrinsicWidth: 1056,
    intrinsicHeight: 1326,
    desktopWidth: 352,
    desktopHeight: 442,
    tabletWidth: 312,
    tabletHeight: 392,
    mobileWidth: 290,
    mobileHeight: 320,
    rotation: 7.18,
  },
];

export const EVENTS: EventItem[] = [
  {
    id: "jazz-evenings",
    day: "10",
    month: "June",
    title: "Curated Flavors & Smooth Jazz Evenings",
    description:
      "An elevated dining experience where refined flavors meet the rhythm of smooth live jazz.",
    image: "/images/event-01-jazz-evening.jpg",
    width: 4096,
    height: 2731,
    alt: "Couple laughing and enjoying pizza over dinner",
  },
  {
    id: "signature-recipes",
    day: "13",
    month: "May",
    title: "Behind the Kitchen Our Signature Recipes",
    // Template copy preserved verbatim and flagged in DESIGN.md
    description:
      "Explore the techniques and passion behind the dishes and team our guests love most always.",
    image: "/images/event-02-signature-recipes.jpg",
    width: 2731,
    height: 4096,
    alt: "Guests dining together during evening kitchen showcase",
  },
  {
    id: "seafood-festival",
    day: "30",
    month: "July",
    title: "Summer Seafood Festival Begins",
    // Template copy preserved verbatim and flagged in DESIGN.md
    description:
      "Enjoy fresh seafood item, chef specials, and vibrant coastal flavours item and food this summer.",
    image: "/images/event-03-seafood-festival.png",
    width: 2464,
    height: 1680,
    alt: "Summer festival spread with coastal specialties",
  },
];

export const FOOTER_COMPANY_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About us", href: "#about" },
  { label: "Menu", href: "#signature" },
  { label: "Event", href: "#events" },
  { label: "Contact Us", href: "#reservation" },
] as const;

export const FOOTER_HOURS = [
  "Tue - Fri : 1:30PM - 12 PM",
  "Sat - Sun : 11 AM - 12 PM",
  "Monday : Closed",
  "Event : Always Open",
] as const;

export const FOOTER_SOCIALS = [
  { label: "Twitter (X)", href: "https://x.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
] as const;
