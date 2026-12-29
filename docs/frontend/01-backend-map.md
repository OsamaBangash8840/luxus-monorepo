# Backend Architectural Map & System Specification

> Generated for **Luxus Real Estate** Frontend Integration  
> Source of Truth: `server_clone` backend codebase  
> Output Target: `/docs/frontend/01-backend-map.md`

---

## 1. Technology Summary

| Aspect | Backend Implementation |
| :--- | :--- |
| **Runtime & Framework** | Node.js (>=22), Express.js (v4.19.2) |
| **Database & ODM** | MongoDB with Mongoose (v8.4.4) |
| **Realtime Engine** | Socket.io (v4.8.1) mounted on HTTP server with JWT socket middleware |
| **Base API URL** | `http://localhost:8000/api` (default port 8000 via `PORT` env) |
| **Authentication Strategy** | Dual JWT + Cookie Strategy:<br>• **Access Token**: Short-lived (`1h`), stored in `httpOnly` cookie `token` or passed via `Authorization: Bearer <token>` header.<br>• **Refresh Token**: Stored in `httpOnly` cookie `refreshToken`, hashed in MongoDB (`RefreshToken` model), with token rotation and reuse detection (7 days expiry).<br>• **OAuth**: Google OAuth 2.0 via Passport.js (`passport-google-oauth20`). |
| **API Style** | RESTful JSON over HTTP for CRUD and management; WebSockets (Socket.io) for real-time chat, typing indicators, presence, reactions, and negotiation/offers. |
| **Pagination Format** | Standard Query Params: `?page=1&limit=10`<br>Response wrapper: `{ properties/users, pagination: { total: number, page: number, pages: number } }` |
| **Success Response Format** | Standardized `ApiResponse` class:<br>`{ statusCode: number, data: any, message: string, success: true }` |
| **Error Response Format** | Standardized `ApiError` handled by `errorHandler.js` middleware:<br>`{ statusCode: number, message: string, success: false, errors?: any[], stack?: string }` |
| **Rate Limiting & Security** | `helmet()`, `express-rate-limit` (100 requests per 15-minute window per IP on `/api/*`), body payload limit 100kb, CORS with credential support. |
| **File Storage** | Multer local buffer (`uploads/temp`) + Cloudinary (`uploadMultipleToCloudinary`), max 10 files, 5MB per file, restricted to `image/jpeg`, `image/png`, `image/webp`, `image/gif`. |

---

## 2. User Roles & Permissions

The backend defines exactly **three user roles** in `ROLES` (`config/constants.js`) and `User` model:

```typescript
type UserRole = 'buyer' | 'seller' | 'admin';
```

*(Note: There is no distinct `agent` or `renter` role in the backend database. All properties are either sold or for sale/under offer, managed by `seller` or `admin`).*

### 2.1. Role Matrix

| Action / Capability | Public / Guest | Buyer | Seller | Admin |
| :--- | :---: | :---: | :---: | :---: |
| Browse approved properties & search | ✅ | ✅ | ✅ | ✅ |
| View single property & related items | ✅ | ✅ | ✅ | ✅ |
| Submit contact inquiry / Subscribe newsletter | ✅ | ✅ | ✅ | ✅ |
| Schedule a free property tour | ✅ | ✅ | ✅ | ✅ |
| Create Stripe payment for Premium tour | ❌ | ✅ | ✅ | ✅ |
| Cancel booked tour (automated Stripe refund if >24h) | ❌ | ✅ | ✅ | ✅ |
| Add / Remove favorites | ❌ | ✅ | ✅ | ✅ |
| Create / Manage saved searches | ❌ | ✅ | ✅ | ✅ |
| Post reviews & ratings on properties | ❌ | ✅ | ✅ | ✅ |
| Real-time chat & file sharing | ❌ | ✅ | ✅ | ✅ |
| Submit purchase offers / Counter-offers | ❌ | ✅ | ❌ | ❌ |
| Respond to purchase offers (Accept / Reject / Counter) | ❌ | ❌ | ✅ | ❌ |
| Upload property media to Cloudinary (`/api/upload`) | ❌ | ❌ | ✅ | ✅ |
| Create new property listing (defaults to `pending`) | ❌ | ❌ | ✅ | ✅ |
| Edit own property listing (reverts status to `pending`) | ❌ | ❌ | ✅ | ✅ (Any) |
| Delete property listing | ❌ | ❌ | ✅ (Own) | ✅ (Any) |
| View Seller Dashboard stats (`/api/seller/stats`) | ❌ | ❌ | ✅ | ❌ |
| View Admin Dashboard stats (`/api/admin/stats`) | ❌ | ❌ | ❌ | ✅ |
| Moderate properties (Approve / Reject with reason) | ❌ | ❌ | ❌ | ✅ |
| View user directory & Ban / Unban users | ❌ | ❌ | ❌ | ✅ |
| Create new property categories (`/api/categories`) | ❌ | ❌ | ❌ | ✅ |

