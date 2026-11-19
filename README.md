# AIVA – Artisan Business Hub: Product Catalog Page

An AI-powered e-commerce inventory interface designed for traditional artisans, weavers, and micro-entrepreneurs with limited digital literacy. Matches the **Modern Artisan Heritage** design system (Stitch project `18349099568410495556`).

---

## 🎨 Design System & Palette

Crafted with warm handcrafted tones, large touch targets (minimum 44px), high-contrast earthy indicators, and serif typography:

| Token | Color Code | Application |
|---|---|---|
| **Primary** | `#293653` | Deep indigo navy: App bar, headers, dark buttons, text accents |
| **Secondary** | `#C65D3A` | Warm Terracotta: `+ Add Product` CTA, active filter chip, highlights |
| **Tertiary** | `#D6AB4F` | Mustard Gold: AI Virtual Studio badge, metrics, ratings |
| **Neutral** | `#302D29` | Warm charcoal: readable body typography |
| **Artisan Canvas** | `#FAF6F0` | Warm cream / off-white background |
| **Card Surface** | `#FFFFFF` | Crisp white cards with soft warm shadows |
| **Borders** | `#E8DFD3` | Soft natural beige borders |
| **Status (In-Stock)** | `#2F6A4F` | Muted sage/forest green badge |
| **Status (Low-Stock)** | `#C65D3A` | Earthy terracotta alert badge |
| **Status (Out-of-Stock)** | `#9E3834` | Muted brick red badge |
| **Display Font** | `Playfair Display` | Headlines and product names |
| **Body Font** | `Plus Jakarta Sans` | Body text, labels, and metadata |

---

## 📦 Features & Page Sections

1. **Top App Bar**:
   - AIVA logo with "Craft Heritage" tagline
   - Multilingual language switcher (English, Hindi, Tamil, Telugu, Kannada) via `i18next`
   - Notification bell with unread indicator
   - Master artisan seller profile
2. **Page Header**:
   - Dynamic item counter (`Product Catalog (X items)`)
   - High-contrast terracotta `+ Add Product` CTA button
3. **Live Search with Multilingual Voice Input**:
   - Real-time debounced query filtering across titles, categories, materials, and tags
   - Microphone input with browser Web Speech API & voice recognition feedback
4. **Horizontally Scrollable Category Chips**:
   - All Crafts, Ceramics, Woven Goods, Block Print, Textiles, Woodcraft, Metalwork
   - Active chip highlighted in terracotta `#C65D3A`
5. **Stats Strip**:
   - Active Batch value (dynamic calculation of total inventory value)
   - Low Batches count (items below threshold)
   - Fulfilled rate (98.4%)
6. **Product List / Responsive Grid**:
   - 1 column on mobile (~390px), 2 columns on tablet, 3–4 columns on desktop (1280px+)
   - 4:3 product image with stock badge and interactive favorite heart toggle
   - Category tag in small caps, serif title, retail and wholesale price
   - 2-line truncated description
   - Craft metadata pill (kiln temperature, reed count, dye origin)
   - **Inline Stock Stepper (+ / -)** with instant optimistic UI
   - **Action Row**: "AI Photo" Virtual Studio modal, "Edit", and "More" (⋯) menu (Delete, Update Stock, Update Price)
   - Loading skeletons, empty state with quick CTA, and error state with retry
7. **Studio Note Quote Card**:
   - Warm handcrafted testimonial and craft philosophy from Master Rameshwaram & Meera Devi (Varanasi)
8. **Fixed Bottom Navigation Bar**:
   - Dashboard, Products (active), AI Assistant, Settings

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ (tested on Node v24)
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## 🔄 Swapping Mock Data for the Real Backend

All product interactions flow through the clean service layer at `src/services/productApi.js`.

### Architecture:
- By default, `productApi.js` runs with `USE_MOCK = true`, storing data in `localStorage` seeded by 6 realistic artisan masterpieces (`src/data/mockProducts.js`).
- Modifications (adding crafts, inline stock increments, price edits, deletions) persist across page reloads.

### To Connect to Node/Express + Prisma Backend:

1. Create a `.env` file in the project root:
   ```env
   VITE_USE_REAL_API=true
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
2. In `vite.config.js`, you can also configure the development proxy if running backend and frontend on different ports:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     server: {
       proxy: {
         '/api': {
           target: 'http://localhost:5000',
           changeOrigin: true,
         }
       }
     }
   });
   ```
3. The Prisma schema model expected by the endpoints:
   ```prisma
   model Product {
     id                 String    @id @default(uuid())
     name               String
     category           String
     description        String
     price              Float
     wholesalePrice     Float?
     stock              Int       @default(0)
     lowStockThreshold  Int       @default(4)
     imageUrl           String
     tags               String[]
     craftMeta          String?
     status             String    @default("IN_STOCK")
     createdAt          DateTime  @default(now())
   }
   ```
4. Required API Endpoints:
   - `GET /api/products?search=&category=&sort=`
   - `GET /api/products/:id`
   - `POST /api/products`
   - `PATCH /api/products/:id/stock`
   - `PATCH /api/products/:id`
   - `DELETE /api/products/:id`

---

## 🌐 Internationalization (i18n)

Supported languages:
- **English** (`en`)
- **हिन्दी (Hindi)** (`hi`)
- **தமிழ் (Tamil)** (`ta`)
- **తెలుగు (Telugu)** (`te`)
- **ಕನ್ನಡ (Kannada)** (`kn`)

Translations are modularly organized in `src/i18n.js` and switch instantly without page refresh.
