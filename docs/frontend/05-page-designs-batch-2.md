# Phase 4 · Batch 2-R — Auth & User Suite (Anti-Slop Modern Minimalist)

> **Design System**: `luxus-design-system.figcraft`
> **Aesthetic Direction**: Anti-slop architectural minimalism — Warm Alabaster Plaster (`#FAF9F5`), Crisp White cards (`#FFFFFF`) with limestone hairline borders (`#EBE8E1`), Deep Onyx typography (`#141413`), and Brushed Champagne Bronze accents (`#A88242`). Expansive whitespace, zero emoji clutter, and strict ≥44px touch targets.
> **Status**: **COMPLETE (All 6 Screens Redesigned & Saved)**
> **Backend Parity**: Verified against `server_clone` controllers, routes, and Mongoose models (`User.js`, `Favorite.js`, `SavedSearch.js`, `Contact.js`).

---

## Page & Frame Directory in FigCraft

| Screen | Route | FigCraft Page | Desktop Frame (1440px) | States & Modals Frame (680px) | Mobile Frame (375px) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Screen 4** | `/login` | Page `822` | `Node 948` | `Node 991` | Integrated in `948` |
| **Screen 5** | `/register` | Page `822` | `Node 1007` | `Node 1063` | Integrated in `1007` |
| **Screen 6** | `/profile` | Page `1099` | `Node 1100` | `Node 1163` | `Node 1179` |
| **Screen 7** | `/favorites` | Page `1206` | `Node 1207` | `Node 1280` | `Node 1293` |
| **Screen 8** | `/saved-searches` | Page `1312` | `Node 1313` | `Node 1368` | `Node 1382` |
| **Screen 9** | `/contact` | Page `1398` | `Node 1399` | `Node 1446` | `Node 1455` |

---

## 1. Global Visual & Interaction Specifications

* **Grid & Layout**: 1440px desktop with 1120px centered maximum-content container, strict 8px rhythm.
* **Canvas & Surfaces**: Primary canvas Warm Alabaster `#FAF9F5`, cards `#FFFFFF` with feather-light border `1px solid #EBE8E1` and `12px` corner radius. Architectural dark panels `#121211`.
* **Accent & Branding**: Deep Onyx `#141413` for primary action buttons, nav pills, and high-emphasis labels. Brushed Champagne Bronze `#A88242` for high-intent conversion CTAs (e.g. Concierge Inquiry) and active badges. Sage/Emerald `#EAF4EF` / `#1E4E38` for verified member tags. Subtle terracotta `#FDF2F2` / `#991B1B` for destructive alerts.
* **Form Inputs**: 48px height (≥44px minimum touch target), 8px corner radius, `#FFFFFF` fill, 1px `#EBE8E1` border, 13px Medium labels in Warm Mineral Umber (`#4A4946`), and 14px regular values. Focus state: 1.5px `#141413` stroke with subtle outer ring. Zero decorative emoji clutter.

---

## 2. Screen-by-Screen Technical Specifications

### Screen 4 — Login (`/login`) · Page `822`
* **Endpoints**: `POST /api/login` `{email, password}` · `GET /api/auth/google` · `POST /api/forget-password` `{email}` · `POST /api/resend-verification` `{email}`
* **Components**:
  * Left editorial exhibition showcase with tracked wordmark `LUXUS`, `● OFF-MARKET RESIDENCES` status pill, and featured estate exhibition card (`Villa Solstice · Cap d'Antibes`, `$34.5M`).
  * Right form sanctuary with Google SSO, email & password fields, show/hide password toggle, and primary CTA `Sign In to Private Portal →`.
* **States & Modals (`Node 991`)**:
  * 401 Bad Credentials banner: *"Invalid email or password."*
  * 403 Unverified Email banner: *"Please verify your email before signing in."* + **Resend email** CTA.
  * 403 Suspended Account dialog: *"This account has been suspended by an administrator."* with **Back to Home** and **Contact Support →** links.
  * 200 Password Reset notice: *"Password reset link sent to your registered email."*

### Screen 5 — Register (`/register`) · Page `822`
* **Endpoints**: `POST /api/register` `{username, email, password, role, phone?}` · `GET /api/auth/google` → `POST /api/complete-google-signup` `{token, role, username}`
* **Components**:
  * Buyer vs. Seller selectable role cards (`role ∈ {'buyer', 'seller'}`).
  * Live password requirements checklist: **8+ characters**, **one number**, **one uppercase letter** (matching backend `/^(?=.*[A-Z])(?=.*[0-9])/` regex).
  * Username input (3–30 chars), Email address, Optional phone input (10–15 chars).
* **States & Modals (`Node 1063`)**:
  * 400 Field Validation error: *"Please provide a valid email address."*
  * 400 Conflict banner: *"Email already registered. Sign in instead?"*
  * 201 Account Created verification card: *"Check your inbox to verify your email"* with **Go to Sign In** and **Resend verification email** link.
  * Google OAuth completion card: Prompt for username and role selection before activating token.