---

## 3. Data Models Specification

### 3.1. User (`models/User.js`)
* **Collection**: `users`
* **Fields**:
  * `username`: String (required, min 3, max 100)
  * `email`: String (required, unique, min 3, max 100)
  * `password`: String (bcrypt hash, min 8, max 100, `select: false`)
  * `role`: String enum `['buyer', 'seller', 'admin']` (default: `'buyer'`)
  * `phone`: String (min 10, max 15)
  * `googleId`: String (sparse, unique)
  * `avatar`: String (URL)
  * `resetPasswordToken`: String (`select: false`)
  * `resetPasswordExpires`: Date
  * `passwordChangedAt`: Date
  * `lastActive`: Date
  * `authMethod`: String enum `['local', 'google']` (default: `'local'`)
  * `isVerified`: Boolean (default: `false`)
  * `verificationToken`: String (`select: false`, sha256 hash)
  * `verificationTokenExpires`: Date
  * `isBanned`: Boolean (default: `false`)
  * `timestamps`: `createdAt`, `updatedAt`

### 3.2. Property (`models/Property.js`)
* **Collection**: `properties`
* **Fields**:
  * `title`: String (required)
  * `description`: String (required)
  * `price`: Number (required, min: 0)
  * `address`: Object:
    * `street`: String
    * `city`: String
    * `state`: String
    * `zipCode`: String
    * `country`: String
  * `location`: GeoJSON Point (required):
    * `type`: String enum `['Point']` (required)
    * `coordinates`: `[longitude, latitude]` as `[Number]` (required)
  * `type`: String (e.g. "Residential", "Commercial")
  * `buildYear`: Number
  * `size`: String
  * `lotSize`: String
  * `amenities`: `[String]`
  * `images`: `[String]` (URLs)
  * `category`: `ObjectId` ref `Category` (required)
  * `seller`: `ObjectId` ref `User` (required)
  * `status`: String enum `['approved', 'pending', 'rejected']` (default: `'pending'`)
  * `propertyStatus`: String enum `['sold', 'for sale', 'under offer']` (default: `'for sale'`)
  * `rejectionReason`: String
  * `reviewedBy`: `ObjectId` ref `User`
  * `reviewedAt`: Date
  * `views`: Number (default: 0)
  * `timestamps`: `createdAt`, `updatedAt`
* **Indexes**: 
  * `location`: `2dsphere`
  * `status`: 1
  * `seller`: 1
  * `category`: 1
  * `price`: 1
  * Text index: `{ title: 'text', description: 'text' }`

### 3.3. Category (`models/Category.js`)
* **Collection**: `categories`
* **Fields**:
  * `name`: String enum `['apartment', 'condo', 'house', 'villa', 'shop', 'office']` (required)
  * `images`: `[String]` (URLs)

### 3.4. Tour (`models/Tour.js`)
* **Collection**: `tours`
* **Fields**:
  * `propertyId`: `ObjectId` ref `Property` (required)
  * `name`: String (required)
  * `email`: String (required)
  * `phone`: String (required)
  * `date`: Date (required)
  * `startTime`: Date (required)
  * `endTime`: Date (required)
  * `message`: String (required)
  * `isPremium`: Boolean (default: `false`)
  * `paymentStatus`: String enum `['pending', 'completed', 'failed', 'refunded', 'not_applicable']` (default: `'not_applicable'`)
  * `paymentIntentId`: String (sparse, unique)
  * `amountPaid`: Number
  * `userId`: `ObjectId` ref `User` (optional link to registered user)
  * `status`: String enum `['scheduled', 'cancelled', 'completed']` (default: `'scheduled'`)
  * `reminderSent`: Boolean (default: `false`)
  * `timestamps`: `createdAt`, `updatedAt`
* **Indexes**: Compound unique `{ propertyId: 1, startTime: 1 }` with partial filter `{ status: 'scheduled' }`.

### 3.5. Review (`models/Reviews.js`)
* **Collection**: `reviews`
* **Fields**:
  * `name`: String (required, author username)
  * `propertyId`: `ObjectId` ref `Property` (required)
  * `userId`: `ObjectId` ref `User` (required)
  * `message`: String (required)
  * `rating`: Number (required, min: 1, max: 5)
  * `timestamps`: `createdAt`, `updatedAt`
* **Indexes**: Unique compound `{ propertyId: 1, userId: 1 }` (one review per user per property).

