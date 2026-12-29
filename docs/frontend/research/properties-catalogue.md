# UX Research: Properties Catalogue & Search Page (`/properties`)

> **Page**: Properties Catalogue & Search  
> **Route**: `/properties`  
> **Target Audience**: Public (Buyers, Renters, Investors)  
> **Priority**: Core

---

## 1. Competitive Industry Study (Zillow, Redfin, Compass, Rightmove)
* **Redfin & Zillow**: Modern real estate search uses a split-screen layout (50% scrollable listings list on the left, 50% fixed interactive map on the right). Map pins display the formatted price (e.g. "$4.5M"). Hovering a pin highlights the corresponding card and vice-versa.
* **Compass**: Clean horizontal filter bar at the top with quick pills (Price, Category, Location) and an "All Filters" drawer for extended options.
* **Mobile Pattern**: Floating pill button "Map / List" toggle at the bottom center of the screen to switch seamlessly between map and list views without page reload.

## 2. User's Main Goal & Primary Action
* **Main Goal**: Find properties matching specific criteria (price, location, category) and view their geographic distribution.
* **Single Primary Action**: Filter/browse listings and click a property card to inspect details.

## 3. Content & Components (Mapped to Backend)
* **Search & Filter Controls**:
  * Free text search -> `search` param in `GET /api/properties/search`.
  * Location query -> `location` param (searches street, city, state, zipCode, country).
  * Price range slider/inputs -> `minPrice` and `maxPrice`.
  * Category selector -> `category` param (populated via `GET /api/categories`).
  * "Save Search" button (for logged-in users) -> triggers `POST /api/saved-searches`.
* **Results Header**:
  * Total matching count (`pagination.total`).
  * Active filter chips with one-click "clear" (x) buttons.
  * View toggle (Grid / Split-Screen Map).
* **Property Grid / List**:
  * Cards showing `images[0]`, `price`, `title`, `address.city`, `size`, `type`, `views`, favorite heart button (`POST /api/favorites/:id`).
* **Interactive Map**:
  * Leaflet / Maplibre GL map reading `location.coordinates` (`[lng, lat]`).
  * Custom price pins. Clicking a pin opens a compact preview card with photo, price, and link.
* **Pagination Controls**:
  * Previous / Next buttons, page number indicator (`Page {page} of {pages}`), limit selector (`10`, `20`).

## 4. State Handling & Edge Cases
* **Loading**: Grid of 6 pulsing `PropertyCardSkeleton` components while map displays a subtle loading bar.
* **Empty / Zero Results**:
  * Title: "No properties found matching your criteria".
  * Description: "Try broadening your price range, searching a different city, or clearing some filters."
  * Action: "Clear All Filters" button.
* **Error**: "We encountered an issue loading listings. [Try Again]" with toast alert.
* **Edge Cases**:
  * Single result: Map centers and zooms directly to the single property coordinate.
  * Rapid filter adjustments: Debounce text search queries by 400ms to prevent request flooding.

## 5. Responsive Behavior
* **Desktop (1440px)**: Split-screen 50% left card grid (2-column inside the 50% container), 50% right sticky interactive map. Filter bar sticky along top.
* **Tablet (768px)**: Full-width 2-column card grid with map toggle button in the header.
* **Mobile (375px)**: Full-width single-column cards with sticky bottom pill button: "Show Map" / "Show List". Filters open in a slide-up bottom sheet.

## 6. Accessibility (a11y)
* Live region `aria-live="polite"` announcing "Displaying {total} properties found".
* Map markers are keyboard accessible and navigable via Tab, triggering the preview card on Enter/Space.
* Price inputs have clear accessible labels: "Minimum Price in USD", "Maximum Price in USD".

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Keep map pin design ultra-minimal: a clean white pill with dark typography showing abbreviated price (`$2.4M`), turning champagne accent when active.
* **DO**: Hide complex granular filter inputs inside an elegant slide-over drawer to keep the top bar uncluttered.
* **AVOID**: Heavy drop shadows or colored borders around property cards; use a 1px subtle hairline `#E2E8F0` and smooth hover lift.
