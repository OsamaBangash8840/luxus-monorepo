# UX & Design Research: Shared Patterns & Component Inventory

> **Phase 2 Research Summary** for Luxus Real Estate  
> Output Target: `/docs/frontend/research/00-summary.md`  
> Input References: `/docs/frontend/01-backend-map.md`, `/docs/frontend/02-page-inventory.md`

---

## 1. Executive Summary & Design Tenets

Modern high-end luxury real estate platforms (e.g., Compass, Sotheby's International Realty, The Agency, Architectural Digest Real Estate, Airbnb Luxe) follow a strict philosophy:
1. **The Architecture & Photography Are the Artwork**: The UI must be an invisible stage. Over-styled widgets, gratuitous colors, and heavy borders detract from high-resolution imagery.
2. **Whitespace Is a Luxury Signifier**: Dense, cluttered layouts feel budget and transactional. Generous 8px-based whitespace (24px, 32px, 48px, 64px, 96px) communicates confidence and exclusivity.
3. **Typography-Driven Hierarchy**: Clean geometric/grotesque sans-serif (e.g. Inter / Outfit / Plus Jakarta Sans) paired with refined tabular figures for pricing and specs.
4. **Restrained Color System**:
   * Canvas: Warm white (`#FAFAFA` / `#F8F9FA`) and crisp surface white (`#FFFFFF`).
   * Neutrals: Deep rich black (`#0F1115`) for high-contrast headers, muted slate (`#64748B`) for metadata and secondary copy, and faint hairline dividers (`#E2E8F0`).
   * Single Accent: Refined Champagne Gold (`#D4AF37` / `#C5A880`) or Deep Royal Bronze used sparingly for primary actions, badges, and focus rings.

---

## 2. Shared Core Component Inventory (Building Blocks)

From the analysis across all 23 platform screens, the following shared UI primitives and domain components recur throughout the product:

### 2.1. Domain Components
* `PropertyCard`: Standard card for grid/carousel. Aspect ratio 4:3 or 16:10 image, status badge overlay (`For Sale`, `Under Offer`, `Sold`), favorite heart toggle button, price formatted with commas (`$4,500,000`), title, location snippet (`city, country`), core specs row (size, build year, category badge), and view count indicator.
* `PropertyCardSkeleton`: Pulse skeleton with matching aspect ratio, badge placeholder, and 3-line text skeleton.
* `PriceDisplay`: Formats numbers with localized currency symbols, distinct font weight, and handles edge cases.
* `StatusBadge`:
  * Market Status: `for sale` (neutral dark/champagne), `under offer` (amber/warm), `sold` (slate/muted).
  * Moderation Status (Admin/Seller): `pending` (amber), `approved` (emerald), `rejected` (rose/crimson).
* `AmenityTag`: Subtle pill/tag with minimal background and muted text.
* `CategoryBadge` / `CategoryCard`: Visual icon or banner tile representing one of the 6 backend categories (`apartment`, `condo`, `house`, `villa`, `shop`, `office`).
* `InteractiveMapWrapper`: Leaflet / Maplibre GL component with custom dark/monochrome map tiles, responsive zoom/pan, custom SVG price pins, and popup preview cards.
* `TourBookingWidget`: Date picker, 30-minute slot chips, Free vs. Premium ($50 USD VIP) toggle, and embedded Stripe Elements payment trigger.
* `ChatNegotiationThread`: Real-time chat list, typing indicators, read receipts, sender/receiver message bubbles, and interactive `OfferCard` (accept/counter/reject buttons, countdown timer to 7-day expiration).
* `EmptyState`: Minimal graphic/icon, friendly title, supportive description, and primary CTA (e.g. "Explore Properties", "Clear Filters").
* `PaginationBar`: Clean Previous / Next controls with page count (`Page X of Y`), jump buttons, and limit selector.

### 2.2. Foundational UI Primitives (shadcn/ui + Radix)
* `Button`: Primary (accent/black fill), Secondary (border stroke), Ghost (inline link/action), Destructive (rose/crimson), with integrated spinner for loading state.
* `Input` & `Textarea`: Border stroke, 8px padding, focus ring in accent color, clear helper text and validation error messages.
* `Select` / `DropdownMenu`: Native-feeling Radix primitives for single/multi-selection.
* `Dialog` / `Modal`: Centered glass backdrop modal for destructive actions, rejection reason inputs, and tour booking.
* `Tabs`: Clean segmented control with active bottom hairline or pill.
* `Avatar`: Circular image with fallback initials.
* `Toast` / `Alert`: Top-right notifications for API error/success feedback.

---

## 3. Global State Handling Guidelines

Every single screen in the application must strictly account for 5 states:

```
[ Loading ] ──> [ Empty / Zero Results ]
    │                      │
    ▼                      ▼
[ Success ] ◄── [ Error / Network Failure ]
    │
    ▼
[ Unauthorized / Forbidden (401/403) ]
```

1. **Loading State**: Never display a generic full-page spinner. Always render structural skeletons (`PropertyCardSkeleton`, table row skeletons, form field skeletons) matching the final layout to eliminate cumulative layout shift (CLS).
2. **Empty State**: Zero results in search, no favorites saved, no properties listed by seller, zero messages in conversation. Every empty state must have an instructive illustration/icon and a single action to recover.
3. **Error State**: Displays API error message from `ApiError.message` with a retry button. Form errors must highlight the exact input field with an inline explanation.
4. **No-Permission / 401 / 403 State**: Unauthenticated access to protected routes (`/profile`, `/favorites`, `/seller/*`, `/admin/*`) redirects to `/login?redirect=...` with a descriptive message. Banned users see an account deactivated banner.
5. **Edge Cases**:
   * *Missing Images*: Placeholder with elegant architectural silhouette and "No image provided".
   * *Extreme Titles / Descriptions*: Graceful truncation with CSS `line-clamp-2` on cards, expandable text on details.
   * *Extreme Pricing*: Formats large values without wrapping.

---

## 4. Universal Responsive Breakpoints

All views are structured around the 8px spacing system across 3 master viewports:

| Viewport | Screen Width | Layout & Navigation Adaptations |
| :--- | :---: | :--- |
| **Mobile** | `375px - 767px` | 1-column layout, sticky bottom bar for primary CTAs (e.g. "Schedule Tour" / "Contact Seller"), bottom-sheet modals, drawer navigation, map/list toggle switch on search. |
| **Tablet** | `768px - 1023px` | 2-column card grid, collapsible sidebars, 2-column detail page split (60% gallery/info, 40% sticky booking card). |
| **Desktop** | `1024px - 1440px+`| 3 to 4-column card grid, persistent filter sidebar, split-screen map & list view (50% list, 50% fixed interactive map on `/properties`), spacious dashboard sidebars (260px fixed). |

---

## 5. Universal Accessibility (a11y) Rules

1. **Color Contrast**: All text against background meets WCAG AA (minimum 4.5:1 for body copy, 3:1 for large headers and badges).
2. **Keyboard Focus**: Explicit `:focus-visible` styling using a 2px offset accent ring on all buttons, links, inputs, and card tiles.
3. **Screen Readers**: Descriptive `aria-label` for icon-only buttons (favorite heart, search clear, modal close, chat reaction emojis).
4. **Image Alt Text**: Property images must use descriptive alt text format: `"{Property Title} in {City}, {Country} - Photo {N}"`.
5. **Form Semantics**: Every input has an explicitly linked `<label htmlFor="...">`, `aria-describedby` for error hints, and `aria-invalid` state.