### 3.6. Favorite (`models/Favorite.js`)
* **Collection**: `favorites`
* **Fields**:
  * `userId`: `ObjectId` ref `User` (required)
  * `propertyId`: `ObjectId` ref `Property` (required)
  * `timestamps`: `createdAt`, `updatedAt`
* **Indexes**: Unique compound `{ userId: 1, propertyId: 1 }`.

### 3.7. SavedSearch (`models/SavedSearch.js`)
* **Collection**: `savedsearches`
* **Fields**:
  * `userId`: `ObjectId` ref `User` (required)
  * `name`: String (required)
  * `filters`: Object:
    * `search`: String
    * `category`: `ObjectId`
    * `minPrice`: Number
    * `maxPrice`: Number
    * `bedrooms`: Number *(Backend gap: not present in Property schema)*
    * `bathrooms`: Number *(Backend gap: not present in Property schema)*
    * `propertyType`: String
  * `lastAlertSentAt`: Date (default: `Date.now`)
  * `timestamps`: `createdAt`, `updatedAt`

### 3.8. Conversation (`models/Conversation.js`)
* **Collection**: `conversations`
* **Fields**:
  * `propertyId`: `ObjectId` ref `Property` (required)
  * `buyerId`: `ObjectId` ref `User` (required)
  * `sellerId`: `ObjectId` ref `User` (required)
  * `pinnedBy`: `[ObjectId ref User]`
  * `status`: String enum `['active', 'archived']` (default: `'active'`)
  * `lastMessageAt`: Date (default: `Date.now`)
  * `timestamps`: `createdAt`, `updatedAt`
* **Indexes**: Unique compound `{ propertyId: 1, buyerId: 1, sellerId: 1 }`.

### 3.9. Message (`models/Messages.js`)
* **Collection**: `messages`
* **Fields**:
  * `conversationId`: `ObjectId` ref `Conversation` (required)
  * `senderId`: `ObjectId` ref `User` (required)
  * `receiverId`: `ObjectId` ref `User` (required)
  * `messageType`: String enum `['text', 'image', 'file']` (default: `'text'`)
  * `content`: String (required)
  * `fileUrl`: String
  * `status`: String enum `['sent', 'delivered', 'read']` (default: `'sent'`)
  * `seenBy`: `[ObjectId ref User]`
  * `isOffer`: Boolean (default: `false`)
  * `offerDetails`: Object:
    * `amount`: Number
    * `counterAmount`: Number
    * `status`: String enum `['pending', 'accepted', 'rejected', 'countered', 'expired']`
    * `expiresAt`: Date
    * `notes`: String
  * `edited`: Boolean (default: `false`)
  * `isDeleted`: Boolean (default: `false`)
  * `reactions`: Array of `{ userId: ObjectId ref User, reaction: String }`
  * `timestamps`: `createdAt`, `updatedAt`
* **Indexes**: Compound index `{ conversationId: 1, createdAt: -1 }`.

### 3.10. Notification (`models/Notification.js`)
* **Collection**: `notifications`
* **Fields**:
  * `userId`: `ObjectId` ref `User` (required)
  * `type`: String enum `['message', 'offer', 'tour', 'property']` (required)
  * `content`: String (required)
  * `relatedId`: `ObjectId`
  * `isRead`: Boolean (default: `false`)
  * `timestamps`: `createdAt`, `updatedAt`
* **Indexes**: Compound index `{ userId: 1, isRead: 1, createdAt: -1 }`.

### 3.11. PropertyView (`models/PropertyView.js`)
* **Collection**: `propertyviews`
* **Fields**:
  * `propertyId`: `ObjectId` ref `Property` (required)
  * `ipAddress`: String (required)
  * `createdAt`: Date (default: `Date.now`, TTL index expires in 3600 seconds)
* **Indexes**: Unique compound `{ propertyId: 1, ipAddress: 1 }`.

### 3.12. RefreshToken (`models/RefreshToken.js`)
* **Collection**: `refreshtokens`
* **Fields**:
  * `userId`: `ObjectId` ref `User` (required)
  * `tokenHash`: String (required, bcrypt hash of refresh token)
  * `expiresAt`: Date (required, TTL index `expireAfterSeconds: 0`)
  * `isRevoked`: Boolean (default: `false`)
  * `timestamps`: `createdAt`, `updatedAt`

### 3.13. AuditLog (`models/AuditLog.js`)
* **Collection**: `auditlogs`
* **Fields**:
  * `adminId`: `ObjectId` ref `User` (required)
  * `action`: String (required, e.g. `'approve_property'`, `'reject_property'`, `'ban_user'`, `'unban_user'`)
  * `targetId`: `ObjectId` (required)
  * `targetModel`: String (required, e.g. `'User'`, `'Property'`)
  * `details`: Object (e.g. `{ reason: '...' }`)
  * `timestamps`: `createdAt`, `updatedAt`

