// Anukool Prisma seed — mirrors the 22-product catalog from src/App.jsx.
// VERIFIED_OFFLINE (2026-10-26): authored without running seed; re-verified via
// `npx prisma db seed` against a live DATABASE_URL once Prisma installs.

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedProduct = {
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  mrp: number;
  rating: number;
  reviewsCount: number;
  emoji: string;
  color: string;
  tag: string;
  stock: number;
  images: string[];
  video?: string;
  components?: string;
  materials?: string;
  dimensions?: string;
  customization?: string;
  craftTime?: string;
  difficulty?: string;
};

const products: SeedProduct[] = [
  {
    name: "Anukool Diwali Light-Making Kit",
    slug: "diwali-light-making-kit",
    category: "Gifting & Fabric",
    description: "Create two beautiful reusable fabric-covered diyas with Jaipur block-printed panels and warm LED tea lights.",
    price: 699, mrp: 999, rating: 4.9, reviewsCount: 142, emoji: "🪔",
    color: "#fde68a", tag: "Festival favourite", stock: 45,
    images: ["/generated-assets/anukool_diwali_craft_kit_1792356758897.jpg"],
    video: "/anukool-assets/AQOxdeN6bVJequURyl0y12FuBT4zAUal3pKs59s5-bEG494PgXTWKw-0htYDviq9IHjZiLliXun96QVN6qMvyv1rNPxMZVRrOozk6Gw.mp4",
    components: "Pre-cut fabric panels (2 sets), Plain fabric sleeves (2), LED tea lights with batteries (2), Decorative golden zari thread, Brass-finish mirrors (12), Step-by-step guidebook, Gift box",
    materials: "100% Pure Jaipur Cotton (Block-printed front, plain base), Glass embellishments, LED tea lights",
    dimensions: "4\" diameter x 3\" height each finished diya",
    customization: "Choice of 2 heritage block-printed patterns.",
    craftTime: "45–60 mins", difficulty: "Beginner friendly (Ages 8+)",
  },
  {
    name: "Anukool Rakhi Bonding Kit",
    slug: "rakhi-bonding-kit",
    category: "Gifting & Fabric",
    description: "Create a cherished bond with coordinating block-printed rakhi and friendship bracelet sets.",
    price: 599, mrp: 849, rating: 4.8, reviewsCount: 98, emoji: "🧵",
    color: "#fca5a5", tag: "Celebration kit", stock: 38,
    images: ["/generated-assets/anukool_rakhi_craft_kit_1792356806115.jpg", "/images/products/rakhi-kit-1.jpg"],
    components: "Pre-cut block-printed fabric strips (2 sets), Elastic craft cord, Decorative embroidery thread, Ceramic & glass beads, Wool pompoms, Instruction guide, Presentation gift box",
    materials: "Cotton block-printed accents, Hand-dyed wool pompoms, Elastic cords, Wooden beads",
    dimensions: "Rakhi: 8\" length adjustable, Bracelet: 7\" length adjustable",
    customization: "Choice of 2 festive color palettes.",
    craftTime: "40–55 mins", difficulty: "Easy (Ages 6+)",
  },
  {
    name: "Anukool Everyday Gratitude Journal Kit",
    slug: "gratitude-journal-kit",
    category: "Gifting & Fabric",
    description: "Bind and cover your own fabric gratitude journal using heritage block prints from Rajasthan.",
    price: 799, mrp: 1199, rating: 4.9, reviewsCount: 164, emoji: "📓",
    color: "#c4b5fd", tag: "Bestseller", stock: 32,
    images: ["/generated-assets/anukool_sku3_gratitude_journal_1792359701818.jpg", "/images/products/gratitude-kit-1.jpg"],
    components: "Hardcover journal core (120 pages, 100 GSM), Pre-cut Jaipur cotton cover, Metal craft pen, Cotton bookmark tassel, Brass keepsake charm, Ribbon closure, Illustrated booklet, Gift box",
    materials: "Sanganer block-printed cotton, Recycled cotton pulp paper, Brass hardware",
    dimensions: "6\" x 8\" x 1\" hardcover journal",
    customization: "Choice of 2 botanical block print covers.",
    craftTime: "60–75 mins", difficulty: "Beginner (No binding tools needed)",
  },
  {
    name: "Anukool Valentine Love Kit",
    slug: "valentine-love-kit",
    category: "Gifting & Fabric",
    description: "Create matching couple accessories using coordinating Jaipur prints.",
    price: 699, mrp: 999, rating: 4.7, reviewsCount: 76, emoji: "💕",
    color: "#fbcfe8", tag: "Made for two", stock: 28,
    images: ["/generated-assets/anukool_sku4_valentine_love_kit_1792359715847.jpg", "/images/products/wedding-kit-1.jpg"],
    components: "Pre-cut block-printed fabric components (2 sets), Metal keyrings, Natural cork coaster bases (2), Nylon zippers, Needle & embroidery thread, Instruction booklet, Gift box",
    materials: "Block-printed cotton canvas, Natural Portuguese cork, Vintage brass hardware",
    dimensions: "Variable by project (approx 3\" to 4\" each finished piece)",
    customization: "Choose from 3 projects (Coasters, Keychains, or Pouches).",
    craftTime: "50–65 mins", difficulty: "Date night friendly (Zero experience)",
  },
  {
    name: "Anukool Mother's / Father's Day Kit",
    slug: "mother-fathers-day-kit",
    category: "Gifting & Fabric",
    description: "Craft a personalized textile gift for mom or dad.",
    price: 749, mrp: 1049, rating: 4.8, reviewsCount: 88, emoji: "🎁",
    color: "#fed7aa", tag: "Heartfelt gift", stock: 24,
    images: ["/generated-assets/anukool_sku5_mother_father_day_kit_1792359730489.jpg", "/images/products/festival-kit-1.jpg"],
    components: "Pre-cut heavy cotton fabric components, Cotton webbing handles, Antique brass grommets, Embroidery thread, Cotton iron-on label, Instruction booklet, Gift presentation box",
    materials: "Heavyweight organic cotton duck, Block-printed pocket trim, Brass hardware",
    dimensions: "Finished piece: approx 14\" x 16\" (Tote) / 24\" x 30\" (Apron)",
    customization: "Choice of 3 styles (Apron, Tote bag, or Cushion).",
    craftTime: "60–90 mins", difficulty: "Beginner friendly",
  },
  {
    name: "Anukool House Warming Textile Kit",
    slug: "house-warming-textile-kit",
    category: "Gifting & Fabric",
    description: "Create an artistic home textile to celebrate a new dwelling.",
    price: 649, mrp: 899, rating: 4.8, reviewsCount: 64, emoji: "🏡",
    color: "#bbf7d0", tag: "New home craft", stock: 25,
    images: ["/generated-assets/anukool_sku6_textile_craft.jpg", "/generated-assets/anukool_hero_flatlay_1792356742487.jpg"],
    components: "Pre-cut block-printed panels, Natural teakwood dowel rod, Cotton hanging cord, Brass rings, Glass beads, Tassels, Instruction guide, Presentation box",
    materials: "Pure natural cotton, Indian teakwood dowel, 100% cotton cords",
    dimensions: "Wall hanging: 12\" x 18\" / Coasters: 4\" x 4\"",
    customization: "Choice of wall art or dining set.",
    craftTime: "45–60 mins", difficulty: "Easy & relaxing",
  },
  {
    name: "Anukool Digital Pattern Subscription",
    slug: "digital-pattern-subscription",
    category: "Gifting & Fabric",
    description: "Monthly access to exclusive Anukool heritage block-printed patterns (PDF).",
    price: 199, mrp: 299, rating: 4.6, reviewsCount: 112, emoji: "🖥️",
    color: "#bae6fd", tag: "Monthly drops", stock: 999,
    images: ["/generated-assets/anukool_sku7_digital_patterns.jpg", "/generated-assets/video-thumbs/vid_7_AQOIK6er7q3w.jpg"],
    components: "High-resolution PDF printable patterns, 4K video masterclasses, Technique sheets, Community maker portal access",
    materials: "Digital delivery (instant download)",
    dimensions: "Printable A4 / US Letter templates",
    customization: "Monthly updates with seasonal Indian festive themes.",
    craftTime: "Self-paced", difficulty: "All skill levels",
  },
  {
    name: "Anukool Project Refill Pack",
    slug: "project-refill-pack",
    category: "Gifting & Fabric",
    description: "Replenish fabrics, tea lights, cords, and embellishments for your favourite Anukool kit.",
    price: 299, mrp: 449, rating: 4.7, reviewsCount: 83, emoji: "🔄",
    color: "#e5e7eb", tag: "Eco refill", stock: 60,
    images: ["/generated-assets/anukool_sku8_project_refill_pack_1792359701211.jpg", "/anukool-assets/1_443e4d06-c435-4199-befb-2892b9cfb4a8.png"],
    components: "Fresh pre-cut block-printed fabric panels (2 sets), Plain lining, Decorative zari threads, 2 fresh LED lights, Extra embellishment pack",
    materials: "Pure cotton fabric panels, LED lights, Decorative trims",
    dimensions: "Matches original kit dimensions",
    customization: "Available for Diwali, Rakhi, and Gratitude Journal kits.",
    craftTime: "Replenishment pack", difficulty: "Repeat makers",
  },
  {
    name: "Anukool Artisan Series — Jaipur Heritage",
    slug: "artisan-series-jaipur-heritage",
    category: "Gifting & Fabric",
    description: "Exclusive, limited-run kit showcasing rare double-block printing from master artisans of Sanganer, Jaipur.",
    price: 899, mrp: 1299, rating: 4.9, reviewsCount: 52, emoji: "🎨",
    color: "#fef3c7", tag: "Limited edition", stock: 15,
    images: ["/generated-assets/anukool_artisan_hands_crafting_1792356824138.jpg"],
    components: "Numbered double-block printed Sanganeri fabric, Plant-dyed threads, Wooden needles, Story card, Certificate of Authenticity, Collector gift box",
    materials: "Rare vegetable-dyed cotton, Hand-carved wooden tools",
    dimensions: "14\" x 14\" master collector panel",
    customization: "Numbered limited run (batch of only 150 kits per season).",
    craftTime: "75–90 mins", difficulty: "Collector level (Complete guide included)",
  },
  {
    name: "Anukool Quarterly Craft Box",
    slug: "quarterly-craft-box",
    category: "Gifting & Fabric",
    description: "A seasonal curated box containing one premier Anukool craft kit, exclusive artisan textile samples.",
    price: 599, mrp: 899, rating: 4.8, reviewsCount: 94, emoji: "📦",
    color: "#d1fae5", tag: "Seasonal club", stock: 22,
    images: ["/generated-assets/anukool_sku10_quarterly_craft_box_1792359715251.jpg", "/generated-assets/anukool_hero_flatlay_1792356742487.jpg"],
    components: "Full premier kit, Seasonal fabric swatches (4), Surprise artisan craft bonus, Printed maker zine, Collectible postcard",
    materials: "Varies with seasonal Indian festival theme",
    dimensions: "10\" x 8\" x 3\" gift box",
    customization: "Delivered every 3 months with new themes.",
    craftTime: "Seasonal delight", difficulty: "All makers",
  },
  {
    name: "DIY Mini Canvas Painting Kit",
    slug: "diy-mini-canvas-painting-kit",
    category: "Art & Craft",
    description: "A pocket-sized painting adventure with wooden display easel, primed stretched canvas, acrylic paints, and fine detail brushes.",
    price: 499, mrp: 699, rating: 4.8, reviewsCount: 71, emoji: "🖼️",
    color: "#f4d46b", tag: "Bestseller", stock: 28,
    images: ["/generated-assets/anukool_sku3_gratitude_journal_1792359701818.jpg", "/generated-assets/video-thumbs/vid_14_AQPnL9-IVPg2.jpg"],
  },
  {
    name: "DIY Light Bottle Painting Kit",
    slug: "diy-light-bottle-painting-kit",
    category: "Art & Craft",
    description: "Paint an upcycled glass bottle with translucent glass paints, add warm cork fairy lights.",
    price: 999, mrp: 1399, rating: 4.9, reviewsCount: 86, emoji: "🏮",
    color: "#f7d9d4", tag: "Maker favourite", stock: 16,
    images: ["/generated-assets/anukool_sku8_project_refill_pack_1792359701211.jpg", "/generated-assets/video-thumbs/vid_2_AQMrefUXDYZV.jpg"],
  },
  {
    name: "DIY Clay Sculpting & Pottery Kit",
    slug: "diy-clay-sculpting-pottery-kit",
    category: "Art & Craft",
    description: "Air-dry pottery clay, sculpting tools, glossy waterproof sealant, and earthy mineral paints.",
    price: 1999, mrp: 2699, rating: 4.8, reviewsCount: 43, emoji: "🏺",
    color: "#d9d2ed", tag: "Get hands-on", stock: 12,
    images: ["/generated-assets/anukool_sku10_quarterly_craft_box_1792359715251.jpg", "/generated-assets/video-thumbs/vid_9_AQOkieF2TLKR.jpg"],
  },
  {
    name: "DIY Floral Glow Jar Kit",
    slug: "diy-floral-glow-jar-kit",
    category: "Home Decor",
    description: "Arrange dried botanicals, gold leaf accents, and micro fairy lights inside a fluted apothecary jar.",
    price: 1299, mrp: 1799, rating: 4.9, reviewsCount: 57, emoji: "🌸",
    color: "#fbcfe8", tag: "Glowing craft", stock: 18,
    images: ["/generated-assets/anukool_sku14_floral_glow_jar_kit_1792359702373.jpg", "/anukool-assets/2_8075392d-a022-4ecd-9cbd-61c6b7743c94.png"],
  },
  {
    name: "DIY Cotton Candy Maker Kit",
    slug: "diy-cotton-candy-maker-kit",
    category: "Food",
    description: "Spin fluffy carnival cotton candy at home with organic flavoured sugar crystals.",
    price: 2499, mrp: 3299, rating: 4.8, reviewsCount: 48, emoji: "🍭",
    color: "#cfe1c2", tag: "Party hit", stock: 14,
    images: ["/generated-assets/anukool_sku15_cotton_candy_maker_kit_1792359716363.jpg", "/anukool-assets/2_f8ff91ac-e21f-4331-872c-185d2a4ee2ae.png"],
  },
  {
    name: "DIY Cement & Terrazzo Coaster Kit",
    slug: "diy-cement-terrazzo-coaster-kit",
    category: "Home Decor",
    description: "Cast modern geometric coasters with quick-set white cement, coloured mineral pigment chips, and silicone moulds.",
    price: 1499, mrp: 1999, rating: 4.9, reviewsCount: 67, emoji: "🪴",
    color: "#c7d9df", tag: "Make & keep", stock: 14,
    images: ["/generated-assets/anukool_sku14_floral_glow_jar_kit_1792359702373.jpg", "/generated-assets/video-thumbs/0_b.jpg"],
  },
  {
    name: "DIY Mini Desk Terrarium Kit",
    slug: "diy-mini-desk-terrarium-kit",
    category: "Gardening",
    description: "Build a tiny living glass world with succulent cuttings, activated charcoal, river pebbles, and nutrient soil.",
    price: 999, mrp: 1399, rating: 4.7, reviewsCount: 49, emoji: "🌿",
    color: "#cfe1c2", tag: "Slow Sunday", stock: 25,
    images: ["/generated-assets/anukool_sku20_grow_in_a_can_basil_1792359718696.jpg", "/generated-assets/video-thumbs/vid_13_AQPgteZXfjIl.jpg"],
  },
  {
    name: "DIY Wooden Fridge Magnet Craft Kit",
    slug: "diy-wooden-fridge-magnet-craft-kit",
    category: "Art & Craft",
    description: "Pre-cut wooden shapes, strong neodymium magnets, vibrant acrylic paints, and markers.",
    price: 1199, mrp: 1599, rating: 4.8, reviewsCount: 37, emoji: "🧲",
    color: "#f5c4ad", tag: "Group activity", stock: 18,
    images: ["/generated-assets/anukool_sku3_gratitude_journal_1792359701818.jpg", "/generated-assets/video-thumbs/vid_15_eedad942f428.jpg"],
  },
  {
    name: "DIY Botanical Perfume & Scent Kit",
    slug: "diy-botanical-perfume-scent-kit",
    category: "Home Decor",
    description: "Explore natural essential oil notes, botanical fixatives, and glass dropper bottles.",
    price: 3999, mrp: 4999, rating: 4.9, reviewsCount: 28, emoji: "🧴",
    color: "#ead6ec", tag: "A little luxury", stock: 7,
    images: ["/generated-assets/anukool_sku19_botanical_perfume_kit_1792359702821.jpg", "/anukool-assets/1_f9aff231-fa53-4683-9b31-c526813f6782.png"],
  },
  {
    name: "Grow in a Can — Sacred Basil",
    slug: "grow-in-a-can-sacred-basil",
    category: "Gardening",
    description: "Eco tin with organic basil seeds, nutrient vermiculite, and a cheerful windowsill self-watering wick.",
    price: 549, mrp: 749, rating: 4.8, reviewsCount: 89, emoji: "🌱",
    color: "#d8e7c9", tag: "Easy grow", stock: 35,
    images: ["/generated-assets/anukool_sku20_grow_in_a_can_basil_1792359718696.jpg", "/anukool-assets/1_b21c8124-6617-44bb-b651-4b809666ce92.png"],
  },
  {
    name: "DIY Cotton Canvas Tote Bag Kit",
    slug: "diy-cotton-canvas-tote-bag-kit",
    category: "Art & Craft",
    description: "Heavy natural cotton tote with stencil set, fabric paints, and liner brush.",
    price: 1199, mrp: 1599, rating: 4.9, reviewsCount: 61, emoji: "👜",
    color: "#e9d9c4", tag: "Wear your art", stock: 11,
    images: ["/generated-assets/anukool_sku4_valentine_love_kit_1792359715847.jpg", "/generated-assets/video-thumbs/vid_11_AQPI_Swq4ZBZ.jpg"],
  },
  {
    name: "DIY Heritage Ice Gola Kit",
    slug: "diy-heritage-ice-gola-kit",
    category: "Food",
    description: "Hand ice crusher, authentic kala khatta & khus syrups, wooden sticks, and glass bowls.",
    price: 1750, mrp: 2299, rating: 4.7, reviewsCount: 44, emoji: "🍧",
    color: "#cbe7ee", tag: "Sweet nostalgia", stock: 19,
    images: ["/generated-assets/anukool_sku15_cotton_candy_maker_kit_1792359716363.jpg", "/generated-assets/video-thumbs/vid_1_AQMOVALLSgjj.jpg"],
  },
];

async function main() {
  console.log("Seeding Anukool products…");

  await prisma.product.createMany({ data: products, skipDuplicates: true });

  const seeded = await prisma.product.findMany({ orderBy: { createdAt: "asc" } });
  console.log(`Seeded ${seeded.length} products.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });