# UX Research: Property Details Page (`/properties/[id]`)

> **Page**: Single Property Details  
> **Route**: `/properties/[id]`  
> **Target Audience**: Public (Prospective Buyers, VIP Clients)  
> **Priority**: Core

---

## 1. Competitive Industry Study (Compass, Airbnb Luxe, Sotheby's)
* **Airbnb Luxe & Compass**: Hero mosaic gallery: 1 large dominant photo on the left, 4 smaller supporting photos in a 2x2 grid on the right, with a "View all {N} photos" pill button in the bottom right corner. Clicking opens a full-screen cinematic lightbox gallery.
* **Sticky Action Sidebar**: As the user scrolls through architectural description, floor plan specs, and amenities, a floating sidebar card stays sticky on the right displaying price, status, tour scheduling selector, and direct contact buttons.
* **Information Architecture**:
  1. Gallery Mosaic
  2. Header (Title, Location, Price, Status Badge, Share/Favorite Actions)
  3. Key Specifications Bar (Size, Build Year, Lot Size, Category, Property Type)
  4. Editorial Description
  5. Amenities Grid (Categorized with minimal clean icons)
  6. Geospatial Map & Neighborhood Pin
  7. Verified Seller / Owner Profile Card
  8. Ratings & Client Reviews List (with submit review form)
  9. Related Properties in Category Carousel

## 2. User's Main Goal & Primary Action
* **Main Goal**: Evaluate the property's aesthetics, specifications, and location, and initiate direct engagement with the seller.
* **Single Primary Action**: Book a Private Viewing Tour (via `TourBookingWidget`) or Initiate Direct Negotiation (`joinConversation`).

## 3. Content & Components (Mapped to Backend)
* **Gallery & Hero**:
  * Array `images: string[]` rendered in 5-photo mosaic or single large slider if < 5 photos.
* **Header & Specs**:
  * `title`: String
  * `price`: Number (formatted e.g. `$12,850,000`)
  * `status`: Badge (`approved`)
  * `propertyStatus`: Badge (`for sale`, `under offer`, `sold`)
  * `address`: `{ street, city, state, zipCode, country }`
  * Specs: `size` (e.g. "8,500 sq ft"), `lotSize`, `buildYear`, `type`, `views` count.
  * Favorite toggle: `POST /api/favorites/:id` / `DELETE /api/favorites/:id`.
* **Sticky Booking / Contact Card**:
  * Free / VIP Premium Tour selector.
  * Live slot picker (`GET /api/available-slots`).
  * "Schedule Tour" CTA -> triggers tour booking modal.
  * "Make an Offer / Message Seller" CTA -> launches real-time chat with seller.
* **Reviews Section**:
  * Fetched via `GET /api/properties/:id/reviews`. Displays average rating score, star breakdown, and individual review cards (`name`, `rating`, `message`, `createdAt`).
  * Add Review form (for authenticated users) -> `POST /api/properties/:id/reviews`.
* **Related Listings**:
  * Fetched via `GET /api/properties/:id/related` (up to 3 properties in the same category).

## 4. State Handling & Edge Cases
* **Loading**: Full-page layout skeleton (mosaic skeleton, header skeleton, 2-column description & sticky card skeleton).
* **Not Found (404)**: Clean centered empty state: "Property Not Found or Listing Removed" with a button to "Return to Browse Properties".
* **Single Image Property**: Gracefully falls back from 5-photo mosaic to a full-width 16:9 hero banner with lightbox zoom.
* **Property Under Offer / Sold**:
  * Primary CTA changes: "Under Offer" or "Sold" badge replaces active booking; scheduling is disabled or flagged.
* **Seller Viewing Own Listing**: Sticky card shows "Manage Listing / Edit Property" button pointing to `/seller/properties/[id]/edit` instead of booking.

## 5. Responsive Behavior
* **Desktop (1440px)**: 5-photo mosaic gallery; 2-column content layout (65% left description/amenities/map/reviews, 35% right sticky booking sidebar).
* **Tablet (768px)**: 2x2 photo collage; 2-column layout or stacked with fixed bottom bar.
* **Mobile (375px)**: Swipeable single-photo carousel with pagination dots (`1 / 14`); full-width content stack; sticky bottom bar with price and "Schedule Tour" button.

## 6. Accessibility (a11y)
* Full keyboard navigation for lightbox gallery (Left/Right arrows to cycle, Esc to close).
* Star ratings have descriptive labels (`aria-label="Rated 5 out of 5 stars"`).
* Sticky bar does not obscure content on small mobile viewports (safe-area padding).

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Give property photographs 60vh vertical dominance on page load; luxury buyers make emotional decisions on imagery.
* **DO**: Use clean monochromatic icon outlines for amenities (e.g., Infinity Pool, Wine Cellar, Private Helipad).
* **AVOID**: Giant colorful contact banners, pop-up chat bubbles, or intrusive promotional widgets.