### 3.14. Contact (`models/Contact.js`)
* **Collection**: `contacts`
* **Fields**:
  * `name`: String (required)
  * `email`: String (required)
  * `mobile`: String (required)
  * `message`: String (required)

### 3.15. Newsletter (`models/Newsletter.js`)
* **Collection**: `newsletters`
* **Fields**:
  * `email`: String (required, unique)

### 3.16. CronLock (`models/CronLock.js`)
* **Collection**: `cronlocks`
* **Fields**:
  * `jobName`: String (required, unique)
  * `lockedUntil`: Date (required)
  * `lockedBy`: String (worker ID)
  * `timestamps`: `createdAt`, `updatedAt`

---

## 4. Full Endpoint Inventory

### 4.1. Authentication & User Routes (`/api`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `POST` | `/login` | Log in user | None | Any | `{ email, password }` | `{ user: { id, username, email, role } }` *(Sets `token` & `refreshToken` cookies)* |
| `POST` | `/register` | Sign up user | None | Any | `{ username, email, password, role ('buyer'\|'seller'), phone? }` | `{ userId: string }` *(Sends verification email, sets initial `token` cookie)* |
| `POST` | `/verify-email` | Verify email address | None | Any | `{ token }` | `null` (Message: `'Email verified successfully'`) |
| `POST` | `/resend-verification` | Resend verification email | None | Any | `{ email }` | `null` (Cooldown: 5 minutes) |
| `POST` | `/refresh` | Rotate access & refresh token | Cookie | Any | *Reads `token` & `refreshToken` cookies* | `null` *(Sets new `token` & `refreshToken` cookies)* |
| `DELETE`| `/logout` | Log out user | Optional | Any | *Reads `refreshToken` cookie* | `null` *(Clears auth cookies & deletes session)* |
| `POST` | `/forget-password` | Send reset email link | None | Any | `{ email }` | `null` (Message: `'Password reset link sent to your email'`) |
| `POST` | `/reset-password/:token`| Reset password with token | None | Any | Param: `token`<br>Body: `{ password }` (min 8 chars, 1 uppercase, 1 number) | `null` *(Revokes all active refresh tokens)* |
| `GET` | `/profile` | Get current user profile | Required | Any | None | `{ _id, username, email, role, phone, avatar, isVerified, propertyCount, createdAt, ... }` |
| `PUT` | `/profile` | Update profile information | Required | Any | `{ username?, phone? }` | Updated User object |
| `GET` | `/auth/google` | Trigger Google OAuth | None | Any | Redirects to Google | Handled by Google |
| `GET` | `/auth/google/callback`| OAuth callback | None | Any | Handled by Passport | Redirects to `/properties` or `/complete-signup?token=...` |
| `POST` | `/complete-google-signup`| Complete Google sign up | Token | Any | `{ token, role ('buyer'\|'seller'), username }` | `{ user: { id, username, email, role } }` *(Sets auth cookie)* |

---

### 4.2. Property Routes (`/api`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/properties` | Get all approved properties | None | Public | None | `Property[]` (all with `status: 'approved'`) |
| `GET` | `/properties/search` | Search & paginate approved properties | None | Public | Query: `search?, minPrice?, maxPrice?, category? (name or ID), location?, page? (default 1), limit? (default 10)` | `{ properties: Property[], pagination: { total, page, pages } }` *(Populates `category`, `seller`)* |
| `GET` | `/properties/:id` | View property details | None | Public | Param: `id` | `Property` *(Populates seller: username, email, phone; increments view count with 1h IP rate-limiting)* |
| `GET` | `/properties/:id/related`| View related properties in same category | None | Public | Param: `id` | `Property[]` (limit 3) |
| `GET` | `/category/:category` | Get approved properties by category | None | Public | Param: `category` (category ID or category name string) | `Property[]` *(Populates `category`, `seller`)* |
| `GET` | `/user/properties` | Get seller's own listings | Required | Seller/Admin | None | `Property[]` (sorted by `createdAt: -1`) |
| `POST` | `/properties` | Create a new property | Required | Seller/Admin | `{ title, description, price, location: { type: 'Point', coordinates: [lng, lat] }, address: { street, city, state, zipCode, country }, type?, buildYear?, size?, lotSize?, amenities?: string[], images: string[], category: string (Category Name) }` | Created `Property` (initial `status: 'pending'`) |
| `PUT` | `/properties/:id` | Update property listing | Required | Owner / Admin | Param: `id`<br>Body: Any allowed property fields | Updated `Property` *(If edited by seller while approved, status reverts to `'pending'`)* |
| `DELETE`| `/properties/:id` | Delete property listing | Required | Owner / Admin | Param: `id` | `null` |

