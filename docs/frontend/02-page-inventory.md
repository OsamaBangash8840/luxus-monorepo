# Frontend Page & Screen Inventory

> Generated for **Luxus Real Estate** Frontend Architecture  
> Strictly mapped to backend endpoints and real capabilities from `server_clone`  
> Output Target: `/docs/frontend/02-page-inventory.md`

---

## 1. Inventory Summary by Role

| Section / Group | Total Pages | Core Priority | Secondary Priority |
| :--- | :---: | :---: | :---: |
| **1. Public / Guest Pages** | 10 | 9 | 1 |
| **2. Authenticated User (Buyer / Shared) Pages** | 5 | 4 | 1 |
| **3. Seller Dashboard Pages** | 4 | 4 | 0 |
| **4. Admin Portal Pages** | 4 | 3 | 1 |
| **Total Platform Screens** | **23** | **20** | **3** |

---

## 2. Public / Guest Pages (Accessible to Everyone)

### 2.1. Home / Landing Page
* **Route**: `/`
* **Purpose**: Primary showcase for the luxury real estate brand. Features a prominent search hero (keyword, category, location, price), high-impact featured property carousel, category explorer cards, value proposition highlights, recent approved listings, and a newsletter subscription block.
* **Role**: Public (All visitors)
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/properties/search?limit=6` (Featured & latest approved properties)
  * `GET /api/categories` (Category navigation cards)
  * `POST /api/newsletter` (Newsletter subscription)

### 2.2. Properties Catalogue & Search Page
* **Route**: `/properties`
* **Purpose**: Full-featured exploratory real estate catalogue. Provides dual presentation (interactive geospatial map with property pins alongside a paginated card grid). Includes dynamic filtering sidebar (keyword search, category selection, price range min/max, address/city search), result count, and pagination controls.
* **Role**: Public (All visitors)
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/properties/search` (Search query parameters: `search`, `minPrice`, `maxPrice`, `category`, `location`, `page`, `limit`)
  * `GET /api/categories` (Category filter options)
  * `POST /api/favorites/:propertyId` (Add to favorites if logged in)
  * `DELETE /api/favorites/:propertyId` (Remove from favorites if logged in)

