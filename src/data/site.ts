import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  Boxes,
  Briefcase,
  Building2,
  CalendarClock,
  Coffee,
  Container,
  Cog,
  Droplets,
  Eye,
  Factory,
  FlaskConical,
  Globe,
  Handshake,
  Hospital,
  House,
  Leaf,
  MapPin,
  Package,
  PackageCheck,
  Palette,
  Percent,
  Ruler,
  Scale,
  ShieldCheck,
  Ship,
  Shirt,
  ShoppingCart,
  Sprout,
  Tag,
  Thermometer,
  Users,
  Wheat,
} from "lucide-react";

export const site = {
  name: "Yuwan Internationals",
  tagline: "Global Trade. Local Trust.",
  promise: "Bridging Indian Quality to Global Markets",
  url: "https://www.yuwaninternationals.com",
  description:
    "Yuwan Internationals is an Indian import–export company supplying premium rice, G9 Cavendish bananas, terry towels and a wide range of Indian products to buyers worldwide.",
  founder: { name: "Amit Amle", role: "Founder" },
  phones: ["+91 98334 44909", "+91 87798 54878"],
  email: "yuwaninternationals@gmail.com",
  // WhatsApp number in international format, digits only. Change here to update every WhatsApp link.
  whatsapp: "919833444909",
};