---

### 4.3. Category Routes (`/api`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/categories` | Get all property categories | None | Public | None | `Category[]` |
| `GET` | `/categories/:id` | Get category by ID | None | Public | Param: `id` | `Category` |
| `POST` | `/categories` | Create new category | Required (Admin Cookie) | Admin | `{ name: enum ['apartment', 'condo', 'house', 'villa', 'shop', 'office'], images?: string[] }` | Created `Category` |

---

### 4.4. Tour Booking & Scheduling Routes (`/api`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/available-slots` | Get open 30-min booking slots | None | Public | Query: `propertyId, date (YYYY-MM-DD)` | `{ availableSlots: [{ start: "HH:MM AM", end: "HH:MM AM" }] }` *(Slots between 09:00 and 18:00)* |
| `POST` | `/schedule-tour` | Schedule a property tour | Optional (User ID linked if present) | Public / Any | `{ propertyId, name, email, phone, date (YYYY-MM-DD), time (HH:MM), message, isPremium?: boolean, paymentIntentId?: string }` | Created `Tour` *(Sends confirmation email to buyer & owner; if premium, verifies Stripe payment intent for $50.00)* |
| `DELETE`| `/cancel/:id` | Cancel booked tour | Required | Tour Owner / Admin | Param: `id` (Tour ID) | `null` *(If premium and cancelled >24 hours prior, automatically processes Stripe refund)* |

---

### 4.5. Reviews & Ratings Routes (`/api`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/properties/:id/reviews`| Get all reviews for a property | None | Public | Param: `id` (Property ID) | `{ reviews: Review[] }` (sorted by `createdAt: -1`) |
| `POST` | `/properties/:id/reviews`| Submit rating and review | Required | Any Authenticated | Param: `id`<br>Body: `{ rating: number (1-5), message: string }` | Created `Review` *(One review per user per property)* |

---

### 4.6. Favorites Routes (`/api/favorites`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/api/favorites` | Get user's saved properties | Required | Any Authenticated | None | `Favorite[]` *(Populates `propertyId`: title, description, price, location, category, images, status)* |
| `POST` | `/api/favorites/:propertyId`| Add property to favorites | Required | Any Authenticated | Param: `propertyId` | `null` |
| `DELETE`| `/api/favorites/:propertyId`| Remove property from favorites | Required | Any Authenticated | Param: `propertyId` | `null` |

---

### 4.7. Saved Searches Routes (`/api/saved-searches`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/api/saved-searches` | Get user's saved searches | Required | Any Authenticated | None | `SavedSearch[]` |
| `POST` | `/api/saved-searches` | Save a search query with filters | Required | Any Authenticated | `{ name: string, filters: { search?, category?, minPrice?, maxPrice?, bedrooms?, bathrooms?, propertyType? } }` | Created `SavedSearch` |
| `DELETE`| `/api/saved-searches/:id` | Delete a saved search | Required | Any Authenticated | Param: `id` | `null` |

---

### 4.8. Seller Dashboard Routes (`/api/seller`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/api/seller/stats` | Seller performance overview | Required | Seller | None | `{ listingCounts: { approved: number, pending: number, rejected: number, total: number }, totalViews: number, toursBooked: number, openOffers: number }` |

---

### 4.9. Admin Dashboard Routes (`/api/admin`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `GET` | `/api/admin/stats` | Platform summary counts | Required (Cookie) | Admin | None | `{ users: number (total sellers), properties: number, pending: number, approved: number, rejected: number }` |
| `GET` | `/api/admin/pending` | List pending moderation properties | Required (Cookie) | Admin | None | `{ properties: Property[] }` *(Populates seller: username, email)* |
| `GET` | `/api/admin/approved`| List approved properties | Required (Cookie) | Admin | None | `{ properties: Property[] }` *(Populates seller: username, email)* |
| `GET` | `/api/admin/rejected`| List rejected properties | Required (Cookie) | Admin | None | `{ properties: Property[] }` *(Populates seller: username, email)* |
| `PUT` | `/api/admin/properties/:id/status`| Moderate property status | Required (Cookie) | Admin | Param: `id`<br>Body: `{ status: 'approved'\|'pending'\|'rejected', rejectionReason?: string }` | Updated `Property` *(Sends approval/rejection email to seller, writes to `AuditLog`)* |
| `GET` | `/api/admin/users` | List paginated system users | Required (Cookie) | Admin | Query: `role?, page? (default 1), limit? (default 10)` | `{ users: User[], pagination: { total, page, pages } }` |
| `PATCH`| `/api/admin/users/:id/ban`| Ban or unban user | Required (Cookie) | Admin | Param: `id`<br>Body: `{ isBanned: boolean }` | `{ isBanned: boolean }` *(Disconnects active sockets if banned; logs to `AuditLog`; cannot ban admin)* |

