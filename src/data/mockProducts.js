/**
 * Realistic Artisan Products Mock Dataset
 * Matches the Prisma model schema:
 * { id, name, category, description, price, wholesalePrice, stock,
 *   lowStockThreshold, imageUrl, tags[], craftMeta, status, createdAt }
 */

export const INITIAL_PRODUCTS = [
  {
    id: "prod-terracotta-mug",
    name: "Terracotta Artisan Glazed Coffee Mug",
    category: "Ceramics",
    description: "Wheel-thrown rustic terracotta mug with natural mineral glaze finish. Fired with wood bark in an open pit kiln.",
    price: 34.00,
    wholesalePrice: 20.00,
    stock: 14,
    lowStockThreshold: 5,
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    tags: ["wheel-thrown", "terracotta", "mineral glaze", "lead-free"],
    craftMeta: "Kiln Room C • Cone 10 Reduction fired • Natural river clay",
    status: "IN_STOCK",
    createdAt: "2026-11-14T10:30:00.000Z",
    favorite: true
  },
  {
    id: "prod-seagrass-basket",
    name: "Handwoven Natural Seagrass Storage Basket",
    category: "Woven Goods",
    description: "Sun-dried wild river seagrass tightly braided with organic jute cord. Features ergonomic hand-stitched vegan leather handles.",
    price: 48.50,
    wholesalePrice: 31.00,
    stock: 4,
    lowStockThreshold: 5,
    imageUrl: "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=800&q=80",
    tags: ["eco-friendly", "seagrass", "handwoven", "natural dyes"],
    craftMeta: "Artisan Guild 4 • 18 hours hand-braiding • Sun-cured",
    status: "LOW_STOCK",
    createdAt: "2026-11-12T14:15:00.000Z",
    favorite: false
  },
  {
    id: "prod-indigo-blockprint",
    name: "Hand Block Printed Organic Indigo Throw",
    category: "Block Print",
    description: "Hand-carved teak wood stamps dipped in fermented natural indigo vat. Double-washed in flowing river water for soft drape.",
    price: 76.00,
    wholesalePrice: 48.00,
    stock: 9,
    lowStockThreshold: 4,
    imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    tags: ["indigo", "woodblock", "kashmiri flora", "organic cotton"],
    craftMeta: "Vat #12 Fermentation • Pure Indigofera tinctoria dye",
    status: "IN_STOCK",
    createdAt: "2026-11-10T09:00:00.000Z",
    favorite: true
  },
  {
    id: "prod-handloom-saree",
    name: "Chanderi Silk Handloom Saree with Zari",
    category: "Textiles",
    description: "Ultra-fine mulberry silk warp interwoven with pure muga cotton and real silver-gilded copper zari borders on traditional pit looms.",
    price: 185.00,
    wholesalePrice: 125.00,
    stock: 2,
    lowStockThreshold: 3,
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    tags: ["handloom", "chanderi silk", "real zari", "heritage weave"],
    craftMeta: "Loom Shed 7 • 120 reed count • 42 days slow weaving",
    status: "LOW_STOCK",
    createdAt: "2026-11-08T16:20:00.000Z",
    favorite: false
  },
  {
    id: "prod-carved-teak-tray",
    name: "Heritage Floral Carved Teakwood Serving Platter",
    category: "Woodcraft",
    description: "Reclaimed sustainable plantation teakwood hand-chiseled with traditional jaali lattice motifs. Finished with cold-pressed walnut oil.",
    price: 62.00,
    wholesalePrice: 38.00,
    stock: 0,
    lowStockThreshold: 3,
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    tags: ["salvaged teak", "jaali carving", "food safe", "walnut oil"],
    craftMeta: "Woodshop Saharanpur • Single block seasoned timber",
    status: "OUT_OF_STOCK",
    createdAt: "2026-11-05T11:45:00.000Z",
    favorite: false
  },
  {
    id: "prod-hammered-brass-kettle",
    name: "Hand-Hammered Antique Brass Water Pitcher",
    category: "Metalwork",
    description: "Beaten bell-metal brass shaped by rhythmic hammer strikes. Tin-lined inside (kalai) using age-old Ayurvedic culinary standards.",
    price: 95.00,
    wholesalePrice: 62.00,
    stock: 7,
    lowStockThreshold: 4,
    imageUrl: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80",
    tags: ["hammered brass", "kalai tin-lined", "thathera guild", "ayurvedic"],
    craftMeta: "Thathera Guild UNESCO • Hand-beaten 1,200 hammer strikes",
    status: "IN_STOCK",
    createdAt: "2026-11-02T13:10:00.000Z",
    favorite: true
  }
];

export const CATEGORIES = [
  { id: "all", labelKey: "allCrafts" },
  { id: "Ceramics", labelKey: "ceramics" },
  { id: "Woven Goods", labelKey: "wovenGoods" },
  { id: "Block Print", labelKey: "blockPrint" },
  { id: "Textiles", labelKey: "textiles" },
  { id: "Woodcraft", labelKey: "woodcraft" },
  { id: "Metalwork", labelKey: "metalwork" },
];

export const SAMPLE_IMAGES = [
  {
    label: "Ceramics / Mug",
    url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Woven Basket",
    url: "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Textile / Indigo",
    url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Silk Handloom",
    url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Carved Wood",
    url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
  },
  {
    label: "Hammered Metal",
    url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80"
  }
];
