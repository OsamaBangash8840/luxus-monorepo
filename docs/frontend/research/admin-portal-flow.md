# UX Research: Admin Portal & Moderation Center

> **Portal**: Admin Portal (`/admin/*`)  
> **Routes**: `/admin/dashboard`, `/admin/properties`, `/admin/users`, `/admin/categories`  
> **Target Audience**: Platform Administrators  
> **Priority**: Core

---

## 1. Competitive Industry Study (Luxury Marketplace Admin & Moderation Consoles)
* **High-Stakes Curation**: Luxury marketplaces maintain high aesthetic standards. Admin consoles prioritize rapid moderation workflows (side-by-side inspection of submitted property photos, verification of seller details, and one-click approvals).
* **Auditable Enforcement**: When an admin rejects a listing or bans a user, the system must mandate reason documentation and write immutable audit records (`AuditLog`).
* **Active User Enforcement**: Banning a bad actor must immediately terminate existing sessions and sever active WebSocket connections in real time.

## 2. User's Main Goals & Primary Actions
* **Admin Goal**: Moderate pending property submissions to maintain catalog quality and govern user access.
* **Primary Action**: "Approve Listing" or "Reject Listing (with reason)" (`/admin/properties`).

## 3. Content & Components (Mapped to Backend)

### 3.1. Admin Overview Dashboard (`/admin/dashboard`)
* **Endpoint**: `GET /api/admin/stats`.
* **Stats Cards**:
  * Total Registered Sellers (`users`).
  * Total Properties (`properties`).
  * Pending Review (`pending`) - with highlighted badge alerting admin to pending queue.
  * Approved Properties (`approved`).
  * Rejected Properties (`rejected`).
* Quick Navigation: Direct shortcut button: "Review {pending} Pending Submissions".

### 3.2. Property Moderation Center (`/admin/properties`)
* **Endpoints**:
  * `GET /api/admin/pending` (Default active tab).
  * `GET /api/admin/approved`.
  * `GET /api/admin/rejected`.
  * `PUT /api/admin/properties/:id/status` with `{ status, rejectionReason? }`.
* **Moderation Table / Card View**:
  * Property Photo Thumbnail, Title, Price, Category, Address, Seller Name (`seller.username`), Seller Email (`seller.email`), Submission Date.
  * Preview Link: Opens listing preview modal with full photo carousel, description, and specs.
  * Moderation Buttons:
    * **Approve** (Green fill): Calls endpoint with `status: 'approved'`. Backend dispatches approval email to seller with listing link and logs to `AuditLog`.
    * **Reject** (Red border): Opens modal with mandatory text field for `rejectionReason`. Calls endpoint with `status: 'rejected', rejectionReason: '...'`. Backend emails seller with reason and logs to `AuditLog`.

### 3.3. User Management Directory (`/admin/users`)
* **Endpoints**:
  * `GET /api/admin/users?page=...&limit=...&role=...`
  * `PATCH /api/admin/users/:id/ban` with `{ isBanned: boolean }`.
* **User Management Table**:
  * User Avatar, Username, Email, Role pill (`buyer`, `seller`, `admin`), Phone, Verification status (`isVerified` checkmark), Registration date.
  * Role filter dropdown (`All`, `Buyer`, `Seller`, `Admin`).
  * Pagination Bar (`total`, `page`, `pages`).
  * **Ban Switch / Toggle**:
    * Clean toggle switch for `isBanned`.
    * Toggling opens confirmation: *"Are you sure you want to {ban/unban} {username}?"*
    * If banned, backend saves `isBanned = true`, logs to `AuditLog`, and immediately disconnects any live Socket.io sockets for that user.
    * *Protection: Admins cannot be banned (`user.role === 'admin'` check).*

### 3.4. Category Management (`/admin/categories`)
* **Endpoints**:
  * `GET /api/categories`.
  * `POST /api/categories` with `{ name, images: string[] }`.
* **Category Grid**:
  * Displays the 6 supported system categories (`apartment`, `condo`, `house`, `villa`, `shop`, `office`) with active property counts and banner cover images.
  * "Add Category" dialog to upload category cover art.

## 4. State Handling & Edge Cases
* **Loading**: Table skeleton rows with placeholder badges and buttons.
* **Empty Pending Queue**: Celebratory clean state: *"All clear! No listings currently awaiting moderation."*
* **Reject Validation**: Reject button is disabled until the admin inputs at least 10 characters explaining why the property was rejected.
* **Unauthorized / Non-Admin Access**: Automatic redirect to `/login` with error toast: *"Administrator privileges required."*

## 5. Responsive Behavior
* **Desktop (1440px)**: 260px dark sidebar; wide data tables with expandable rows for property details.
* **Tablet (768px)**: Collapsible sidebar; compact table with horizontal scrolling.
* **Mobile (375px)**: Card stack view with large Approve / Reject action buttons per card.

## 6. Accessibility (a11y)
* Moderation modals have explicit keyboard focus trapping.
* Status toggles have `role="switch"` and `aria-checked` states.
* Rejection reason textarea has `aria-required="true"`.

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Place the "Approve" and "Reject" buttons directly in the moderation table row so admins can rapidly process queue items without endless modal clicks.
* **DO**: Provide a quick photo carousel thumbnail preview inside the moderation row.
* **AVOID**: Cluttered multi-colored admin badges; use consistent neutral slate styling with purposeful status accents.
