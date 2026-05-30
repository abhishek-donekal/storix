export type Spec = { label: string; value: string };

export type Product = {
  video?: string;
  id: string;
  slug: string;
  brand: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery: string[];
  colors: { name: string; hex: string }[];
  badge?: string;
  specs: Spec[];
  connectivity: Spec[];
  battery: { stat: string; label: string }[];
  storage: string[];
  certifications: string[];
  carriers: { name: string; compatible: boolean }[];
  features: { icon: string; title: string; desc: string }[];
  disclaimer: string[];
  inStock: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "explr9",
    slug: "explr9",
    brand: "Tesla",
    name: "EXPLR9",
    tagline: "All Terrain Rugged Phone",
    description:
      "The Tesla EXPLR9 is built to endure extreme weather, falls, and immersion. MIL-STD-810H certified, IP68/IP69K rated, with an 8300 mAh battery, 64 MP camera, and Dual SIM connectivity — engineered for those who refuse to stay within limits.",
    price: 299,
    originalPrice: 399,
    image: "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_front.jpg",
    gallery: [
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_front.jpg",
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_back-1-800x1525.jpg",
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_side-1-1.jpg",
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_bottom-view-800x191.jpg",
      "https://teslainnovation.net/wp-content/uploads/2023/03/Tesla-Explorer-9_black_top-view-800x191.jpg",
    ],
    video: "https://www.youtube.com/embed/qxe5kKzuvZY",
    colors: [
      { name: "Tactical Black", hex: "#1a1a1a" },
    ],
    badge: "NEW",
    certifications: ["IP68", "IP69K", "MIL-STD-810H:2019"],
    specs: [
      { label: "Screen Size", value: '6.78"' },
      { label: "RAM + Storage", value: "8GB RAM + 128GB ROM" },
      { label: "Camera", value: "64 MP (9280 × 6944)" },
      { label: "Battery", value: "8300 mAh" },
      { label: "CPU", value: "MediaTek Helio G95 · MTK6785" },
      { label: "Operating System", value: "Android" },
      { label: "SIM Card", value: "Dual Nano SIM + microSD 3FF" },
      { label: "Memory Card", value: "MicroSD™ up to 256GB" },
      { label: "Fingerprint", value: "Yes" },
    ],
    connectivity: [
      { label: "Network", value: "4G LTE · 3G CDMA · 2G GSM" },
      { label: "WiFi", value: "802.11 a/b/g/n" },
      { label: "Bluetooth", value: "5.0" },
      { label: "GPS", value: "Multi GPS" },
      { label: "Audio", value: "3.5mm Audio Jack" },
      { label: "Charging", value: "USB-C Data / Charging Port" },
    ],
    battery: [
      { stat: "900h", label: "Standby" },
      { stat: "70h", label: "Talk Time" },
      { stat: "20h", label: "Data Usage" },
    ],
    storage: [
      "128GB ROM included",
      "256GB ROM option available",
      "Expandable up to 256GB via MicroSD",
      "Stores photos, videos, music, and files",
    ],
    carriers: [
      { name: "T-Mobile", compatible: true },
      { name: "AT&T", compatible: true },
      { name: "Verizon", compatible: true },
      { name: "Cricket Wireless", compatible: true },
      { name: "Mint Mobile", compatible: true },
      { name: "Boost Mobile", compatible: true },
      { name: "Google Fi", compatible: true },
      { name: "US Cellular", compatible: false },
    ],
    features: [
      {
        icon: "💧",
        title: "Water Resistant · IP68",
        desc: "Survives immersion in 1 metre of fresh water for up to 30 minutes.",
      },
      {
        icon: "🌪️",
        title: "Dust Resistant · IP69K",
        desc: "Fully sealed against dust and high-pressure water jets.",
      },
      {
        icon: "🛡️",
        title: "Shock Resistant · MIL-STD-810H",
        desc: "Military-grade certification — survives falls from 1.5 metres (5 ft).",
      },
      {
        icon: "🌡️",
        title: "Extreme Temperatures",
        desc: "Operates from −40°C to +70°C — from the arctic to the desert.",
      },
      {
        icon: "⚡",
        title: "8300 mAh Battery",
        desc: "Up to 900h standby, 70h talk time, and 20h of data usage.",
      },
      {
        icon: "📡",
        title: "Dual SIM + Unlocked",
        desc: "3-card slot with 2 Nano SIMs + MicroSD. Works on all major US carriers.",
      },
    ],
    disclaimer: [
      "Extreme Conditions: The Tesla EXPLR9 is built to endure temperatures from −40°C to +70°C. Extreme temperatures may still affect performance.",
      "Water Resistance: IP68/69K rating — survives 1 metre of fresh water for up to 30 minutes. Ensure port covers are securely closed before water exposure.",
      "Drop Survival: Tested to survive falls from 1.5 metres (5 feet) on a flat surface. Damage may vary based on nature of fall and surface.",
      "Carrier Compatibility: Not compatible with US Cellular. Check compatibility before purchasing. Tested with Mint Mobile, Boost Mobile, T-Mobile, Cricket Wireless, AT&T, Verizon, and Google Fi.",
      "Certifications: IP68/69K and MIL-STD-810H:2019 do not guarantee invincibility. Use caution in challenging conditions.",
    ],
    inStock: true,
  },
];

export function getProduct(slug: string): Product | null {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}