### Screen 6 — User Profile (`/profile`) · Page `1099`
* **Endpoints**: `GET /api/profile` · `PUT /api/profile` `{username, phone}` · `DELETE /api/logout`
* **Desktop Frame (`Node 1100`)**:
  * Left Identity Card: Avatar with member initials, display name, verified member pill (`#EAF4EF` / `#1E4E38`), registered role (`Buyer` or `Seller`), quick stats block (Saved properties, Tour requests, Offers), and `Sign Out of Session` button.
  * Right Settings Card:
    * Editable Fields: `username` (3–30 characters), `phone` (10–15 digits).
    * Read-Only Fields: `email` (locked with security icon; note indicating email change requires concierge verification).
    * Primary CTA: `Save Profile Changes` (`PUT /api/profile`).
    * Security & Credentials: Password update status + `Change Password` action.
* **States & Modals (`Node 1163`)**:
  * Success toast: *"✓ Profile information updated successfully."*
  * Validation error banner: *"⚠ Invalid mobile number: must contain 10 to 15 digits."*
  * Sign Out Confirmation modal: *"Sign Out of Luxus?"* with Cancel vs. Destructive Confirm.
* **Mobile Frame (`Node 1179`)**: Compact 375px responsive card layout.

### Screen 7 — My Saved Favorites (`/favorites`) · Page `1206`
* **Endpoints**: `GET /api/favorites` · `DELETE /api/favorites/:propertyId` · `POST /api/favorites/:propertyId`
* **Desktop Frame (`Node 1207`)**:
  * Header with active count pill: `♥ Saved (3)`.
  * Filter pills: `All (3)`, `Villas (2)`, `Penthouses (1)`.
  * Sort dropdown: `Price: High to Low`.
  * 3-Column Luxury Property Cards Grid (352px width each):
    * High-resolution image canvas with floating status badge (`For Sale`, `Under Offer`).
    * Active red heart icon (`♥`) with one-click removal trigger.
    * Price typography, listing title, architectural metrics (`Beds · Baths · SQ.FT`), and location tag.
    * Action row: `View Residence →` and subtle `Remove` link.
* **States & Modals (`Node 1280`)**:
  * Removal feedback toast with live `Undo` action.
  * Zero-Favorites empty state: Elegant outline heart glyph, informative copy, and direct `Browse Catalogue →` CTA.
* **Mobile Frame (`Node 1293`)**: Single-column responsive card stream.

### Screen 8 — Saved Searches & Market Alerts (`/saved-searches`) · Page `1312`
* **Endpoints**: `GET /api/saved-searches` · `DELETE /api/saved-searches/:id` · `POST /api/saved-searches` `{name, filters}`
* **Desktop Frame (`Node 1313`)**:
  * Stack of active saved searches with metadata:
    * Search title (e.g. `Côte d'Azur Prime Waterfront`, `London Mayfair Penthouses`).
    * Active Alert Pill: `● Daily Alert Active` / `● Instant Alert Active`.
    * Active Filter Chips: Location, Price range, Minimum bedrooms, Property type.
    * Notification telemetry: `Last alert sent: Yesterday at 09:30 AM · Created on Oct 12, 2025`.
    * Actions: `Run Search →` (direct link to `/properties?filtered`) and `Delete` trigger.
* **States & Modals (`Node 1368`)**:
  * Save Search Criteria modal dialogue (prompted from catalogue filters to input search name and activate alerts).
* **Mobile Frame (`Node 1382`)**: 375px responsive card stack.

### Screen 9 — Contact Concierge (`/contact`) · Page `1398`
* **Endpoints**: `POST /api/submit` `{name, email, mobile, message}` · `POST /api/newsletter` `{email}`
* **Desktop Frame (`Node 1399`)**:
  * 2-Column Split Advisory Layout:
    * Left Advisory Panel (`#121211`): Global Headquarters Mayfair address, direct telephone, confidential concierge email, operating hours, non-disclosure notice, and newsletter subscription box.
    * Right Contact Inquiry Form (`#FFFFFF`): Full Name (`name`), Email Address (`email`), Mobile Number (`mobile`), and Message Textarea (`message`).
    * Primary CTA: `Dispatch Confidential Inquiry →`.
* **States & Modals (`Node 1446`)**:
  * Success Card: *"Your Confidential Inquiry Has Been Received. A senior partner will contact you within 2 business hours."*
  * Error Banner: *"⚠ Invalid mobile number: must match international format (+44 20 7946 0000)."*
* **Mobile Frame (`Node 1455`)**: Full responsive 375px concierge inquiry form.

---

## 3. Batch 2 Review & Next Steps

All 6 screens of Batch 2 are complete, fully documented, and saved in `luxus-design-system.figcraft`.

* **Phase 4 Status**:
  * Batch 1: Completed (Screens 1–3: Home, Catalogue, Details)
  * Batch 2: **COMPLETED** (Screens 4–9: Login, Register, Profile, Favorites, Saved Searches, Contact)
* **Upcoming Next Phase / Batch Options**:
  * **Option A**: Proceed to **Batch 3: Real-Time Chat & Offers Suite** (Screens 10–13: Chat Inbox, Active Negotiation Thread, Submit Offer Modal, Counter-Offer & Escrow Review).
  * **Option B**: Proceed to **Batch 4: Seller & Property Management Suite** (Screens 14–18: Seller Dashboard, Add/Edit Property Wizard, My Listings Manager, Tour Requests Schedule).
  * **Option C**: Proceed to **Phase 5: Next.js Frontend Code Implementation** for Batches 1 & 2.
