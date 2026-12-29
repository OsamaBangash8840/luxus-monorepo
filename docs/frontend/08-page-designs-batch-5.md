# Phase 4 — Batch 5: Admin Control Suite (Warm Alabaster Anti-Slop Architecture)

> **Design System**: `luxus-design-system.figcraft` (Page `1975`: `Page - Admin Suite (/admin)`)
> **Aesthetic Direction**: Warm Alabaster Anti-Slop Architecture (Warm Alabaster plaster canvas `#FAF9F5`, Deep Onyx `#141413` primary buttons & typography, Brushed Champagne Bronze `#A88242` accents, Deep Emerald `#1E4E38` executive approval triggers, Subtle Terracotta `#991B1B` rejection alerts, hairline limestone borders `#EBE8E1`, touch targets ≥ 44px, and structured administrative hierarchy)
> **Status**: **COMPLETE (All 5 Screens / Frames Designed, Verified, and Saved in FigCraft)**
> **Backend Parity**: Verified against `server_clone/routes/adminRoutes.js`, `server_clone/controllers/admin.controller.js`, `server_clone/models/AuditLog.js`, `server_clone/models/Property.js`, `server_clone/models/User.js`, and `server_clone/socketConnection.js`.

---

## Page & Frame Directory in FigCraft (Page `1975`)

| Screen | Route / Feature | FigCraft Node | Canvas Dimensions | Type / Description |
| :--- | :--- | :--- | :--- | :--- |
| **Screen 19** | `/admin` (Overview) | `Node 1976` | 1440px x 1080px | Master Executive Console: Platform-wide telemetry (`GET /api/admin/stats`), urgent verification queue (`7 Pending`), live security audit trail, and system health status |
| **Screen 20** | `/admin/properties` | `Node 2051` | 1440px x 1080px | Property Verification & Curatorial Audit: Status filter tabs (`Pending (7)`, `Approved (38)`, `Rejected (3)`), legal title deed inspection, FinCEN AML checks, 4K photo audits, and two-way determination console (`PUT /api/admin/properties/:id/status`) |
| **Screen 21** | `/admin/users` | `Node 2114` | 1440px x 1080px | Member Directory & Moderation: User role classification (`seller`, `user`, `admin`), active sessions, portfolio volume, and live socket severing ban confirmation (`PATCH /api/admin/users/:id/ban`) |
| **Screen 22** | `/admin/logs` | `Node 2165` | 1440px x 1080px | Security & Audit Trail Repository: Immutable Mongoose `AuditLog` records (`approve_property`, `reject_property`, `ban_user`, `unban_user`), administrator identity, timestamp, and audit hashes |
| **Screen 23** | Mobile Admin Suite | `Node 2216` | 375px x 1150px | Responsive mobile administrative console: Condensed 2x2 platform telemetry, high-priority review card with 1-tap approval/revision triggers, and live audit notifications |

---

## 1. Technical Architecture & Backend Mapping

### 1.1 Administrative Telemetry & Statistics (`admin.controller.js`)
* **Endpoint**: `GET /api/admin/stats`
* **Controller**: `getDashboardStats`
* **Response Schema**:
  ```json
  {
    "success": true,
    "data": {
      "users": 142,
      "properties": 48,
      "pending": 7,
      "approved": 38,
      "rejected": 3
    },
    "message": "Admin dashboard stats fetched successfully"
  }
  ```

### 1.2 Curatorial Approval & Revision Pipeline (`admin.controller.js`)
* **`GET /api/admin/pending`**: Fetches all properties in `status: 'pending'` populated with `seller: username email`.
* **`GET /api/admin/approved`**: Fetches verified live properties.
* **`GET /api/admin/rejected`**: Fetches properties awaiting seller revision.
* **`PUT /api/admin/properties/:id/status`**:
  * Body: `{ status: 'approved' | 'rejected', rejectionReason?: string }`.
  * **On Approval**:
    * Updates `status: 'approved'`, records `reviewedBy: req.user._id`, `reviewedAt: new Date()`.
    * Sends automated email to seller with public link: `${FRONTEND_URL}/properties/${property._id}`.
    * Records immutable `AuditLog`: `{ adminId, action: 'approve_property', targetId: property._id, targetModel: 'Property' }`.
  * **On Rejection**:
    * Requires non-empty `rejectionReason`.
    * Updates `status: 'rejected'` and persists `rejectionReason`.
    * Sends email to seller with reason and inquiry link: `${FRONTEND_URL}/contact-us`.
    * Records immutable `AuditLog`: `{ adminId, action: 'reject_property', targetId: property._id, targetModel: 'Property', details: { reason: rejectionReason } }`.

### 1.3 Member Governance & WebSocket Severing (`admin.controller.js`)
* **`GET /api/admin/users`**:
  * Supports pagination (`page`, `limit`) and role filtering (`role=seller|user|admin`).
* **`PATCH /api/admin/users/:id/ban`**:
  * Body: `{ isBanned: boolean }`.
  * Guards against banning another administrator (`FORBIDDEN`).
  * Persists `user.isBanned = !!isBanned`.
  * **Real-Time WebSocket Disconnect**: Iterates active Socket.io instances and immediately severs connections (`socket.disconnect(true)`), instantly ejecting unauthorized sessions from chat and negotiation channels.
  * Records `AuditLog`: `{ adminId, action: isBanned ? 'ban_user' : 'unban_user', targetId: user._id, targetModel: 'User' }`.

