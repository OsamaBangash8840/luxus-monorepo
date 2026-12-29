# Phase 5 — Step 5.3 Implementation: Real-Time Negotiation & Offer Escrow Suite (Batch 3 Parity)

> **Routes Implemented**: Negotiation Console (`/chat`, `/messages`)
> **Design Parity**: 100% aligned with FigCraft Batch 3 (Nodes `1475`, `1520`, `1580`) and Warm Alabaster luxury tokens
> **Backend Parity**: Connected to Express & Socket.io server (`socketConnection.js`: `joinConversation`, `newMessage`, `sendOffer`, `respondToOffer`, `offerStatusUpdated`; `chatApi.ts`: `useGetMessagesQuery`, `useSendMessageMutation`)
> **Quality Verification**:
> - `node scripts/check-hardcoded-colors.mjs`: **0 violations (PASSED)**
> - `tsc --noEmit`: **0 errors (PASSED)**

---

## 1. Screen Implementations

### 1.1 Real-Time Negotiation Console (`/chat` & `/messages`)
* **Console Architecture** (`src/app/(pages)/(user)/chat/page.tsx`):
  * **Asset & Escrow Milestone Dossier (Left Column)**:
    * Property context card with current valuation, 10% standard escrow calculation, and direct link to `/properties/[id]`.
    * 4-stage Escrow Settlement Milestones:
      1. *Bilateral Negotiation* (Completed &bull; Emerald)
      2. *Principal Offer Acceptance* (Dynamic state &bull; Emerald when accepted)
      3. *10% Initial Escrow Wire Deposited* (Interactive wire payment trigger)
      4. *Title Deeds & Legal Conveyance* (Pending settlement)
  * **Active Negotiation Stream (Right Column)**:
    * Header with principal seller avatar, online presence indicator (`● Live WebSocket Session`), and primary action trigger `[ Make a Formal Offer ]` in Brushed Champagne Bronze (`#A88242`).
    * **Chat Stream**:
      * Sent bubbles: Deep Onyx `#141413` (`bg-primary text-primary-foreground`).
      * Received bubbles: Warm Alabaster/Limestone (`bg-card border border-border text-foreground`).
      * **Formal Binding Offer Cards**: Rendered with bronze hairline borders, clear acquisition valuation, calculated 10% escrow deposit requirement, terms/contingencies, and recipient determination triggers:
        * `[ Accept & Open Escrow ]` (Deep Emerald `#1E4E38`)
        * `[ Decline ]` (Subtle Terracotta `#991B1B`)
    * **Input Bar**: Clean attachment button (`+`), quick offer trigger, input field, and Deep Onyx `[ Send ]` button.

---

### 1.2 Binding Offer Dossier Modal
* **Modal Controller**:
  * Launched via `[ Make a Formal Offer ]` in the header or message bar.
  * Inputs: Acquisition Offer Price in USD with real-time automatic 10% Escrow deposit calculation.
  * Settlement Conveyance Window selector (30, 45, or 60 calendar days).
  * Bespoke terms & contingencies textarea.
  * Transmits offer via Socket.io `socket.emit('sendOffer', { conversationId, amount, notes, senderId })`.

---

### 1.3 Offer Escrow Milestone & Settlement Review
* **Escrow Wire Modal**:
  * Launched when an offer is accepted by the principal seller.
  * Displays designated Escrow Trustee (*Luxus Escrow Trust Corp Geneva*), deposit amount, and unique wire reference `LX-ESC-XXXXXX`.
  * Allows one-click wire execution updating the escrow milestone to verified trust lock.

---

## 2. Design System & Code Quality Verification

1. **Token Compliance**:
   * Verified by running `node scripts/check-hardcoded-colors.mjs`:
     ```
     ✓ No design system violations found. All colors use semantic tokens.
     ```
2. **TypeScript Integrity**:
   * Verified strict compilation by running `tsc --noEmit`:
     ```
     Process exited with code 0. Zero errors.
     ```