### 2.3. Property Details Page
* **Route**: `/properties/[id]`
* **Purpose**: Comprehensive single property view. Hero image gallery/carousel with thumbnail selector, title, price, address, status badge (`for sale`, `under offer`, `sold`), detailed property specifications (build year, size, lot size, type, amenities tag list), GeoJSON map location pin, verified seller details card, property view counter, reviews section with star ratings, related category properties carousel, and CTAs to schedule a tour or initiate chat.
* **Role**: Public (All visitors)
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/properties/:id` (Property details; automatically tracks views with 1-hour IP rate-limiting)
  * `GET /api/properties/:id/related` (Related category properties)
  * `GET /api/properties/:id/reviews` (Customer reviews list)
  * `POST /api/properties/:id/reviews` (Post review - requires auth)
  * `POST /api/favorites/:id` / `DELETE /api/favorites/:id` (Favorite toggle - requires auth)
  * `GET /api/available-slots` (Tour date slot checker)
  * Socket.io `joinConversation` (Initiate negotiation thread)

### 2.4. Category Filtered Catalogue Page
* **Route**: `/category/[category]`
* **Purpose**: Dedicated landing view for properties under a specific architectural category (e.g., Villa, Apartment, Condo, House, Office, Shop).
* **Role**: Public (All visitors)
* **Priority**: **Secondary**
* **Endpoints / Realtime Used**:
  * `GET /api/category/:category` (Fetch approved listings by category name or ID)
  * `GET /api/categories/:id` (Category metadata & banner)

### 2.5. Contact Us Page
* **Route**: `/contact`
* **Purpose**: Corporate inquiry form with fields for full name, email, phone number, and message, alongside office headquarters contact details.
* **Role**: Public (All visitors)
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `POST /api/submit` (Submits validated contact form, triggers automated emails to user and admin)

### 2.6. User Login Page
* **Route**: `/login`
* **Purpose**: Authentication screen supporting email/password sign-in and Google OAuth 2.0 single sign-on.
* **Role**: Public / Unauthenticated
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `POST /api/login` (Returns user object, issues `token` & `refreshToken` cookies)
  * `GET /api/auth/google` (Redirects to Google OAuth consent screen)

### 2.7. User Registration Page
* **Route**: `/register`
* **Purpose**: New user onboarding screen. Collects username, email, password (with client-side regex guidance), role selector (Buyer vs. Seller), and optional phone number.
* **Role**: Public / Unauthenticated
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `POST /api/register` (Creates user, sends verification email)
  * `GET /api/auth/google` (Alternative Google OAuth signup)

### 2.8. Email Verification Status Page
* **Route**: `/verify-email`
* **Purpose**: Destination page for the email verification link (`/verify-email?token=...`). Verifies token on load, displays feedback state, and provides a resend verification dialog with 5-minute cooldown.
* **Role**: Public / Authenticated
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `POST /api/verify-email` (Validates sha256 token)
  * `POST /api/resend-verification` (Resend verification email)

### 2.9. Forgot Password Page
* **Route**: `/forgot-password`
* **Purpose**: Clean single-input form allowing users to enter their email to request a secure password reset link.
* **Role**: Public / Unauthenticated
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `POST /api/forget-password` (Dispatches 1-hour expiration reset link)

### 2.10. Reset Password Page
* **Route**: `/reset-password`
* **Purpose**: Form accessed via email reset link (`/reset-password?token=...`). Accepts new password adhering to security requirements (min 8 characters, 1 uppercase, 1 number) and invalidates all existing sessions.
* **Role**: Public / Unauthenticated
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `POST /api/reset-password/:token` (Updates password, revokes refresh tokens)

---

## 3. Authenticated User Pages (Buyer & Shared Roles)

### 3.1. Complete Google Signup Page
* **Route**: `/complete-signup`
* **Purpose**: Interstitial onboarding screen for first-time Google OAuth signups (`/complete-signup?token=...`). Prompts user to select their platform role (`Buyer` or `Seller`) and confirm their preferred username within a 10-minute validity window.
* **Role**: Authenticated via temporary signup token
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `POST /api/complete-google-signup` (Completes profile and issues session cookie)

### 3.2. User Profile & Settings Page
* **Route**: `/profile`
* **Purpose**: Personal account management. Displays username, email, role badge, verification indicator, total properties count, and allows editing contact phone number and display name.
* **Role**: Buyer / Seller / Admin
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/profile` (Fetches full user profile details)
  * `PUT /api/profile` (Updates username and phone)
  * `DELETE /api/logout` (Terminates current session)

### 3.3. Favorites / Saved Properties Page
* **Route**: `/favorites`
* **Purpose**: Dedicated dashboard for buyers to manage saved dream properties. Grid view of bookmarked listings with real-time price updates, status indicators, and one-click removal.
* **Role**: Authenticated Users
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/favorites` (Retrieves user's active favorites populated with property details)
  * `DELETE /api/favorites/:propertyId` (Removes property from favorites)

### 3.4. Saved Searches & Alerts Page
* **Route**: `/saved-searches`
* **Purpose**: List of saved search queries with active filter parameters (category, price range, keywords). Displays the timestamp of the last email alert dispatched by the daily cron worker, and allows deleting saved searches or re-running them with one click.
* **Role**: Authenticated Users
* **Priority**: **Secondary**
* **Endpoints / Realtime Used**:
  * `GET /api/saved-searches` (Fetches saved criteria list)
  * `DELETE /api/saved-searches/:id` (Deletes saved search)
  * `POST /api/saved-searches` (Triggered from search catalogue)

### 3.5. Tour Booking Modal / Screen
* **Route**: Integrated into `/properties/[id]` or `/book-tour/[propertyId]`
* **Purpose**: Interactive calendar and time-slot selector. Fetches live 30-minute availability slots (09:00 - 18:00). Offers selection between Standard Free Tour and Premium VIP Tour ($50.00 USD). For Premium tours, embeds Stripe Elements for secure payment before finalizing the reservation.
* **Role**: Authenticated Users / Guests
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/available-slots?propertyId=...&date=...` (Available time slots)
  * `POST /api/create-payment-intent` (Generates Stripe PaymentIntent for $50.00)
  * `POST /api/schedule-tour` (Saves booking, dispatches confirmation emails)
  * `DELETE /api/cancel/:id` (Cancels tour with automated Stripe refund if >24h prior)

