# Phase 4 — Page Designs: Batch 1 (Public Core Screens Redesign)

**FigCraft File**: [`docs/frontend/luxus-design-system.figcraft`](file:///d:/Clones/nextJs/luxusRealState/Luxus%20Main/docs/frontend/luxus-design-system.figcraft)  
**Status**: Completed & Persisted (Batch 1-R Redesign)  
**Aesthetic Profile**: Architectural Editorial Minimalist (Warm Alabaster Canvas `#FAF9F5`, Deep Onyx `#141413`, Brushed Champagne Bronze `#A88242`, Limestone hairlines `#EBE8E1`, and Emil Kowalski 150ms interaction curves).

---

## 1. Batch 1 Scope & Structure

Batch 1 establishes the core public buyer experience across 3 primary routes. Each screen includes a Desktop frame (1440px), Mobile frame (375px), and Key States frame (Loading shimmer, zero results, off-market/delisted states):

| Screen | Route | FigCraft Page ID | Desktop Frame ID | Mobile Frame ID | Key States Frame ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Home / Landing** | `/` | `Page 218` | `Node 219` | `Node 369` | `Node 440` |
| **2. Properties Catalogue** | `/properties` | `Page 475` | `Node 476` | `Node 587` | `Node 623` |
| **3. Property Details** | `/properties/:id` | `Page 650` | `Node 651` | `Node 757` | `Node 803` |

---

## 2. Screen 1: Home / Landing Page (`/`)

### 2.1 Backend Endpoint Mapping
- `GET /api/properties?featured=true&limit=6`: Powers the "Curated Prime Residences" showcase grid.
- `GET /api/properties/search`: Powers the Hero Search location and category filters.
- `POST /api/newsletter`: Newsletter subscription form in the footer pre-banner.

### 2.2 Desktop Frame (`Node 219` — 1440px)
1. **Annotation Banner** (`Node 220`): Developer route & endpoint annotation pill.
2. **Global Navigation Bar** (`Node 222`):
   - Logo: "LUXUS" with gold diamond marker (Letter spacing 2px, font-weight 700).
   - Navigation links: "Properties", "Private Collection", "Advisory", "About".
   - Actions: Currency picker ("USD $"), Saved Properties Counter ("♡ (0)"), Primary CTA "Sign In" / "Seller Portal".
3. **Hero Section** (`Node 236`):
   - Headline: "Exceptional Living For Discerning Collectors" (48px / 56px line-height, bold).
   - Subtitle: "Curated portfolio of prime architectural estates, penthouses, and private islands across global capitals."
   - 4-Segment Floating Search Bar (`Node 240`):
     - Segment 1: Location (`London, UK • Mayfair & Knightsbridge`)
     - Segment 2: Property Type (`Penthouse, Villa, Estate`)
     - Segment 3: Price Range (`$10M — $50M+`)
     - Segment 4: Primary Gold CTA Button (`Explore Portfolio ➔`, `#D4AF37`).
4. **Architectural Categories Showcase** (`Node 252`):
   - 4 interactive category cards with count chips: "Penthouses (42)", "Waterfront (28)", "Historic Manors (19)", "Alpine Chalets (14)".
5. **Featured Residences Grid** (`Node 272`):
   - Section heading: "Curated Prime Residences" with "View All 142 Estates ➔" link.
   - 3-column card grid (`Node 276`):
     - Card 1: *The Grand Penthouse at One Hyde Park* ($18,500,000 • 5 Beds • 6 Baths • 6,400 sq ft).
     - Card 2: *Villa Bellissima, Lake Como* ($24,900,000 • 7 Beds • 8 Baths • 10,200 sq ft).
     - Card 3: *The Bel-Air Promontory* ($31,000,000 • 6 Beds • 9 Baths • 12,800 sq ft).
     - Hover states, verified badges, and quick-save bookmark toggles (`POST /api/saved-properties`).
6. **Value Pillars Section** (`Node 320`):
   - 3 pillars: "Institutional Due Diligence", "Direct Principal Access", "Encrypted Escrow Protection".
7. **Newsletter & Advisory Banner** (`Node 340`):
   - "Private Market Briefing": Weekly off-market acquisitions and global real estate indices (`POST /api/newsletter`).
8. **Luxury Minimalist Footer** (`Node 355`):
   - Brand manifesto, office directory (London, New York, Zurich, Dubai), legal links, AML/KYC disclosures.

### 2.3 Mobile Frame (`Node 369` — 375px)
- Stacked compact navigation with hamburger menu.
- Touch-optimized search modal trigger.
- Horizontal swipe category chips with snap scrolling.
- Full-width single-column property cards with 16px lateral padding.
- Condensed newsletter subscription card.

### 2.4 Key States Frame (`Node 440`)
- **Network / Server Error Banner**: Amber alert pill with `Retry` CTA (`GET /api/properties` 500 fallback).
- **Hero Shimmer Skeleton**: Pulse animation frames mirroring the 4-segment search bar.
- **Listing Cards Shimmer Grid**: 3 loading skeleton cards with shimmer image box and text placeholders.

---

## 3. Screen 2: Properties Catalogue & Search (`/properties`)

### 3.1 Backend Endpoint Mapping
- `GET /api/properties`: Full catalog search supporting query parameters:
  - `page`, `limit` (pagination)
  - `minPrice`, `maxPrice` (price bounds)
  - `propertyType` (PENTHOUSE, VILLA, MANSION, ESTATE, APARTMENT)
  - `bedrooms`, `bathrooms` (min threshold)
  - `city`, `country` (geographic filters)
  - `sortBy` (`price`, `createdAt`, `areaSqFt`), `sortOrder` (`asc`, `desc`)
- `POST /api/saved-properties`: Instant bookmarking from catalogue cards.

### 3.2 Desktop Frame (`Node 476` — 1440px Split-Screen)
1. **Annotation Banner** (`Node 477`): Route and filter query mapping.
2. **Compact Navigation Bar** (`Node 479`): 64px height sticky header.
3. **Filter Control Bar** (`Node 491`):
   - Full-text search input with clear icon.
   - Dropdown pills: "Price Range", "Property Type", "Bedrooms", "More Filters (Amenities, Year Built)".
   - Sorting dropdown: "Price: High to Low" (Default for luxury buyers).
   - View mode toggle: Split View (Default) vs Full Grid vs Map View.
4. **Split Body Container** (`Node 514` — 50% / 50% split):
   - **Left Listings Pane** (720px width, scrollable):
     - Results counter: "142 Prime Residences Found".
     - 2-column card grid with 4 luxury cards.
     - Pagination bar: "← Previous", Pages "1", "2", "3", "...", "12", "Next →".
   - **Right Map Pane** (`Node 555` — 720px width, sticky interactive dark map):
     - Interactive price pins: `$18.5M` (Active/Selected in Gold `#D4AF37`), `$24.9M`, `$31.0M`, `$14.2M`.
     - Active Pin Hover Preview Card: Mini thumbnail, title, price, and "View Estate ➔" link.
     - Map controls: Zoom (+/-), Map style (Satellite / Terroir / Clean Dark).

### 3.3 Mobile Frame (`Node 587` — 375px)
- Fixed search header with filter modal trigger button ("Filters • 3 active").
- Vertical single-column infinite-scroll listings.
- Sticky floating bottom pill: "🗺 Show Map (142)" allowing instantaneous switch between list and interactive map.

### 3.4 Key States Frame (`Node 623`)
- **Zero Results State**:
  - Empty state illustration icon.
  - Heading: "No Prime Residences Match Your Criteria".
  - Copy: "Adjust your price or bedroom thresholds, or clear your current filters to view available global estates."
  - Action CTA: Gold "Clear All Filters" button resetting URL search params to `/properties`.
- **Catalogue Loading State**:
  - Skeleton search bar.
  - 2-column pulse cards matching the left pane dimensions.

---

## 4. Screen 3: Property Details (`/properties/:id`)

### 4.1 Backend Endpoint Mapping
- `GET /api/properties/:id`: Loads full property model, image galleries, amenities, specifications, agent details, and listing status (`ACTIVE`, `UNDER_OFFER`, `SOLD`, `DELISTED`).
- `POST /api/tours`: Schedules in-person VIP private viewings or live video walkthroughs.
- `POST /api/offers`: Submits formal purchase offers with price, escrow deposit terms, and contingencies.
- `POST /api/saved-properties`: Saves estate to buyer's saved collection.

### 4.2 Desktop Frame (`Node 651` — 1440px)
1. **Annotation Banner** (`Node 652`): Action and mutation endpoint mappings.
2. **Navbar & Breadcrumbs** (`Node 654`):
   - Path: `Home / Properties / Penthouse / One Hyde Park`.
   - Actions: Share link modal trigger, Save to Collection counter, Sign In.
3. **Photo Mosaic Gallery** (`Node 662` — 520px height):
   - Main Exterior Photo (`Node 663` — 840px width) with "VERIFIED LANDMARK" gold badge.
   - Right 4-Photo 2x2 Grid (`Node 666` — 488px width):
     - Photo 2: Living Salon (`Node 667`)
     - Photo 3: Master Suite (`Node 668`)
     - Photo 4: Marble Bath (`Node 669`)
     - Photo 5: Skyline Terrace (`Node 670`) containing "📷 View All 24 Photos" floating pill (`Node 671`).
4. **Split Details Body Container** (`Node 673` — 1440px):
   - **Left Content Column** (`Node 674` — 824px width):
     - **Title & Location Block** (`Node 676`): Gold status tag "EXCLUSIVE PRIME PENTHOUSE", 32px bold title, verified address.
     - **Key Specs Strip** (`Node 680`): 5 distinct cards (5 Suites, 6 Full Baths, 6,400 sq ft, Penthouse Type, 2024 Built).
     - **Overview Section** (`Node 696`): Curated architectural narrative highlighting Italian Calacatta marble, 3.8m ceilings, wrap-around terrace, Lutron automation.
     - **Curated Amenities Grid** (`Node 699`): 9 items (Heated Infinity Pool, 24/7 Concierge, Helipad Access, Wine Vault, Spa & Sauna, Valet Parking, Smart Automation, Private Cinema, Technogym Suite).
     - **Location Highlights** (`Node 720`): Harrods (0.2 mi), Hyde Park Gates (0.1 mi), Knightsbridge Tube (0.2 mi).
     - **Broker Profile Card** (`Node 730`): Listed by *Lord Alistair Vance • Luxus Prime Private Office* with verified direct contact CTA.
   - **Right Action Column** (`Node 675` — 472px width):
     - **VIP Booking & Offer Sticky Card** (`Node 739`):
       - Price: `$18,500,000` + "Est. $84,500/mo • Guide Price • Freehold".
       - Segmented Tour Tabs: "In-Person VIP Tour" (active) vs "Live Video Walkthrough".
       - Date Picker Preview: "🗓 Preferred Date: 24 Oct (14:00 GMT)" with "Change ▾" control.
       - Primary Gold CTA: "Request VIP Viewing" (`POST /api/tours`).
       - Secondary Outline CTA: "Submit Purchase Offer" (`POST /api/offers`).
       - Escrow Security Note: Institutional escrow encryption & AML verification disclaimer.

### 4.3 Mobile Frame (`Node 757` — 375px)
- Back navigation header with share/save icons.
- Swipeable Photo Hero (`Node 763`) with "VERIFIED" badge and "📷 1 / 24" counter.
- Headline block with title, gold tag, price, and location.
- Horizontal scroll specs chips (Beds, Baths, sq ft).
- Condensed overview with expandable accordion.
- 4-item amenity grid.
- Broker mini card with one-touch phone dialer.
- **Sticky Floating Bottom Booking Bar** (`Node 797`): Fixed bottom bar displaying `$18,500,000` on the left and a gold "Book VIP Viewing" button on the right.

### 4.4 Key States Frame (`Node 803`)
- **Off-Market / Delisted State** (`Node 806`):
  - Badge: "STATUS: PRIVATELY CONCLUDED".
  - Headline: "This Residence is No Longer Publicly Available".
  - Body explaining private transaction conclusion.
  - CTAs: "Explore Available Residences" (Gold) and "Contact Private Office" (Outline).
- **Under Contract / Escrow Pending State** (`Node 815`):
  - Amber Badge: "🔒 UNDER CONTRACT • ESCROW OPEN".
  - Headline: "Purchase Agreement in Final Title Escrow Review".
  - Notice explaining that walkthroughs are suspended but institutional backup offers are accepted.
  - CTA: "Submit Backup Purchase Offer".

---

## 5. Self-Review Against Design Tokens & Rules

1. **8px Spacing Grid**: All paddings (16px, 20px, 24px, 28px, 32px, 48px, 80px), gaps (8px, 12px, 16px, 20px, 24px, 32px, 48px), and heights strictly adhere to the 8px multiplier system.
2. **Typography**: Clean hierarchy utilizing Inter (`Regular 400`, `Medium 500`, `SemiBold 600`, `Bold 700`) with proportional line-heights.
3. **Color Tokens**:
   - Neutral Dark: `#0F172A` (Primary text, dark frames, buttons)
   - Slate Text: `#64748B` (Secondary labels, breadcrumbs, descriptions)
   - Borders: `#E2E8F0` (1px subtle dividing lines)
   - Surface: `#FFFFFF` (Cards, navbar) & `#FAFAFA` (Canvas background)
   - Accent: Single Champagne Gold `#D4AF37` for verified badges, primary CTAs, price highlights.
4. **Backend Parity**:
   - No synthetic backend endpoints or speculative features were introduced.
   - Every filter in the catalogue maps directly to existing Prisma query parameters in `server_clone`.
   - Every CTA maps directly to a defined controller endpoint (`POST /api/tours`, `POST /api/offers`, `POST /api/saved-properties`, `POST /api/newsletter`).
