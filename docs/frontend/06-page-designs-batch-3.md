# Phase 4 · Batch 3-R — Real-Time Chat & Offers Suite (Anti-Slop Modern Minimalist)

> **Design System**: `luxus-design-system.figcraft` (Page `1475`: `Page - Messages & Offers (/messages)`)
> **Aesthetic Direction**: Anti-slop architectural minimalism — Warm Alabaster Plaster (`#FAF9F5`), Crisp White panels (`#FFFFFF`) with limestone hairline borders (`#EBE8E1`), Deep Onyx typography & sent bubbles (`#141413`), and Brushed Champagne Bronze accents (`#A88242`). Expansive whitespace, zero emoji clutter (`+` attachment icon, clean text triggers), and strict ≥44px touch targets.
> **Status**: **COMPLETE (All 4 Screens Redesigned & Saved)**
> **Backend Parity**: Verified against `server_clone/models/Conversation.js`, `server_clone/models/Messages.js`, `server_clone/controllers/payment.controller.js`, `server_clone/socketConnection.js`, and Stripe Payment Intents.

---

## Page & Frame Directory in FigCraft (Page `1475`)

| Screen | Route / Feature | FigCraft Node | Canvas Dimensions | Type / Description |
| :--- | :--- | :--- | :--- | :--- |
| **Screen 10** | `/messages` (Inbox) | `Node 1476` (Left Column `Node 1484`) | 360px × 888px | Conversation list, search, filters (`All`, `Pinned`, `Archived`), telemetry badges |
| **Screen 11** | `/messages/[id]` (Active Thread) | `Node 1476` (Center Column `Node 1510`) | 720px × 888px | Real-time negotiation thread, interactive offer cards (`isOffer: true`), typing indicator, composer |
| **Screen 12** | Make an Offer Modal | `Node 1564` | 680px × 480px | Binding proposal dialog: `amount`, `expiresAt`, `notes`, escrow preview, counter-offer support |
| **Screen 13** | Offer Status & Escrow Checkout | `Node 1588` | 680px × 460px | Milestone progress tracker, Stripe payment intent escrow authorization (`POST /api/create-payment-intent`) |
| **Mobile** | Responsive Negotiation Stream | `Node 1607` | 375px × 960px | Mobile negotiation thread with sticky pending offer banner, slide-over summary, and mobile composer |

---

## 1. Technical Architecture & Backend Mapping

### 1.1 Real-Time WebSocket Events (`socketConnection.js`)
* **`joinConversation`**: Authenticates user and loads message history with participants and property binding.
* **`newMessage`**: Dispatches text, images, or documents (`messageType ∈ {'text', 'image', 'file'}`).
* **`sendOffer`**: Buyer-only event `{ conversationId, amount, notes }` creating a formal proposal card with `isOffer: true` and `offerDetails.status = 'pending'`.
* **`respondToOffer`**: Counterparty response event `{ messageId, status: 'accepted' | 'rejected', notes }`.
* **`counterOffer`**: Counterparty negotiation event `{ messageId, counterAmount, notes }` updating status to `'countered'`.
* **`pinConversation` & `archiveConversation`**: User conversation management events updating `pinnedBy` and `status: 'active' | 'archived'`.
* **`typing` / `stopTyping`**: Real-time presence broadcasts.
* **`sendReaction`**: Reaction telemetry on individual message bubbles.

### 1.2 Stripe Escrow / Deposit Protocol (`paymentRoutes.js`)
* **`POST /api/create-payment-intent`**: Invoked upon offer acceptance or for reservation deposits, generating a 256-bit Stripe client secret with `{ propertyId, userId }` metadata for regulated escrow holding.

---

## 2. Visual Component & Interaction Details

### 2.1 Master 3-Column Negotiation Workspace (`Node 1476` — 1440px Desktop)
1. **Left Inbox Column (`Node 1484` — 360px)**:
   * Header with total conversation count: `Messages (3)`.
   * Search input with clean icon for instant filtering by property title or counterparty name.
   * Conversation Cards with active selection styling (`#FAF9F5`, border `#EBE8E1`), timestamps, and pending offer pills (`● Pending Offer: $32.0M` with `#A88242` accent).