export const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export const waLink = (message = "Hello Yuwan Internationals, I would like to enquire about your products.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const quoteLink = (product: string) =>
  waLink(`Hello Yuwan Internationals, I would like a quotation for ${product}. Quantity: __ / Destination port: __`);

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type Item = { icon: LucideIcon; title: string; text?: string };

export const values: Item[] = [
  { icon: ShieldCheck, title: "Premium quality products" },
  { icon: Globe, title: "Global sourcing" },
  { icon: Ship, title: "Safe & efficient shipping" },
  { icon: Handshake, title: "Reliable partnerships" },
  { icon: Boxes, title: "Wide range of products" },
  { icon: Users, title: "Custom orders & bulk supply" },
];

export type Spec = { icon: LucideIcon; label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Main photo is landscape, so it needs a wider download when cropped into a tall box. */
  imageWide?: boolean;
  secondImage: string;
  secondAlt: string;
  pillars: string[];
  highlights: Item[];
  specs?: Spec[];
  idealFor?: Item[];
  closing: string;
};

export const products: Product[] = [
  {
    slug: "rice",
    name: "Rice",
    short: "Premium Indian rice, direct from the farm",
    headline: "Global seller of premium Indian rice",
    intro:
      "Premium-quality rice sourced directly from Indian farms, cleaned, packed and shipped to importers and distributors across global markets.",
    image: "/images/rice.jpg",
    imageAlt: "Close-up of long-grain white rice",
    imageWide: true,
    secondImage: "/images/rice-field.jpg",
    secondAlt: "Green rice paddy field in India",
    pillars: ["100% Natural", "Directly from farm", "Pure & authentic"],
    highlights: [
      { icon: Leaf, title: "100% natural", text: "Grown and processed without compromise on purity." },
      { icon: Sprout, title: "Directly from farm", text: "Sourced from Indian growers, so quality is traceable from field to container." },
      { icon: BadgeCheck, title: "Pure & authentic quality", text: "Consistent grain quality for wholesale and retail markets." },
      { icon: Ship, title: "Export ready", text: "Bulk supply packed and shipped to your destination port." },
    ],
    closing: "From Indian farms to global markets.",
  },
  {
    slug: "banana",
    name: "G9 Cavendish Banana",
    short: "Fresh G9 Cavendish, shipped in reefer containers",
    headline: "G9 Cavendish bananas for global markets",
    intro:
      "Premium-quality G9 Cavendish bananas from Maharashtra, pre-cooled, packed in corrugated boxes and loaded into 40 ft reefer containers at a controlled 13 °C.",
    image: "/images/banana.jpg",
    imageAlt: "Bunches of ripe yellow Cavendish bananas",
    secondImage: "/images/hero-port.jpg",
    secondAlt: "Container port with cranes at dusk",
    pillars: ["13 kg boxes", "40 ft reefer", "13 °C cold chain"],
    highlights: [
      { icon: Thermometer, title: "Cold chain", text: "Pre-cooled and shipped at 13 °C to protect shelf life." },
      { icon: Package, title: "Export packing", text: "Corrugated boxes, 13 kg net weight each." },
      { icon: Container, title: "Full container loads", text: "1,540 boxes per 40 ft reefer container." },
      { icon: MapPin, title: "Origin", text: "Loaded at Tembhurni, Solapur, Maharashtra, India." },
    ],
    specs: [
      { icon: Tag, label: "Product", value: "G9 Cavendish Banana" },
      { icon: Percent, label: "Recovery", value: "4-5-6 hands = 80% · 8 hands = 20%" },
      { icon: Package, label: "Packing", value: "Corrugated box" },
      { icon: Scale, label: "Net weight", value: "13 kg per box" },
      { icon: Scale, label: "Gross weight", value: "14 kg per box" },
      { icon: Boxes, label: "Total quantity", value: "1,540 boxes" },
      { icon: Container, label: "Container", value: "1 × 40 ft reefer" },
      { icon: Thermometer, label: "Temperature", value: "13 °C" },
      { icon: CalendarClock, label: "Shelf life", value: "20–25 days" },
      { icon: MapPin, label: "Loading point", value: "Tembhurni, Solapur, Maharashtra, India" },
    ],
    closing: "Pre-cooled, packed and stuffed at origin.",
  },
  {
    slug: "terry-towels",
    name: "Premium Terry Towels",
    short: "Soft, absorbent, durable terry towels from India",
    headline: "Your trusted partner for terry towels from India",
    intro:
      "High-quality terry towels from trusted Indian manufacturers, made for comfort and built for global markets. Available in multiple GSM, sizes and private-label options.",
    image: "/images/towels.jpg",
    imageAlt: "Folded white terry towels on a wooden stool",
    secondImage: "/images/towels-hanging.jpg",
    secondAlt: "White and charcoal towels hanging in a bathroom",
    pillars: ["Softness", "Absorbency", "Durability"],
    highlights: [
      { icon: Leaf, title: "100% cotton options", text: "Soft, breathable cotton terry." },
      { icon: Ruler, title: "Multiple GSM & sizes", text: "From lightweight hand towels to heavy bath sheets." },
      { icon: Droplets, title: "Highly absorbent", text: "Dense loops that dry quickly and feel good." },
      { icon: ShieldCheck, title: "Long lasting & durable", text: "Built to survive commercial laundry cycles." },
      { icon: PackageCheck, title: "Export-quality packaging", text: "Packed to arrive in retail-ready condition." },
      { icon: Cog, title: "Custom sizes & private label", text: "Your sizes, colours and brand on the label." },
    ],
    idealFor: [
      { icon: Building2, title: "Hotels & resorts" },
      { icon: Hospital, title: "Hospitals & healthcare" },
      { icon: ShoppingCart, title: "Retail & wholesale" },
      { icon: House, title: "Home & hospitality" },
      { icon: Globe, title: "International importers & distributors" },
    ],
    closing: "Bulk orders welcome. Sourced from trusted Indian manufacturers.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const categories: { icon: LucideIcon; title: string; items: string[] }[] = [
  { icon: Package, title: "General Merchandise", items: ["Consumer goods", "Home essentials", "Lifestyle products", "Industrial supplies"] },
  { icon: Shirt, title: "Textiles & Apparel", items: ["Fabrics & raw materials", "Garments", "Fashion accessories", "Home textiles"] },
  { icon: Factory, title: "Industrial Products", items: ["Machinery & equipment", "Tools & hardware", "Spare parts", "Engineering products"] },
  { icon: Wheat, title: "Agricultural & Food Products", items: ["Agricultural produce", "Food ingredients", "Processed foods", "Spices & dry goods"] },
  { icon: FlaskConical, title: "Chemicals & Raw Materials", items: ["Specialty chemicals", "Industrial chemicals", "Raw materials", "Bulk supplies"] },
];

export const industries: Item[] = [
  { icon: Wheat, title: "Agri & Food Products" },
  { icon: Shirt, title: "Textiles & Apparel" },
  { icon: Coffee, title: "Tea & Spices" },
  { icon: House, title: "Home & Lifestyle" },
  { icon: Palette, title: "Handicrafts & Artisanal Goods" },
  { icon: Briefcase, title: "Leather & Accessories" },
  { icon: Cog, title: "Industrial Goods" },
];

export const reasons: Item[] = [
  { icon: Globe, title: "Global reach", text: "Connecting you to markets worldwide." },
  { icon: ShieldCheck, title: "Trusted network", text: "Reliable partners and secure transactions." },
  { icon: Award, title: "Quality assurance", text: "Focus on quality and long-term value." },
  { icon: Eye, title: "Transparent process", text: "Clear communication and end-to-end support." },
  { icon: Leaf, title: "Sustainable trade", text: "Supporting responsible and ethical sourcing." },
];

export const about = [
  "Yuwan Internationals is a global trade and import–export company, committed to connecting businesses across international markets.",
  "We focus on sourcing and supplying a wide range of quality products, ensuring reliability, transparency and long-term partnerships worldwide.",
];