### 1.4 Forensic Audit Log Schema (`AuditLog.js`)
* **Model**: `AuditLog`
  ```javascript
  {
    adminId: { type: ObjectId, ref: 'User', required: true },
    action: { type: String, required: true }, // 'ban_user', 'unban_user', 'approve_property', 'reject_property'
    targetId: { type: ObjectId, required: true },
    targetModel: { type: String, required: true }, // 'User', 'Property'
    details: { type: Object }
  }
  ```

---

## 2. Visual Component & Interaction Details

### Screen 19: Admin Overview Dashboard (`/admin`)
* **Top Navigation Bar**: LUXUS wordmark in Bold Obsidian `#0F172A`, gold-bordered `ADMIN CONSOLE` pill (`#FAF5E8` background, `#D4AF37` hairline), primary tabs (`Overview`, `Approvals (7)`, `Users (142)`, `Audit Logs`, `Settings`), and green live indicator `● System & WebSockets Live`.
* **Platform KPI Cards**:
  1. *Pending Curatorial Reviews*: `7 Assets Pending` (`Audit required within 12h SLA`) [Amber `#FFFBEB`]
  2. *Active Global Portfolio*: `38 Live Properties` (`$842,500,000 Portfolio Volume`) [Card White]
  3. *Verified Users & Sellers*: `142 Members` (`54 Sellers · 88 Buyers`) [Card White]
  4. *Revisions / Rejections*: `3 Action Required` (`Awaiting seller document updates`) [Card White]
* **Two-Column Workflow**:
  * *Left*: Urgent Verification Queue with quick `[ Inspect Dossier & Approve → ]` and `[ Request Revisions ]` triggers.
  * *Right*: Live Security & Audit Trail showing streaming admin events with status badges.

### Screen 20: Property Verification & Curatorial Audit (`/admin/properties`)
* **Status Filter Tabs**: `Pending Verification (7)` (Active Obsidian pill), `Live & Approved (38)` (Emerald text), `Needs Revision (3)` (Rose text).
* **Two-Column Curatorial Workspace**:
  * *Left Column (800px)*: Complete property and seller dossier.
    * Asset: *The Bel-Air Promontory Estate* ($42,500,000 USD).
    * Seller: *Elena Rostova* (`elena.rostova@geneva-wealth.ch`).
    * Spatial Blueprint: `14,200 sq.ft · 2.40 Acres · 7 Beds · 11 Baths · GeoJSON [ -118.4468, 34.0837 ]`.
    * Verified Documents: Downloadable PDF pills with green validation checkmarks (`LA County Deed Registry`, `FinCEN Beneficial Ownership Escrow Declaration`).
    * 4K Photography Assets Grid: 4 preview thumbnails with cover selector.
  * *Right Column (488px)*: Curatorial Determination Console.
    * **Option A**: Approve & Syndicate Asset to Catalogue (`PUT /api/admin/properties/:id/status` -> `approved`).
    * **Option B**: Require Curatorial Revision (`PUT /api/admin/properties/:id/status` -> `rejected`) with mandatory `rejectionReason` text area.

### Screen 21: User Moderation & Governance (`/admin/users`)
* **Filter Bar**: `All Users (142)`, `Sellers (54)`, `Buyers (84)`, `Banned (3)`, and instant user search.
* **Member Table**:
  * Member identity, avatar, email, and user ID.
  * Role pill (`SELLER`, `BUYER (HNW)`, `ADMIN`).
  * Compliance status: `✓ Active Verified` or `✕ Suspended / Banned`.
  * Real-time presence: `● Online (WebSocket live)`.
  * Moderation actions: `[ Inspect ]`, `[ Ban ]`.
* **Ban Modal Notification**:
  * Details how banning a member triggers `socket.disconnect(true)` across active servers and logs a security entry in `AuditLog`.

### Screen 22: Platform Security & Audit Logs (`/admin/logs`)
* **Filter Tabs**: `All Records (2,490)`, `Property Approvals (128)`, `Property Rejections (14)`, `User Bans (6)`.
* **Audit Table**:
  * UTC Timestamp and relative time.
  * Administrator identity (`Julian M. · Super Admin`).
  * Action event pills (`approve_property`, `reject_property`, `ban_user`, `unban_user`).
  * Target entity ID and label.
  * Curatorial metadata & rejection reason text.
  * Monospace cryptographic audit hash.

### Screen 23: Mobile Admin Suite (375px)
* **Mobile Experience**:
  * Top bar with LUXUS wordmark and gold ADMIN pill.
  * 2x2 condensed platform telemetry grid (`Pending Reviews: 7`, `Live Estates: 38`).
  * High-priority review card featuring single-tap `[ Approve & Syndicate ]` and `[ Require Revisions ]` actions.
  * Live mobile audit stream.

---

## 3. Design Tokens & Styling Applied

| Token | Hex Value | Usage |
| :--- | :--- | :--- |
| **Deep Onyx** | `#141413` | Primary typography, header titles, primary action buttons |
| **Warm Alabaster Canvas** | `#FAF9F5` | Page body canvas background |
| **Card White** | `#FFFFFF` | Table cards, dossier containers, modals |
| **Brushed Champagne Bronze** | `#A88242` | Eyebrow titles, admin badge borders |
| **Hairline Limestone** | `#EBE8E1` | Table dividers, container borders, input borders |
| **Warm Mineral Umber** | `#4A4946` | Secondary labels, timestamps, metadata |
| **Deep Emerald** | `#1E4E38` / `#EAF4EF` | Approved property pill, approval buttons, online status |
| **Curatorial Amber** | `#92400E` / `#FEF3C7` | Pending review badges, rejection log pill |
| **Subtle Terracotta** | `#991B1B` / `#FDF2F2` | Rejection buttons, banned user pills, modal warnings |