---

### 4.10. Payments & Media Upload Routes (`/api`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `POST` | `/create-payment-intent` | Initialize Stripe payment for Premium tour | Required | Any Authenticated | `{ propertyId: string }` | `{ clientSecret: string, paymentIntentId: string }` *(Fixed $50.00 / 5000 cents USD)* |
| `POST` | `/upload` | Upload media files to Cloudinary | Required | Seller / Admin | FormData: `files` (array of up to 10 image files) | `[{ imageUrl: string }, ...]` |
| `POST` | `/webhooks/stripe` | Stripe webhook listener | Webhook signature | Stripe | Raw JSON webhook payload | `200 OK` *(Updates `Tour.paymentStatus` on payment success/failure)* |

---

### 4.11. Inquiries & Newsletter Routes (`/api`)

| Method | Path | Purpose | Auth | Role | Body / Query Params | Success Response Shape (`data`) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `POST` | `/submit` | Submit contact form inquiry | None | Public | `{ name, email, mobile, message }` *(mobile validated with regex `^\+?[0-9 ]{10,15}$`)* | `null` *(Sends email notification to admin & user)* |
| `POST` | `/newsletter` | Subscribe email to newsletter | None | Public | `{ email }` | `null` *(Saves to `Newsletter`, sends welcome email)* |
| `GET` | `/health` | Server & DB health status | None | Public | None | `{ status: 'ok', db: number }` |

---

### 4.12. Real-Time Socket.io Events Specification

WebSocket connection established at root `/` with auth token in `socket.handshake.auth.token`, `headers.authorization`, or cookie `token`.

#### Client Emits (Requests to Server)
* `joinConversation({ propertyId, buyerId, sellerId })`: Joins room and receives `conversationHistory` with last 20 messages and property summary.
* `newMessage({ conversationId, content, messageType: 'text'|'image'|'file', fileUrl?, isOffer?, offerDetails? })`: Sends a message to the room.
* `sendOffer({ conversationId, amount, notes? })`: Buyer submits a purchase offer (validates property is `for sale` and no concurrent active offer exists; sets 7-day expiration).
* `respondToOffer({ messageId, status: 'accepted'|'rejected', notes? })`: Seller responds. If accepted, atomically updates property status to `under offer` and rejects rival offers.
* `counterOffer({ messageId, counterAmount, notes? })`: Seller counters offer with a new price.
* `typing({ conversationId })` / `stopTyping({ conversationId })`: Broadcasts typing indicators to other room members.
* `markAsRead({ messageId })`: Updates read receipts and marks message as read.
* `editMessage({ messageId, newContent })`: Edits a text message (cannot edit resolved offers).
* `deleteMessage({ messageId })`: Soft deletes message (`isDeleted: true`).
* `pinConversation({ conversationId, pin: boolean })`: Adds/removes user from `conversation.pinnedBy`.
* `archiveConversation({ conversationId, archive: boolean })`: Sets `conversation.status` to `archived` or `active`.
* `sendReaction({ messageId, reaction: string })`: Adds or updates emoji reaction on a message.
* `getUserStatus({ userIds: string[] })`: Checks online presence and `lastActive` timestamp for up to 50 users who share conversations with caller.
* `markNotificationRead({ notificationId })`: Marks a notification document as read.

#### Server Emits (Events Received by Client)
* `conversationHistory`: `{ conversation, messages: Message[], property: { _id, title, price, images } }`
* `newMessage`: Populated `Message` object.
* `newMessageNotification`: Direct message alert sent to recipient when not focused in the active room.
* `newNotification`: Populated `Notification` document.
* `offerStatusUpdated`: `{ messageId, status, notes }`
* `offerCountered`: `{ messageId, counterAmount, notes }`
* `userTyping` / `userStoppedTyping`: `{ userId }`
* `messageRead`: `{ messageId, userId }`
* `messageEdited`: `{ messageId, content }`
* `messageDeleted`: `{ messageId, content: 'This message was deleted' }`
* `messageReaction`: `{ messageId, userId, reaction }`
* `conversationPinned`: `{ conversationId, pinned: boolean }`
* `conversationArchived`: `{ conversationId, archived: boolean }`
* `userStatusChanged`: `{ userId, isOnline: boolean }`
* `userStatuses`: `{ [userId]: { isOnline: boolean, lastActive?: Date } }`
* `notificationMarkedRead`: `{ notificationId }`
* `error`: `{ message: string }`