### 3.6. Real-Time Chat & Offer Negotiation Screen
* **Route**: `/messages/[conversationId]` or `/chat`
* **Purpose**: Full real-time messaging interface between buyer and seller. Displays property preview header, chronological message history, typing indicators, read receipts, emoji reactions, and dedicated offer cards. Buyers can submit binding purchase offers; sellers can accept (locking the property status to `under offer`), reject, or counter-offer.
* **Role**: Buyer & Seller
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * Socket.io `joinConversation` (Room entrance & message history)
  * Socket.io `newMessage` (Text, image, or document message)
  * Socket.io `sendOffer` (Submit purchase offer with 7-day expiration)
  * Socket.io `respondToOffer` (Accept or reject purchase offer)
  * Socket.io `counterOffer` (Counter-offer with adjusted amount)
  * Socket.io `markAsRead`, `typing`, `stopTyping`, `sendReaction`, `pinConversation`, `archiveConversation`

---

## 4. Seller / Owner Dashboard Pages (`/seller/*`)

### 4.1. Seller Overview Dashboard
* **Route**: `/seller/dashboard`
* **Purpose**: High-level command center for sellers. Key metric cards displaying total listing views across all properties, total tours booked, active negotiation conversations, and listing status breakdown (Approved, Pending Moderation, Rejected).
* **Role**: Seller
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/seller/stats` (Aggregated statistics: views, tours, offers, status counts)

### 4.2. Seller My Listings Page
* **Route**: `/seller/properties`
* **Purpose**: Management table/grid of all listings owned by the logged-in seller. Displays property thumbnail, title, price, category, view count, creation date, and status badges (`approved`, `pending`, `rejected`). For rejected properties, displays the admin's rejection reason in a popover. Includes actions to Edit, Delete, or View on public site.
* **Role**: Seller
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/user/properties` (Fetches all properties owned by current seller)
  * `DELETE /api/properties/:id` (Deletes owned listing)

### 4.3. Add New Property Listing Page
* **Route**: `/seller/properties/new`
* **Purpose**: Multi-section property listing creator. Form fields include:
  1. *Basic Details*: Title, description, price, property type, category dropdown.
  2. *Location & Geo*: Street, city, state, zip code, country, plus an interactive map to pin exact `[longitude, latitude]` coordinates.
  3. *Specs & Features*: Build year, size, lot size, multi-select amenities list.
  4. *Media Uploader*: Multi-file image uploader with drag-and-drop (up to 10 images), client-side preview, uploading directly to Cloudinary.
  *Note: New listings automatically enter `pending` status pending admin approval.*
* **Role**: Seller / Admin
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/categories` (Category select dropdown)
  * `POST /api/upload` (Uploads images to Cloudinary via Multer buffer)
  * `POST /api/properties` (Creates property document with GeoJSON Point)

### 4.4. Edit Property Listing Page
* **Route**: `/seller/properties/[id]/edit`
* **Purpose**: Edit existing property details. Pre-populates all existing data, coordinates, and photo gallery. Features an alert banner notifying the seller that updating an already approved listing will automatically reset its status to `pending` for admin re-verification.
* **Role**: Seller (Listing Owner) / Admin
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/properties/:id` (Fetch existing property record)
  * `GET /api/categories` (Category options)
  * `POST /api/upload` (Upload new images)
  * `PUT /api/properties/:id` (Update listing; resets status to `pending` if seller edits)

---

## 5. Admin Portal Pages (`/admin/*`)