2. **Center Thread Column (`Node 1510` — 720px)**:
   * Thread Header: Seller avatar (`JM`), full name and title (*Julian Montgomery · Sotheby's Senior Director*), live presence indicator (*● Active Now*), property name (*Villa Solstice · $34.5M Asking*), and Pin/Actions controls. Border `1px solid #EBE8E1`.
   * Chat Stream: Timestamp dividers, received messages (left-aligned white bubbles with `#EBE8E1` border), and sent messages (right-aligned Deep Onyx `#141413` bubbles with crisp white text and read receipts `✓✓`).
   * **Interactive Formal Offer Card (`Node 1531`)**:
     * Embedded directly inside the message timeline when `isOffer: true`.
     * Card Border: Refined Brushed Champagne Bronze (`1.5px solid #A88242`) with `#FFFFFF` card fill.
     * Eyebrow: `FORMAL ACQUISITION OFFER` (`#A88242`) + Status badge (`● Pending Review`).
     * Offer Amount: `$32,000,000 USD` (26px Bold `#141413`).
     * Contextual calculation: `-$2.5M (-7.2%) under asking ($34.5M). Contingent on mooring survey.`
     * Action Bar: `Accept Offer` (`#A88242` bronze CTA with white text), `Counter-Offer` (`#FFFFFF` with `#EBE8E1` border), and expiry telemetry (`Expires in 47h 15m`).
   * Thread Input Bar (`Node 1544`): Attachment trigger (`+` icon), clean message input field (`#FAF9F5` fill, `#EBE8E1` stroke), quick shortcut button `Make an Offer` (`#FAF9F5` fill, `#A88242` stroke & label), and solid Deep Onyx `#141413` send button.
3. **Right Property Dossier Column (`Node 1552` — 360px)**:
   * Property thumbnail (`#121211` dark foundation) and verified title badge.
   * Key specs: `$34,500,000` Asking, 6 Beds, 8 Baths, 9,400 SQ.FT.
   * Active Acquisition Summary Card: Current bid status, escrow readiness indicator (`Escrow Deposit: 10% ($3.2M) Ready` in Emerald `#1E4E38`).
   * Direct CTA: `Download Legal Dossier (PDF)` with hairline `#EBE8E1` stroke.

### 2.2 Screen 12: Make an Offer Modal (`Node 1564` — 680px)
* Modal Eyebrow: `OFFER PROTOCOL · BINDING PROPOSAL` (`#A88242`).
* Title: `Submit Acquisition Proposal` (`#141413`).
* Offer Amount Input: Form field with formatted currency `$ 32,000,000.00` and validation for positive numbers.
* Validity Period Selector: Radio options for `24 Hours`, `48 Hours` (Active), and `7 Days`.
* Contingencies & Terms Textarea: Notes describing structural survey and title conditions.
* Real-time earnest deposit preview: `10% Escrow ($3,200,000) due upon acceptance`.
* Primary CTA: `Dispatch Offer →` (`#A88242` Brushed Champagne Bronze, 44px height).

### 2.3 Screen 13: Offer Status & Escrow Checkout (`Node 1588` — 680px)
* Status Banner: `OFFER ACCEPTED · ESCROW ACTIVATED` (`#1E4E38` Deep Emerald).
* 4-Stage Transaction Milestone Tracker:
  * `✓ Offer Accepted` (Completed)
  * `● Escrow Deposit` (Active Current Step)
  * `Legal Diligence` (Upcoming)
  * `Settlement` (Upcoming)
  * Fill: `#FAF9F5`, Stroke: `1px solid #EBE8E1`.
* Regulated Stripe Escrow Checkout Card (`Node 1599`):
  * Stripe Card Element mockup with masked number, expiry, CVC, and 256-bit encryption note.
  * Fill: `#FAF9F5`, Stroke: `1px solid #EBE8E1`.
* Primary CTA: `Authorize Escrow Deposit ($3,200,000) →` (`Node 1605`: `#A88242` Brushed Bronze, 44px height).

### 2.4 Mobile Negotiation Stream (`Node 1607` — 375px)
* Compact mobile header with back button, counterparty name, and direct telephone call trigger. Border `#EBE8E1`.
* Sticky Pending Offer Banner: Warm Champagne bar (`#FDFBF7`, border `#A88242`) displaying `Pending Offer: $32.0M USD · View Offer →`.
* Responsive message bubbles with timestamps and delivery checkmarks (Sent: `#141413`).
* Mobile composer bar with quick `Offer` button (`#FAF9F5` fill, `#A88242` stroke) and `#141413` send trigger.

---

## 3. Batch 3-R Review & Next Steps

All 4 screens of Batch 3-R are complete, fully documented, and saved in `luxus-design-system.figcraft`.

* **Phase 4 Status**:
  * Batch 1: Completed (Screens 1–3: Home, Catalogue, Details)
  * Batch 2: Completed (Screens 4–9: Login, Register, Profile, Favorites, Saved Searches, Contact)
  * Batch 3: **COMPLETED** (Screens 10–13: Chat Inbox, Active Negotiation Thread, Make Offer Modal, Escrow Review)
* **Upcoming Next Phase / Batch Options**:
  * **Option A**: Proceed to **Batch 4: Seller & Property Management Suite** (Screens 14–18: Seller Dashboard, Add/Edit Property Wizard, My Listings Manager, Tour Requests Schedule).
  * **Option B**: Proceed to **Phase 5: Next.js Frontend Code Implementation** for Batches 1, 2 & 3.