---

## 5. End-to-End Business Flows

### Flow 1: Registration, Verification & Profile Completion
1. User submits `POST /api/register` with `{ username, email, password, role: 'buyer' | 'seller', phone? }`.
2. Backend generates verification token (sha256 hash stored in DB, expires in 24h) and sends verification email via Nodemailer. Initial session cookie is set.
3. User clicks link in email: frontend page `/verify-email?token=...` sends `POST /api/verify-email` with `{ token }`. Account marked `isVerified = true`.
4. If verification email is lost, user triggers `POST /api/resend-verification` with `{ email }` (enforces 5-minute cooldown).
5. User logs in with `POST /api/login`: backend validates credentials, checks `isVerified` and `!isBanned`, issues rotated JWT access token (`token`) and refresh token (`refreshToken`) in HTTP-only cookies.

### Flow 2: Google OAuth 2.0 Single Sign-On
1. User clicks "Continue with Google" -> Browser navigates to `GET /api/auth/google`.
2. Google redirects to `/api/auth/google/callback`.
3. If user exists: backend sets authentication cookie and redirects to `/properties`.
4. If new user: backend generates a temporary signup JWT (expires in 10 minutes) and redirects to frontend `/complete-signup?token=...`.
5. User selects desired role (`buyer` or `seller`) and confirms username -> frontend posts to `POST /api/complete-google-signup`. Backend creates verified user and sets auth cookie.

### Flow 3: Seller Listing Creation & Moderation Lifecycle
1. Seller selects images -> Frontend sends `POST /api/upload` (FormData with up to 10 images) to upload to Cloudinary and receive secure image URLs.
2. Seller submits `POST /api/properties` with property details, GeoJSON `[longitude, latitude]`, category name, and uploaded image URLs. Listing is created with `status: 'pending'`.
3. Admin views pending listings at `GET /api/admin/pending`.
4. Admin reviews and takes action:
   * **Approve**: `PUT /api/admin/properties/:id/status` with `{ status: 'approved' }` -> Backend sets `reviewedBy`, sends approval email to seller, adds to `AuditLog`. Property now appears in public searches.
   * **Reject**: `PUT /api/admin/properties/:id/status` with `{ status: 'rejected', rejectionReason: '...' }` -> Backend sends rejection email with reason to seller, adds to `AuditLog`.
5. If seller edits an approved listing via `PUT /api/properties/:id`, backend automatically resets its status to `'pending'` so admin must re-verify changes.

### Flow 4: Property Discovery, Search & Filtering
1. Buyer navigates to properties catalogue -> Frontend requests `GET /api/properties/search`.
2. Dynamic query supports:
   * `search`: Case-insensitive regex match against `title` or `description`.
   * `minPrice` / `maxPrice`: Numeric range filters on `price`.
   * `category`: Category name string or ObjectId.
   * `location`: Case-insensitive regex match on street, city, state, zipCode, or country.
   * `page` & `limit`: Paginated results with total count and total pages.
3. Buyer clicks a property -> Frontend calls `GET /api/properties/:id`. Backend validates ID, increments `views` count (deduped per IP for 1 hour via `PropertyView`), and fetches related listings in the same category via `GET /api/properties/:id/related`.

### Flow 5: Tour Booking (Free vs. Premium $50) & Cancellation
1. Buyer selects date on property detail page -> Frontend queries `GET /api/available-slots?propertyId=...&date=YYYY-MM-DD`.
2. Backend computes 30-minute intervals between 09:00 and 18:00 (Asia/Dubai timezone) and excludes existing scheduled tours.
3. **Free Tour**: Buyer submits `POST /api/schedule-tour` with `{ isPremium: false, date, time, ... }`. Confirmation emails sent to buyer and property owner.
4. **Premium Tour ($50)**:
   * Buyer selects Premium -> Frontend calls `POST /api/create-payment-intent` with `{ propertyId }`.
   * Backend creates Stripe PaymentIntent for $50.00 (5000 cents USD) with `{ propertyId, userId }` metadata and returns `clientSecret`.
   * Frontend confirms payment with Stripe Elements.
   * Frontend submits `POST /api/schedule-tour` with `{ isPremium: true, paymentIntentId }`. Backend verifies Stripe status is `'succeeded'` before booking.
5. **Cancellation**: User calls `DELETE /api/cancel/:id`. If tour is Premium and start time is more than 24 hours away, backend executes an automated Stripe refund and marks `paymentStatus = 'refunded'`. If under 24 hours, cancellation proceeds without refund.

