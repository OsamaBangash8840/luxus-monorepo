# Phase 4 — Batch 4-R: Seller & Property Management Suite (Anti-Slop Modern Minimalist)

> **Design System**: `luxus-design-system.figcraft` (Page `1627`: `Page - Seller Suite (/seller)`)
> **Aesthetic Direction**: Anti-slop architectural minimalism — Warm Alabaster Plaster (`#FAF9F5`), Crisp White cards (`#FFFFFF`) with limestone hairline borders (`#EBE8E1`), Deep Onyx typography & controls (`#141413`), and Brushed Champagne Bronze accents (`#A88242`). Expansive whitespace, zero emoji clutter, and strict ≥44px touch targets.
> **Status**: **COMPLETE (All 5 Screens / Frames Redesigned & Saved)**
> **Backend Parity**: Verified against `server_clone/models/Property.js`, `server_clone/models/Tour.js`, `server_clone/controllers/seller.controller.js`, `server_clone/controllers/tour.controller.js`, `server_clone/routes/propertyRoutes.js`, and `server_clone/routes/tourRoutes.js`.

---

## Page & Frame Directory in FigCraft (Page `1627`)

| Screen | Route / Feature | FigCraft Node | Canvas Dimensions | Type / Description |
| :--- | :--- | :--- | :--- | :--- |
| **Screen 14** | `/seller/dashboard` | `Node 1628` | 1440px x 1080px | Master Seller Executive Console: Real-time KPIs (`totalPortfolioValue`, `totalViews`, `toursBooked`, `openOffers`), recent listing performance list, upcoming private viewing schedule card |
| **Screen 15** | `/seller/properties/new` & `[id]/edit` | `Node 1700` | 1440px x 1200px | Add / Edit Property Wizard: 4-step progressive stepper, full architectural spec inputs, GeoJSON coordinate locator, curated amenity toggles, RAW photography dropzone, real-time live catalogue card preview, and curatorial pre-flight compliance checklist |
| **Screen 16** | `/seller/properties` | `Node 1786` | 1440px x 1080px | My Listings Repository: Segmented status tabs (`All (6)`, `Live (4)`, `Pending (1)`, `Action Required (1)`), telemetry table (`views`, `saves`, `tours`), market state selector (`For Sale`, `Under Offer`), and integrated curatorial rejection reason banner with one-click re-submission |
| **Screen 17** | `/seller/tours` | `Node 1873` | 1440px x 1080px | Tour Requests & Schedule: VIP Fast-Track badges (`isPremium: true`), buyer dossier inspection, direct client messaging link, calendar sync (`iCal`), and one-click cancellation confirmation dialog (`DELETE /api/cancel/:id`) |
| **Screen 18** | Mobile Seller Suite | `Node 1937` | 375px x 1150px | Responsive mobile console: Quick portfolio metrics 2x2 grid, high-priority curatorial warning card, fast listing action, and single-tap appointment confirmation |

---

## 1. Technical Architecture & Backend Mapping

### 1.1 Seller Analytics & Telemetry (`seller.controller.js`)
* **Endpoint**: `GET /api/seller/stats`
* **Controller**: `getSellerStats`
* **Response Schema**:
  ```json
  {
    "success": true,
    "stats": {
      "listingCounts": {
        "approved": 4,
        "pending": 1,
        "rejected": 1,
        "total": 6
      },
      "totalViews": 24850,
      "toursBooked": 8,
      "openOffers": 3,
      "totalValue": 75250000
    }
  }
  ```

### 1.2 Property Management & Compliance Pipeline (`property.controller.js`)
* **`POST /api/properties`**:
  * Multipart form upload handled by multer.
  * Fields: `title`, `description`, `price`, `type` (Villa, Penthouse, Chalet), `category` (Modern Architectural Estate, Waterfront, etc.), `buildYear`, `size` (interior living sq.ft), `lotSize` (acres / sq.ft), `amenities` (array of curated tags), `images` (array of uploaded URLs).
  * Address Object: `{ street, city, state, zipCode, country }`.
  * Spatial GeoJSON: `{ type: "Point", coordinates: [lng, lat] }`.
  * Newly created properties default to `status: 'pending'` and are queued for Curatorial Compliance Verification before appearing on `/properties`.
