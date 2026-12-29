# UX Research: Home Landing Page (`/`)

> **Page**: Home / Landing  
> **Route**: `/`  
> **Target Audience**: Public (Buyers, Sellers, Luxury Investors)  
> **Priority**: Core

---

## 1. Competitive Industry Study (Zillow, Compass, Sotheby's, Airbnb Luxe)
* **Compass & Sotheby's**: Hero section features full-bleed editorial imagery with an ultra-minimal floating search bar. Heavy branding and decorative text are suppressed in favor of high-impact photography of landmark estates.
* **Airbnb Luxe**: Curated architectural categories displayed as elegant cards/icons with counts or high-res preview imagery.
* **Rightmove & Zameen**: Prominent search options (location, price, category) with instant auto-suggestions.

## 2. User's Main Goal & Primary Action
* **Main Goal**: Explore luxury inventory immediately or launch a targeted search with zero friction.
* **Single Primary Action**: Execute search via the hero search bar (submits query to `/properties?search=...&category=...`).

## 3. Content & Components (Mapped to Backend)
* **Hero Search Widget**:
  * Keywords input -> maps to `search` query param in `GET /api/properties/search`.
  * Category dropdown -> maps to `category` (fetched via `GET /api/categories`).
  * Price range min/max -> maps to `minPrice` / `maxPrice`.
  * CTA Button: "Explore Properties".
* **Category Showcase Section**:
  * Carousel/Grid of 6 categories (`apartment`, `condo`, `house`, `villa`, `shop`, `office`) using `images` from `Category` model. Clicking links to `/category/[category]`.
* **Featured Curated Listings**:
  * 6 latest approved properties fetched via `GET /api/properties/search?limit=6`.
  * Uses `PropertyCard` component (`title`, `price`, `images[0]`, `address.city`, `address.country`, `size`, `type`, `views`).
* **Value Proposition / Trust Banner**:
  * Minimal 3-pillar feature list (Verified Luxury Listings, VIP Private Viewing Tours, Encrypted Direct Offer Negotiations).
* **Newsletter Subscription Footer**:
  * Email input with instant submit calling `POST /api/newsletter`.

## 4. State Handling & Edge Cases
* **Loading**: 6 skeleton property cards (`PropertyCardSkeleton`) and shimmering category tiles.
* **Empty / Zero Featured**: Clean banner: "New luxury estates arriving soon. Explore our search directory."
* **Error**: Fallback alert banner with "Unable to load featured estates. [Retry]" without breaking hero or navigation.
* **Edge Cases**:
  * Very long property titles: Clamped to 1 line with ellipsis.
  * Property without photos: Displays architectural placeholder with neutral luxury palette.

## 5. Responsive Behavior
* **Desktop (1440px)**: Floating horizontal search bar in hero; 3-column card grid; 6-column category row.
* **Tablet (768px)**: 2-row consolidated search card; 2-column card grid; 3-column category grid.
* **Mobile (375px)**: Compact vertical stacked search form; 1-column card stack; horizontal scrolling carousel for categories.

## 6. Accessibility (a11y)
* Semantic `<h1>` for page hero: "Exclusive Luxury Real Estate & Estates".
* Hero search input has explicit `<label htmlFor="hero-search" className="sr-only">Search properties</label>`.
* High contrast (minimum 4.5:1) for all button text on hero image overlay (dark semi-transparent scrim behind text).

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Use a dark scrim overlay (40% black) over the hero photo so white typography remains razor sharp on all devices.
* **DO**: Maintain 96px top/bottom spacing between homepage sections to create an expansive, breathy luxury atmosphere.
* **AVOID**: Dense badges, flashing tickers, countdown timers, or busy animated banners.
