export interface WholesaleProduct {
  id: string;
  title: string;
  badge: string;
  skuName: string;
  asin: string;
  category: string;
  wholesaleCost: string;
  buyBoxPrice: string;
  netRoi: string;
  moq: string;
  monthlyUnits: string;
  casePack: string;
  bsrRank: string;
  prepTime: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  bgHex: string;
  titleColor: string;
  badgeBorder: string;
  badgeText: string;
  dotBg: string;
  dotIconColor: string;
  darkCard?: boolean;
}

export const WHOLESALE_PRODUCTS: WholesaleProduct[] = [
  {
    id: "home-kitchen",
    title: "home & kitchen",
    badge: "28.4% net roi",
    skuName: "Barista Compact Espresso Brewer",
    asin: "B09X-482K1",
    category: "Home & Kitchen · FBA Wholesale",
    wholesaleCost: "$64.00 / u",
    buyBoxPrice: "$169.99",
    netRoi: "28.4%",
    moq: "24 Units",
    monthlyUnits: "1,420 / mo",
    casePack: "4 Units / Master Carton",
    bsrRank: "Top 0.8% Kitchen",
    prepTime: "48-Hr US FBA Prep",
    description:
      "Authorized countertop espresso brewer sourced directly from tier-1 US distributors with verified LOA, manufacturer warranty, and stable Q4 Buy Box rotation.",
    highlights: [
      "Itemized US distributor commercial invoice matching your LLC",
      "Keepa-verified 94.6% Buy Box stability over trailing 90 days",
      "Pre-inspected, FNSKU-labeled & palletized across CA / TX / NJ hubs",
    ],
    image: "/images/wholesale-tile-espresso.jpg",
    alt: "Matte black and brushed steel compact espresso machine for Amazon FBA wholesale",
    bgHex: "#ECE5D6",
    titleColor: "#9A6314",
    badgeBorder: "border-[#9A6314]/30",
    badgeText: "text-[#8A5610]",
    dotBg: "#D97706",
    dotIconColor: "#FFFFFF",
  },
  {
    id: "beauty-skincare",
    title: "beauty & care",
    badge: "top 0.4% bsr",
    skuName: "Amber Reserve Hydration Serum Pack",
    asin: "B0B4-917M3",
    category: "Beauty & Personal Care · FBA Wholesale",
    wholesaleCost: "$11.20 / u",
    buyBoxPrice: "$34.95",
    netRoi: "31.8%",
    moq: "48 Units",
    monthlyUnits: "2,850 / mo",
    casePack: "24 Units / Master Carton",
    bsrRank: "Top 0.4% Beauty",
    prepTime: "48-Hr US FBA Prep",
    description:
      "High-repeat Subscribe & Save skincare SKU with low FBA storage footprint, hazmat clearance, and direct brand invoicing for seamless ungating.",
    highlights: [
      "Direct brand LOA & batch/lot expiry compliance verified",
      "Lightweight FBA Small & Light / Standard tier fee optimization",
      "Zero Amazon retail competition on listing over 180 days",
    ],
    image: "/images/wholesale-tile-serum.jpg",
    alt: "Amber glass hydration serum dropper bottle and minimalist retail box",
    bgHex: "#E5E8EE",
    titleColor: "#141821",
    badgeBorder: "border-[#141821]/25",
    badgeText: "text-[#333B4A]",
    dotBg: "#0E1117",
    dotIconColor: "#FFFFFF",
  },
  {
    id: "consumer-audio",
    title: "consumer audio",
    badge: "map protected",
    skuName: "Studio ANC Wireless Over-Ear Series",
    asin: "B0C7-305Q8",
    category: "Consumer Electronics · FBA Wholesale",
    wholesaleCost: "$68.50 / u",
    buyBoxPrice: "$189.00",
    netRoi: "24.6%",
    moq: "18 Units",
    monthlyUnits: "980 / mo",
    casePack: "6 Units / Master Carton",
    bsrRank: "Top 1.1% Audio",
    prepTime: "48-Hr US FBA Prep",
    description:
      "Strict MAP-enforced consumer electronics SKU delivering high net dollar profit per pallet with full US manufacturer warranty support.",
    highlights: [
      "Strict MAP policy protects $189.00 Buy Box floor year-round",
      "Serialized UPC barcode & lithium battery FBA compliance",
      "High ticket dollar margin ($46+ net profit per unit sold)",
    ],
    image: "/images/wholesale-tile-audio.jpg",
    alt: "Matte charcoal wireless noise-canceling headphones with burnt orange accents",
    bgHex: "#EFE2D8",
    titleColor: "#9C3F19",
    badgeBorder: "border-[#9C3F19]/28",
    badgeText: "text-[#8E3815]",
    dotBg: "#B84717",
    dotIconColor: "#FFFFFF",
  },
  {
    id: "health-wellness",
    title: "health & wellness",
    badge: "96% buy box",
    skuName: "Daily Electrolyte Hydration Formula",
    asin: "B0B9-612W4",
    category: "Health & Household · FBA Wholesale",
    wholesaleCost: "$9.80 / u",
    buyBoxPrice: "$29.99",
    netRoi: "33.2%",
    moq: "60 Units",
    monthlyUnits: "3,400 / mo",
    casePack: "30 Units / Master Carton",
    bsrRank: "Top 0.3% Health",
    prepTime: "48-Hr US FBA Prep",
    description:
      "Fast-turning consumable wellness bestseller with verified lot/expiry tracking and automated 30-day FBA reorder cycles.",
    highlights: [
      "Fresh 18+ month shelf life verified upon warehouse receiving",
      "Automated monthly reorder cadence to prevent stockouts",
      "96.2% Buy Box rotation across vetted wholesale partners",
    ],
    image: "/images/wholesale-tile-wellness.jpg",
    alt: "Minimalist matte sage and frosted glass wellness supplement jar",
    bgHex: "#DDE3E0",
    titleColor: "#1F563E",
    badgeBorder: "border-[#1F563E]/28",
    badgeText: "text-[#1D4E38]",
    dotBg: "#1F5E42",
    dotIconColor: "#FFFFFF",
  },
  {
    id: "drinkware-gear",
    title: "daily drinkware",
    badge: "moq 24 units",
    skuName: "Insulated Thermal Travel Tumbler",
    asin: "B0D2-184T9",
    category: "Sports & Outdoors · FBA Wholesale",
    wholesaleCost: "$12.40 / u",
    buyBoxPrice: "$38.00",
    netRoi: "29.5%",
    moq: "24 Units",
    monthlyUnits: "1,940 / mo",
    casePack: "12 Units / Master Carton",
    bsrRank: "Top 0.6% Kitchen",
    prepTime: "48-Hr US FBA Prep",
    description:
      "All-season Prime bestseller with zero fragile-return risk, case-pack FNSKU prep, and coast-to-coast Amazon hub routing.",
    highlights: [
      "Under 1.2% return rate — durable powder-coated stainless steel",
      "Poly-bagged & suffocation-warning labeled in our US prep hubs",
      "Consistent Q1–Q4 velocity with zero seasonal cliff",
    ],
    image: "/images/wholesale-tile-tumbler.jpg",
    alt: "Matte cream and brushed copper insulated stainless steel travel tumbler",
    bgHex: "#F0EAE1",
    titleColor: "#8C5427",
    badgeBorder: "border-[#8C5427]/30",
    badgeText: "text-[#7A4820]",
    dotBg: "#B36A2E",
    dotIconColor: "#FFFFFF",
  },
  {
    id: "prime-bulk-case",
    title: "prime bulk case",
    badge: "custom pallet",
    skuName: "Shah & Son Mixed High-Velocity Pallet",
    asin: "MULTI-ASIN",
    category: "Turnkey Wholesale Allocation · US FBA",
    wholesaleCost: "From $3,500",
    buyBoxPrice: "28–34% ROI",
    netRoi: "30.8% Avg",
    moq: "1 Pallet",
    monthlyUnits: "500+ SKUs",
    casePack: "Mixed Verified Case Packs",
    bsrRank: "Top 1% Portfolio",
    prepTime: "48–72 Hr Routing",
    description:
      "Curated multi-brand wholesale allocation built to your capital budget — prepped, labeled, and routed straight into US Amazon FBA.",
    highlights: [
      "Custom ASIN mix tailored to your Seller Central ungated categories",
      "Full itemized commercial invoices + brand LOA bundle included",
      "Dedicated US account manager & weekly restock alerts",
    ],
    image: "/images/wholesale-tile-bulk.jpg",
    alt: "Matte black and amber Amazon FBA wholesale master carton bundle",
    bgHex: "#0B0D12",
    titleColor: "#FFFFFF",
    badgeBorder: "border-accent/45",
    badgeText: "text-accent",
    dotBg: "#FF7A00",
    dotIconColor: "#FFFFFF",
    darkCard: true,
  },
];

export function getWholesaleProduct(id: string) {
  return WHOLESALE_PRODUCTS.find((p) => p.id === id) ?? null;
}