* **`GET /api/user/properties`**:
  * Returns authenticated user's portfolio with full telemetry (`views`, `saves`, `tours`, `rejectionReason`).
* **`PUT /api/properties/:id`**:
  * Edit asset details or re-submit rejected listings with revised documents.
* **`DELETE /api/properties/:id`**:
  * De-list or purge asset from registry.

### 1.3 Private Viewing Schedule & VIP Fast-Track Tours (`tour.controller.js`)
* **`GET /api/available-slots`**:
  * Retrieves verified seller viewing windows.
* **`POST /api/schedule-tour`**:
  * Fields: `propertyId`, `name`, `email`, `phone`, `date`, `startTime`, `endTime`, `message`, `isPremium`.
  * If `isPremium: true`, buyer has paid the concierge expedite fee via Stripe, activating the gold `VIP Fast-Track Client` badge.
* **`DELETE /api/cancel/:id`**:
  * Cancels the scheduled tour, releases the calendar time window, dispatches an automated cancellation notification to the client via WebSockets/email, and triggers a Stripe escrow refund if applicable.

---

## 2. Visual Component & Interaction Details

### Screen 14: Seller Dashboard (`/seller/dashboard`)
* **Top Navigation Bar**: LUXUS brand wordmark in Bold Obsidian `#0F172A`, gold-bordered `SELLER PORTAL` pill (`#FAF5E8` background, `#D4AF37` hairline border), primary links (`Dashboard`, `My Listings (6)`, `Tours (8)`, `Negotiations`), `+ List Property` button, and profile menu.
* **Portfolio Performance KPI Cards**:
  1. *Total Portfolio Value*: `$75,250,000` (`4 Approved · 1 Pending · 1 Rejected`)
  2. *Total Buyer Views*: `24,850` (`+18.4% this month`)
  3. *Scheduled Viewings*: `8 Active Tours` (`3 Tours this week`)
  4. *Open Negotiations*: `3 Offers` (`Latest: $32.0M pending`)
* **Portfolio Showcase & Actions**: Quick view of active listings with status badges (`Approved` `#ECFDF5`, `Pending Review` `#FFFBEB`) and upcoming VIP tours schedule widget with 1-click confirmation.

### Screen 15: Add / Edit Property Wizard (`/seller/properties/new`)
* **Step Navigation**: 4-phase horizontal progress bar:
  1. `01. Core Specifications & Pricing` (Active Obsidian pill)
  2. `02. Location & Geographic GeoJSON` (Slate hairline)
  3. `03. Spatial Metrics & Amenities`
  4. `04. Media Gallery & Verification`
* **Form Inputs**:
  * Headline: "The Bel-Air Promontory Estate"
  * Valuation & Category: `$42,500,000 USD` / `Modern Architectural Estate ▼`
  * Architecture & Year: `Villa / Mansion ▼` / `2024`
  * Physical & Spatial GeoJSON: `10771 Bellagio Road, Los Angeles, CA` + `[ -118.4468, 34.0837 ] 📍`
  * Metric Footprint: `Living: 14,200 sq.ft` · `Lot: 2.40 Acres` · `7 Beds` · `11 Baths`
  * Curated Amenities: Chip selectors with checkmarks (`Infinity Pool`, `Private Helipad`, `Sommelier Cellar`, `Wellness Spa`, `Guardhouse`).
  * Photography Dropzone: Drag-and-drop container for RAW, TIFF, and 4K JPG imagery with uploaded file telemetry (`4 files uploaded · 142 MB`).
* **Live Catalogue Card Preview & Pre-Flight Gate**:
  * Real-time reactive preview card showing how the estate will render on the global public catalogue with `⏳ PENDING COMPLIANCE` badge.
  * Curatorial checklist showing verified status for Deed Registry, FinCEN Escrow, GeoJSON spatial points, and photography resolution.

