# Phase 5 — Frontend Implementation Roadmap & Architecture

> **Stack**: Next.js 15 (App Router) + TypeScript + Tailwind CSS 3.4 + Radix UI / shadcn + Redux Toolkit (RTK Query) + Socket.io + Leaflet
> **Design Parity**: 100% matched to `luxus-design-system.figcraft` (anti-slop Warm Alabaster, Deep Onyx, Brushed Champagne Bronze, Hairline Limestone)
> **Backend Parity**: Fully wired to Express/MongoDB backend (`server_clone/`)

---

## 1. Existing Frontend Conventions & Tooling Discovered

Our inspection of the existing [`luxusrealestate/`](file:///d:/Clones/nextJs/luxusRealState/Luxus%20Main/luxusrealestate) project identified the following architecture and strict conventions:

1. **Routing & Directory Layout**:
   - `src/app/(pages)/`: Route groups separating public, member, seller, and administrative surfaces.
   - `src/app/components/`: Modular component domains (`home`, `properties`, `admin`, `user`, `shadcn`, `layout`, `form`).
   - `src/app/lib/`: Redux store configuration and RTK Query feature slices (`auth`, `properties`, `chat`, `profile`, `scheduleTours`, `quotes`).
2. **Design System & Semantic Token Enforcement**:
   - Strict color linter (`scripts/check-hardcoded-colors.mjs`) ran during `npm run lint:design`.
   - **Zero hardcoded Hex colors** permitted in TSX/CSS files (except SVG brand assets or token definitions).
   - **Zero raw Tailwind utility palette classes** (e.g., `bg-blue-600`, `text-gray-700`, `border-stone-200`) permitted.
   - All styling must use semantic tokens: `bg-background`, `text-foreground`, `text-heading`, `text-body`, `bg-card`, `border-border`, `bg-primary`, `text-primary-foreground`, `bg-accent`, `text-accent-foreground`, etc.
3. **State Management & Network Layer**:
   - Redux Toolkit + RTK Query with custom `axiosBaseQuery.ts`.
   - Automatic JWT bearer injection, token expiration handling, and optimistic cache updates.
4. **Real-time & Geospatial**:
   - Socket.io client (`socketConnection.js` parity on `server_clone`).
   - React-Leaflet and Leaflet for geospatial property mapping.

---

## 2. Phase 5 Implementation Breakdown (In Order of Execution)

### Step 5.0: Design System Tokens & Global Primitives
* Update `src/app/globals.css` HSL variables to match the Warm Alabaster anti-slop palette:
  * `--background`: Warm Alabaster Plaster (`43 25% 97%` / `#FAF9F5`)
  * `--foreground`: Deep Onyx (`60 3% 8%` / `#141413`)
  * `--primary`: Deep Onyx (`60 3% 8%` / `#141413`)
  * `--accent`: Brushed Champagne Bronze (`38 44% 46%` / `#A88242`)
  * `--border`, `--input`: Hairline Limestone (`42 20% 90%` / `#EBE8E1`)
  * `--text-heading`: Deep Onyx (`60 3% 8%` / `#141413`)
  * `--text-body`: Warm Mineral Umber (`40 3% 28%` / `#4A4946`)
  * `--success`: Deep Emerald (`153 44% 21%` / `#1E4E38`)
  * `--destructive`: Subtle Terracotta (`0 74% 35%` / `#991B1B`)
  * `--warning`: Curatorial Amber (`24 82% 31%` / `#92400E`)
* Verify `tailwind.config.ts` mapping and run `npm run lint:design` to confirm zero violations.

### Step 5.1: Public Discovery Core (Batch 1 Parity)
* **Screen 1**: Homepage (`/`) — Hero architectural typography, curation philosophy, flagship property carousel, category explorer.
* **Screen 2**: Properties Catalogue (`/properties`) — Split list & interactive Leaflet map, filter pills, price/bedroom filters.
* **Screen 3**: Property Detail (`/properties/[id]`) — Photo grid gallery, spatial specs, floorplan inspector, private tour booking card.

### Step 5.2: Member Sanctuary & Auth Suite (Batch 2 Parity)
* **Screen 4 & 5**: Login & Register (`/login`, `/register`) — Editorial typography, tabbed email/Google OAuth authentication.
* **Screen 6**: Member Profile (`/user` or `/profile`) — Verification status, security, profile updates.
* **Screen 7**: Curatorial Vault (`/user/favorites`) — Saved properties grid with one-click inquiry.
* **Screen 8**: Saved Searches (`/user/saved-searches`) — Alert frequency and criteria management.
* **Screen 9**: Private Client Desk (`/contact`) — Inquiry submission with direct backend routing.

### Step 5.3: Real-Time Negotiation & Offer Escrow (Batch 3 Parity)
* **Screen 10**: Negotiation Console & Chat (`/chat`) — Real-time Socket.io thread, message status.
* **Screen 11 & 12**: Binding Offer Modal & Escrow Review — Formal legal offer submission, deposit calculation, status tracking.

### Step 5.4: Seller Portfolio & Listing Studio (Batch 4 Parity)
* **Screen 14**: Seller Dashboard (`/user/seller`) — Performance metrics, tour schedule, inquiry overview.
* **Screen 15**: Listing Creation Studio (`/user/seller/add-property`) — Multi-step wizard with file uploads and coordinate pickers.
* **Screen 16 & 17**: Seller Properties Table & Tour Schedule.

### Step 5.5: Admin Control & Curatorial Compliance (Batch 5 Parity)
* **Screen 19**: Admin Console (`/admin`) — Platform telemetry, pending audit queue.
* **Screen 20**: Curatorial Verification (`/admin/properties`) — Title deed review, AML verification, approval/rejection determination.
* **Screen 21**: Member Governance (`/admin/users`) — User moderation, WebSocket severing ban confirmation.
* **Screen 22**: Forensic Audit Repository (`/admin/logs`) — AuditLog inspection.