### Flow 6: Real-Time Chat & Purchase Offer Negotiation
1. Buyer opens property page and initiates inquiry -> Socket emits `joinConversation({ propertyId, buyerId, sellerId })`.
2. Backend joins room, creates `Conversation` if not already created, and emits `conversationHistory` with the last 20 messages and property preview.
3. Both parties chat in real-time (`newMessage`, `typing`, `stopTyping`, `markAsRead`, `sendReaction`).
4. **Buyer submits purchase offer**: Socket emits `sendOffer({ conversationId, amount, notes })`. Backend creates offer message with 7-day expiration and sets pending status.
5. **Seller options**:
   * **Accept**: Seller emits `respondToOffer({ messageId, status: 'accepted' })`. Backend atomically sets property status to `'under offer'`, marks this offer accepted, auto-rejects rival offers across other conversations, and emits notifications.
   * **Counter**: Seller emits `counterOffer({ messageId, counterAmount, notes })`. Backend creates counter-offer message and notifies buyer.
   * **Reject**: Seller emits `respondToOffer({ messageId, status: 'rejected' })`.

### Flow 7: Saved Searches & Automated Email Alerts
1. Buyer saves search criteria via `POST /api/saved-searches`.
2. Daily at 08:00 AM, `node-cron` acquires a distributed lock (`CronLock`) in MongoDB.
3. Cron job queries properties created since `lastAlertSentAt` matching the saved criteria.
4. If matching properties exist, Nodemailer dispatches a digest email to the user with property links.

---

## 6. Special Backend Features

1. **Geospatial GeoJSON Storage**: Coordinates are indexed with MongoDB `2dsphere` (`[longitude, latitude]`).
2. **Atomic Offer Locking**: Protects against concurrent offer acceptances. Accepting an offer locks the property to `'under offer'` and bulk-rejects pending offers from other buyers.
3. **Session Security & Refresh Token Rotation**: Implements token reuse detection. If a revoked refresh token is presented, all user sessions are terminated immediately.
4. **View Count Deduplication**: `PropertyView` collection employs a 1-hour MongoDB TTL index on `{ propertyId, ipAddress }` to prevent artificial view inflation.
5. **Distributed Cron Locking**: Multi-server safety for background jobs using `CronLock` collection.

---

## 7. Backend Gaps, Inconsistencies & Frontend Architecture Notes

> [!IMPORTANT]
> In accordance with project rules, the frontend must not invent non-existent APIs. The following discrepancies and backend gaps are explicitly documented so UI workflows can be designed around actual server reality:

1. **No REST Endpoint to List User Conversations (`Backend Gap`)**:
   * The backend does not provide `GET /api/conversations`.
   * To view messages, a user must join a specific conversation room via Socket.io `joinConversation({ propertyId, buyerId, sellerId })`.
   * *UI Impact*: Conversation navigation must be initiated from property listings, or a conversation list query must be added to backend in future revisions.
2. **No REST Endpoint for Notification History (`Backend Gap`)**:
   * Model `Notification` exists, but there is no `GET /api/notifications` endpoint.
   * Notifications are currently pushed only via Socket.io event `newNotification` while online, and marked read via socket `markNotificationRead`.
3. **Schema Inconsistency on Bedrooms & Bathrooms (`Backend Gap`)**:
   * `SavedSearch` model has filter fields `bedrooms` and `bathrooms`, and `cronJobs.js` queries `Property` with `{ bedrooms: { $gte }, bathrooms: { $gte } }`.
   * However, `Property.js` schema **does not contain** `bedrooms` or `bathrooms`! Filter queries for bedrooms/bathrooms on Property will return no matches.
4. **No REST Endpoint for Buyers to View Booked Tours (`Backend Gap`)**:
   * `Tour` model links `userId` and `email`, but there is no `GET /api/tours` or `GET /api/user/tours` endpoint for buyers to see their upcoming or past tours. Only `DELETE /api/cancel/:id` exists.
   * Sellers only get a count of `toursBooked` via `/api/seller/stats`, without an endpoint to list the tour roster.
5. **Auth Header Discrepancy in Admin Routes (`Inconsistency`)**:
   * General routes (`verifyToken.js`) accept both HTTP-only cookie `token` and `Authorization: Bearer <token>`.
   * Admin routes (`adminAuth.js`) strictly inspect `req.cookies.token` only. Frontend API clients calling admin endpoints must use `credentials: 'include'`.
6. **No Edit/Delete Endpoints for Reviews (`Backend Gap`)**:
   * Users can create a review (`POST /properties/:id/reviews`) and view reviews (`GET /properties/:id/reviews`), but cannot edit or delete their reviews.
7. **Role Hierarchy Constraint**:
   * Roles are strictly `buyer`, `seller`, `admin`. Any UI references to "agents" or "landlords" should map to the `seller` role.
