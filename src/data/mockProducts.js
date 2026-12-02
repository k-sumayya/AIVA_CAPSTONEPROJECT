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
    description: "Wheel-thrown rustic terracotta earthenware mug with natural mineral finish. Hand-shaped from river clay and pit-kiln fired.",
    price: 2822,
    wholesalePrice: 1660,
    stock: 14,
    lowStockThreshold: 5,
    imageUrl: "/images/terracotta-mug.jpg",
    tags: ["wheel-thrown", "terracotta", "mineral glaze", "lead-free"],
    craftMeta: "Kiln Room C • Cone 10 Reduction fired • Natural river clay",
    status: "IN_STOCK",
    createdAt: "2026-11-14T10:30:00.000Z",
    batchId: "current-november-2026",
    batchName: "November 2026 Collection",
    batchStatus: "ACTIVE",
    launchedAt: "2026-11-01T00:00:00.000Z",
    archivedAt: null,
    favorite: true
  },
  {
    id: "prod-seagrass-basket",
    name: "Handwoven Natural Seagrass Storage Basket",
    category: "Woven Goods",
    description: "Sun-dried wild river seagrass tightly braided with organic jute cord. Features ergonomic hand-stitched vegan leather handles.",
    price: 4026,
    wholesalePrice: 2573,
    stock: 4,
    lowStockThreshold: 5,
    imageUrl: "/images/seagrass-basket.jpg",
    tags: ["eco-friendly", "seagrass", "handwoven", "natural dyes"],
    craftMeta: "Artisan Guild 4 • 18 hours hand-braiding • Sun-cured",
    status: "LOW_STOCK",
    createdAt: "2026-11-12T14:15:00.000Z",
    batchId: "current-november-2026",
    batchName: "November 2026 Collection",
    batchStatus: "ACTIVE",
    launchedAt: "2026-11-01T00:00:00.000Z",
    archivedAt: null,
    favorite: false
  },
  {
    id: "prod-indigo-blockprint",
    name: "Hand Block Printed Organic Indigo Throw",
    category: "Block Print",
    description: "Hand-carved teak wood stamps dipped in fermented natural indigo vat. Double-washed in flowing river water for soft drape.",
    price: 6308,
    wholesalePrice: 3984,
    stock: 9,
    lowStockThreshold: 4,
    imageUrl: "/images/indigo-blockprint.jpg",
    tags: ["indigo", "woodblock", "kashmiri flora", "organic cotton"],
    craftMeta: "Vat #12 Fermentation • Pure Indigofera tinctoria dye",
    status: "IN_STOCK",
    createdAt: "2026-11-10T09:00:00.000Z",
    batchId: "current-november-2026",
    batchName: "November 2026 Collection",
    batchStatus: "ACTIVE",
    launchedAt: "2026-11-01T00:00:00.000Z",
    archivedAt: null,
    favorite: true
  },
  {
    id: "prod-handloom-saree",
    name: "Chanderi Silk Handloom Saree with Zari",
    category: "Textiles",
    description: "Ultra-fine mulberry silk warp interwoven with pure muga cotton and real silver-gilded copper zari borders on traditional pit looms.",
    price: 15355,
    wholesalePrice: 10375,
    stock: 2,
    lowStockThreshold: 3,
    imageUrl: "/images/chanderi-saree.jpg",
    tags: ["handloom", "chanderi silk", "real zari", "heritage weave"],
    craftMeta: "Loom Shed 7 • 120 reed count • 42 days slow weaving",
    status: "LOW_STOCK",
    createdAt: "2026-11-08T16:20:00.000Z",
    batchId: "current-november-2026",
    batchName: "November 2026 Collection",
    batchStatus: "ACTIVE",
    launchedAt: "2026-11-01T00:00:00.000Z",
    archivedAt: null,
    favorite: false
  },
  {
    id: "prod-carved-teak-tray",
    name: "Heritage Floral Carved Teakwood Serving Platter",
    category: "Woodcraft",
    description: "Reclaimed sustainable plantation teakwood hand-chiseled with traditional jaali lattice motifs. Finished with cold-pressed walnut oil.",
    price: 5146,
    wholesalePrice: 3154,
    stock: 0,
    lowStockThreshold: 3,
    imageUrl: "/images/carved-teak-tray.jpg",
    tags: ["salvaged teak", "jaali carving", "food safe", "walnut oil"],
    craftMeta: "Woodshop Saharanpur • Single block seasoned timber",
    status: "OUT_OF_STOCK",
    createdAt: "2026-11-05T11:45:00.000Z",
    batchId: "current-november-2026",
    batchName: "November 2026 Collection",
    batchStatus: "ACTIVE",
    launchedAt: "2026-11-01T00:00:00.000Z",
    archivedAt: null,
    favorite: false
  },
  {
    id: "prod-hammered-brass-kettle",
    name: "Hand-Hammered Antique Brass Water Pitcher",
    category: "Metalwork",
    description: "Beaten bell-metal brass shaped by rhythmic hammer strikes. Tin-lined inside (kalai) using age-old Ayurvedic culinary standards.",
    price: 7885,
    wholesalePrice: 5146,
    stock: 7,
    lowStockThreshold: 4,
    imageUrl: "/images/brass-pitcher.jpg",
    tags: ["hammered brass", "kalai tin-lined", "thathera guild", "ayurvedic"],
    craftMeta: "Thathera Guild UNESCO • Hand-beaten 1,200 hammer strikes",
    status: "IN_STOCK",
    createdAt: "2026-11-02T13:10:00.000Z",
    batchId: "current-november-2026",
    batchName: "November 2026 Collection",
    batchStatus: "ACTIVE",
    launchedAt: "2026-11-01T00:00:00.000Z",
    archivedAt: null,
    favorite: true
  },
  {
    id: "prod-finished-festive-indigo-runner",
    name: "Festive Indigo Hand-Block Printed Table Runner",
    category: "Block Print",
    description: "A finished festive release featuring hand-carved motifs and natural indigo on soft cotton.",
    price: 3984,
    wholesalePrice: 2490,
    stock: 0,
    lowStockThreshold: 4,
    imageUrl: "/images/indigo-blockprint.jpg",
    tags: ["indigo", "table runner", "festive", "block print"],
    craftMeta: "Festive 2026 • Hand-block printed in natural indigo",
    status: "OUT_OF_STOCK",
    createdAt: "2026-10-04T09:00:00.000Z",
    batchId: "festive-2026",
    batchName: "Festive Collection 2026",
    batchStatus: "FINISHED",
    launchedAt: "2026-10-01T00:00:00.000Z",
    archivedAt: "2026-10-28T00:00:00.000Z",
    batchUnitsSold: 75,
    batchStockLeft: 0,
    favorite: false
  },
  {
    id: "prod-finished-monsoon-chai-set",
    name: "Monsoon Terracotta Chai Cup Set",
    category: "Ceramics",
    description: "A completed batch of four hand-shaped terracotta chai cups, fired in a traditional pit kiln.",
    price: 2656,
    wholesalePrice: 1660,
    stock: 0,
    lowStockThreshold: 4,
    imageUrl: "/images/terracotta-mug.jpg",
    tags: ["terracotta", "chai cups", "monsoon", "handmade"],
    craftMeta: "Monsoon 2026 • River clay • Pit-kiln fired",
    status: "OUT_OF_STOCK",
    createdAt: "2026-07-12T09:00:00.000Z",
    batchId: "monsoon-2026",
    batchName: "Monsoon Collection 2026",
    batchStatus: "FINISHED",
    launchedAt: "2026-07-01T00:00:00.000Z",
    archivedAt: "2026-09-10T00:00:00.000Z",
    batchUnitsSold: 120,
    batchStockLeft: 0,
    favorite: false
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
    label: "Terracotta Mug",
    url: "/images/terracotta-mug.jpg"
  },
  {
    label: "Woven Basket",
    url: "/images/seagrass-basket.jpg"
  },
  {
    label: "Indigo Block Print",
    url: "/images/indigo-blockprint.jpg"
  },
  {
    label: "Silk Handloom Saree",
    url: "/images/chanderi-saree.jpg"
  },
  {
    label: "Carved Teak Platter",
    url: "/images/carved-teak-tray.jpg"
  },
  {
    label: "Hammered Brass Pitcher",
    url: "/images/brass-pitcher.jpg"
  }
];
