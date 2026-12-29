# UX Research: Seller Dashboard & Property Management

> **Portal**: Seller Suite (`/seller/*`)  
> **Routes**: `/seller/dashboard`, `/seller/properties`, `/seller/properties/new`, `/seller/properties/[id]/edit`  
> **Target Audience**: Property Owners & Real Estate Sellers  
> **Priority**: Core

---

## 1. Competitive Industry Study (Compass Agent Portal, Zillow Premier Dashboard)
* **Performance Overview First**: Sellers care first and foremost about listing traffic and buyer interest. Dashboards prominently surface cumulative views, active tours booked, and open buyer purchase offers before individual listing tables.
* **Streamlined Listing Creation**: Creating luxury listings requires managing high-resolution imagery and precise geolocation without overwhelming the seller. Clean sectioned steps (Basic Details, Location & Map Pin, Architectural Specs, Media Upload) outperform chaotic single-page forms.
* **Status Clarity**: Sellers must always know whether a listing is currently published (`approved`), awaiting staff moderation (`pending`), or needs adjustments (`rejected`).

## 2. User's Main Goals & Primary Actions
* **Overview Goal**: Monitor listing engagement and view active negotiation/tour metrics.
* **Listing Management Goal**: Add new properties with Cloudinary photo uploads and manage existing listings.
* **Primary Action**: "Add New Listing" (`/seller/properties/new`).

## 3. Content & Components (Mapped to Backend)

### 3.1. Seller Overview (`/seller/dashboard`)
* **Endpoint**: `GET /api/seller/stats`.
* **Metrics Cards**:
  * Total Listing Views (`totalViews`) with icon.
  * Tours Booked (`toursBooked`) with calendar shortcut.
  * Active Inquiries & Offers (`openOffers`).
  * Listings Breakdown: Approved (`listingCounts.approved`), Pending (`listingCounts.pending`), Rejected (`listingCounts.rejected`).
* Quick CTA: "Create New Property Listing" pointing to `/seller/properties/new`.

### 3.2. Seller My Properties Table (`/seller/properties`)
* **Endpoint**: `GET /api/user/properties`.
* **Table / Card Grid**:
  * Thumbnail, Title, Price, Category, View count, Created Date.
  * Moderation Status Badge:
    * `approved` (Green pill: Published on public marketplace).
    * `pending` (Amber pill: Under review by administration).
    * `rejected` (Red pill: Rejected with "View Reason" popover displaying `rejectionReason`).
  * Actions Menu: "Edit" (`/seller/properties/[id]/edit`), "Delete" (`DELETE /api/properties/:id` with confirmation modal), "View Public Page" (if approved).

### 3.3. Add / Edit Property (`/seller/properties/new` & `edit`)
* **Endpoints**:
  * `POST /api/upload`: Multi-file upload to Cloudinary (up to 10 photos, max 5MB each).
  * `POST /api/properties`: Create property.
  * `PUT /api/properties/:id`: Update property *(Crucial: updating an approved property automatically reverts status to `'pending'`)*.
  * `GET /api/categories`: Fetch valid categories.
* **Form Sections**:
  1. *Basic Info*: Title, Description, Price (USD), Category dropdown (`apartment`, `condo`, `house`, `villa`, `shop`, `office`), Property Type.
  2. *Location & Geo*: Street, City, State, Zip Code, Country, and interactive Leaflet map to drop pin and record `location: { type: 'Point', coordinates: [lng, lat] }`.
  3. *Specs & Amenities*: Size, Lot Size, Build Year, Amenities multi-select tags (e.g., Pool, Spa, Elevator, Security, Helipad).
  4. *Media Gallery*: Drag-and-drop uploader with image preview reordering and delete buttons.
  5. *Edit Mode Banner*: Clear warning banner: *"Important: Modifying an approved listing will revert its status to Pending Review while our curation team verifies the changes."*

## 4. State Handling & Edge Cases
* **Loading**: Metric card pulse skeletons and table row skeletons.
* **Empty Listings**: Graphic illustration with message: *"You haven't listed any luxury estates yet. Reach elite buyers worldwide by creating your first listing."* -> CTA: "Create Listing".
* **Upload Progress**: Clear progress bar during Cloudinary batch image uploads.
* **Rejection Reason Edge Case**: Popover displays `rejectionReason` with advice on how to resolve before editing.

## 5. Responsive Behavior
* **Desktop (1440px)**: 260px fixed sidebar navigation; 4-card metric row; spacious data table with sortable columns.
* **Mobile (375px)**: Collapsible hamburger menu; 2x2 metric grid; responsive property card stack replacing wide table; full-width mobile form layout.

## 6. Accessibility (a11y)
* File uploader supports keyboard dropzone trigger and file dialog.
* Status pills have dual visual indicators (color + distinct textual label).
* Destructive actions (Delete Property) require explicit confirmation dialog with focus trap.

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Keep dashboard metrics ultra-clean with large tabular numbers (`42,850`) and small muted labels (`Total Property Views`).
* **DO**: Provide instant thumbnail previews when images are selected before submitting the final listing form.
* **AVOID**: Gaudy gradient metric cards or cluttered chart overload.