### Screen 16: My Listings Manager (`/seller/properties`)
* **Filter Bar**: `All Properties (6)`, `Live & Approved (4)` (Green), `Pending Review (1)` (Amber), `Action Required (1)` (Red), and live search filter.
* **Data Table**: Columns for `Property Asset & Location`, `Valuation`, `Compliance Status`, `Market State`, `Telemetry & Tours`, and `Actions`.
* **Action Required & Curatorial Audit Notification**:
  * Dedicated alert container for rejected/revision-required assets (`Villa Cap Ferrat Riviera`, `$36,000,000 USD`).
  * Highlights precise curatorial reason: *"Cadastral registration certificate expired in 2023. Please upload an updated notarized certificate of ownership to satisfy AML/FinCEN compliance and resume global syndication."*
  * Features `Fix & Resubmit` one-click flow.

### Screen 17: Tour Requests Schedule (`/seller/tours`)
* **Filters & View Options**: `Upcoming Tours (5)`, `⭐ VIP Fast-Track (2)`, `Completed (18)`, `Cancelled (2)`, plus `📅 Sync Calendar / iCal` CTA.
* **Tour Dossiers**:
  * Appointment date/time window.
  * Client contact details (`Lord Julian Sterling`, `sterling.j@sovereign-holdings.co.uk`, phone).
  * VIP Tier badge with gold styling for `isPremium: true` paid reservations.
  * Client arrival notes (e.g., helicopter arrival, private surveyor).
  * Inline triggers: `[ Confirm ]`, `[ Cancel ]`, `[ Message Client ]`.
* **Cancellation Preview Modal**: Demonstrates `DELETE /api/cancel/:id` confirmation with impact details (automatic slot release, WebSocket notification, and Stripe refund execution).

### Screen 18: Mobile Seller Suite (375px)
* **Mobile Experience**:
  * Top bar with LUXUS wordmark, gold SELLER pill, and drawer trigger.
  * 2x2 condensed KPI dashboard (`Live Assets: 4`, `Global Views: 5,380`).
  * Full-width `+ Add New Property Listing` primary CTA.
  * Vertical listings feed with instant status tags.
  * Upcoming viewing card featuring 1-tap `[ Confirm Booking ]` and `[ Message Client ]` triggers.

---

## 3. Design Tokens & Styling Applied

| Token | Hex Value | Usage |
| :--- | :--- | :--- |
| **Deep Onyx** | `#141413` | Primary typography, headers, high-emphasis buttons |
| **Warm Alabaster Canvas** | `#FAF9F5` | Page body background |
| **Crisp White Card** | `#FFFFFF` | Form containers, data table containers, preview cards |
| **Brushed Champagne Bronze** | `#A88242` | Primary submit button (`#1764`), eyebrow badges, border accents |
| **Limestone Hairline** | `#EBE8E1` | Borders, table dividing lines, input strokes |
| **Warm Mineral Umber** | `#4A4946` | Secondary typography, form labels, metadata |
| **Deep Emerald** | `#1E4E38` / `#EAF4EF` | Approved / Live status pill and text |
| **Curatorial Amber** | `#92400E` / `#FEF3C7` | Pending review status pill and text |
| **Subtle Terracotta** | `#991B1B` / `#FDF2F2` | Rejected / revision required alerts and fix triggers |

---

## 4. Batch 4-R Review & Next Steps

All 5 screens of Batch 4-R are complete, fully documented, and saved in `luxus-design-system.figcraft`.

* **Phase 4 Status**:
  * Batch 1: Completed (Screens 1–3: Home, Catalogue, Details)
  * Batch 2: Completed (Screens 4–9: Login, Register, Profile, Favorites, Saved Searches, Contact)
  * Batch 3: Completed (Screens 10–13: Chat Inbox, Active Negotiation Thread, Make Offer Modal, Escrow Review)
  * Batch 4: **COMPLETED** (Screens 14–18: Seller Dashboard, Add/Edit Property Wizard, My Listings Manager, Tour Requests Schedule)
* **Upcoming Next Phase / Batch Options**:
  * **Option A**: Proceed to **Batch 5: Admin & Curatorial Compliance Suite** (Screens 19–23: Admin Console, Property Audit Queue, User Management, Escrow Ledger, Content CMS).
  * **Option B**: Proceed to **Phase 5: Next.js Frontend Code Implementation** for Batches 1 through 4.