### 5.1. Admin Overview Dashboard
* **Route**: `/admin/dashboard`
* **Purpose**: Platform-wide administration hub. High-level metric counters showing total registered sellers, total properties, pending moderation count, approved count, and rejected count, with direct shortcut links to the moderation queue.
* **Role**: Admin (Strict cookie authorization)
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/admin/stats` (Platform-wide statistical counts)

### 5.2. Property Moderation Center
* **Route**: `/admin/properties`
* **Purpose**: Centralized listing moderation table with filter tabs for `Pending Review`, `Approved`, and `Rejected`. Each row features property photos, title, price, seller info (username, email), and submission date. Includes:
  * **Approve button**: Immediately transitions status to `approved` and emails seller with listing URL.
  * **Reject button**: Opens modal requiring a mandatory rejection reason text, transitions status to `rejected`, and dispatches email explanation to seller.
* **Role**: Admin
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/admin/pending` (All pending review listings)
  * `GET /api/admin/approved` (All active approved listings)
  * `GET /api/admin/rejected` (All rejected listings)
  * `PUT /api/admin/properties/:id/status` (Updates moderation status, triggers email & audit log)

### 5.3. User Management Directory
* **Route**: `/admin/users`
* **Purpose**: System user management table with pagination and role filtering (`buyer`, `seller`, `admin`). Displays user avatar, username, email, phone number, verification badge, registration date, and an active Ban switch. Toggling the ban switch updates `isBanned` in the database and immediately severs any active Socket.io connections for that user.
* **Role**: Admin
* **Priority**: **Core**
* **Endpoints / Realtime Used**:
  * `GET /api/admin/users?page=...&limit=...&role=...` (Paginated user directory)
  * `PATCH /api/admin/users/:id/ban` (Ban / unban user; triggers socket disconnection)

### 5.4. Category Management Page
* **Route**: `/admin/categories`
* **Purpose**: Management screen displaying the 6 supported system property categories (`apartment`, `condo`, `house`, `villa`, `shop`, `office`) along with their banner images. Allows adding newly curated category configurations.
* **Role**: Admin
* **Priority**: **Secondary**
* **Endpoints / Realtime Used**:
  * `GET /api/categories` (Fetch all category definitions)
  * `POST /api/categories` (Create category entry with image URLs)

---

## 6. Page Mapping Checklist & Verification

| Route | Primary Audience | Backend Controller / Socket Link | Verified & Mapped |
| :--- | :--- | :--- | :---: |
| `/` | Public | `property.controller.js`, `category.controller.js` | ✅ |
| `/properties` | Public | `property.controller.js (searchProperty)` | ✅ |
| `/properties/[id]` | Public | `property.controller.js (singleProperty, related)` | ✅ |
| `/category/[category]` | Public | `property.controller.js (getPropertiesByCategory)` | ✅ |
| `/contact` | Public | `contact.controller.js (submitContactForm)` | ✅ |
| `/login` | Public | `auth.controller.js (login, google)` | ✅ |
| `/register` | Public | `auth.controller.js (register)` | ✅ |
| `/verify-email` | Public | `auth.controller.js (verifyEmail, resend)` | ✅ |
| `/forgot-password` | Public | `auth.controller.js (ForgetPass)` | ✅ |
| `/reset-password` | Public | `auth.controller.js (ResetPass)` | ✅ |
| `/complete-signup` | Authenticated (OAuth) | `auth.controller.js (completeGoogleSignup)` | ✅ |
| `/profile` | Authenticated | `auth.controller.js (getUserProfile, updateUserProfile)`| ✅ |
| `/favorites` | Buyer / Shared | `favorite.controller.js (getFavorites, removeFavorite)`| ✅ |
| `/saved-searches` | Buyer / Shared | `savedSearch.controller.js (getSavedSearches)` | ✅ |
| `/messages/[conversationId]` | Buyer / Seller | `socketConnection.js (all socket events)` | ✅ |
| `/seller/dashboard` | Seller | `seller.controller.js (getSellerStats)` | ✅ |
| `/seller/properties` | Seller | `property.controller.js (getUserProperties)` | ✅ |
| `/seller/properties/new`| Seller / Admin | `property.controller.js (addProperty)`, `fileUpload.js`| ✅ |
| `/seller/properties/[id]/edit` | Seller / Admin | `property.controller.js (updateProperty)` | ✅ |
| `/admin/dashboard` | Admin | `admin.controller.js (getDashboardStats)` | ✅ |
| `/admin/properties` | Admin | `admin.controller.js (pending, approved, rejected)` | ✅ |
| `/admin/users` | Admin | `admin.controller.js (getUsers, banUser)` | ✅ |
| `/admin/categories` | Admin | `category.controller.js (addCategory)` | ✅ |
