# UX Research: Real-Time Chat & Purchase Offer Negotiation

> **Page / Component**: Real-Time Chat & Negotiation Center  
> **Route**: `/messages/[conversationId]` or `/chat`  
> **Target Audience**: Buyers and Sellers (Authenticated)  
> **Priority**: Core

---

## 1. Competitive Industry Study (Compass Deal Desk, Opendoor Offer Hub)
* **Real Estate Negotiation Threads**: Unlike standard messaging apps (WhatsApp/Slack), a luxury real estate conversation is inextricably linked to a specific legal property asset.
* **Persistent Header**: Always displays the property thumbnail, title, listed asking price, and current asset status (`for sale` vs `under offer`).
* **Structured Offer Cards**: Offers are not buried in plaintext paragraphs. They are presented as distinct legal/transactional cards embedded directly into the chat flow:
  * Offer Amount (`$3,850,000`)
  * Status badge (`Pending`, `Accepted`, `Countered`, `Rejected`, `Expired`)
  * Expiration countdown (backend enforces 7-day expiry)
  * Terms & notes
  * Action buttons: Accept, Counter, Reject (only visible to recipient)

## 2. User's Main Goal & Primary Action
* **Buyer Goal**: Communicate directly with the estate seller and submit a binding purchase offer.
* **Seller Goal**: Answer property inquiries, evaluate incoming offers, and respond (accept, counter, or reject).
* **Primary Action**: "Submit Purchase Offer" (Buyer) / "Accept Offer" or "Send Counter-Offer" (Seller).

## 3. Content & Components (Mapped to Backend)
* **Conversation Entrance**:
  * Socket.io emit `joinConversation({ propertyId, buyerId, sellerId })`.
  * Server responds with `conversationHistory` (`conversation`, `messages`, `property: { _id, title, price, images }`).
* **Message Thread UI**:
  * Chronological message bubbles (`senderId`, `content`, `messageType: text | image | file`, `fileUrl`, `createdAt`, `status: sent | delivered | read`, `seenBy`).
  * Typing indicator (`typing` / `stopTyping` -> `userTyping` / `userStoppedTyping`).
  * Read receipts (`markAsRead` -> `messageRead`).
  * Emoji reactions toolbar (`sendReaction` -> `messageReaction`).
  * Message editing (`editMessage` -> `messageEdited`) and soft deletion (`deleteMessage` -> `messageDeleted`).
* **Interactive Offer Cards (`isOffer: true`)**:
  * **Buyer View**: Modal / Dialog to submit offer:
    * Amount input (USD) -> validates `> 0`.
    * Notes textarea (optional terms).
    * Emits `sendOffer({ conversationId, amount, notes })`.
  * **Seller Action Bar**:
    * **Accept**: Emits `respondToOffer({ messageId, status: 'accepted' })`. (Locks property to `under offer`, auto-rejects other buyers' offers).
    * **Reject**: Emits `respondToOffer({ messageId, status: 'rejected', notes })`.
    * **Counter**: Emits `counterOffer({ messageId, counterAmount, notes })`.
* **Sidebar Controls**:
  * Pin conversation (`pinConversation`).
  * Archive conversation (`archiveConversation`).

## 4. State Handling & Edge Cases
* **Loading**: Chat skeleton with message bubble placeholders and property header skeleton.
* **Empty Conversation**: Friendly starting prompt: *"You are directly connected with the verified owner of {Property Title}. Inquire about viewing details, terms, or submit an official purchase offer."*
* **Disconnected / Reconnecting**: Amber banner along top: *"Reconnecting to live negotiation server..."* with automatic reconnection.
* **Offer Expired**: Greyed-out offer card displaying *"This offer expired after 7 days without resolution."*
* **Property Already Under Offer (Conflict)**: If seller accepts an offer, all competing buyers receive notification: *"Property is under offer with another buyer"*.

## 5. Responsive Behavior
* **Desktop (1440px)**: 2-column interface (Left 320px: Conversation list / property info; Right: Active chat window with full offer history).
* **Mobile (375px)**: Full-screen conversation view with collapsible property summary drawer at top and bottom sticky input bar.

## 6. Accessibility (a11y)
* New messages announced via `aria-live="polite"` so screen readers speak incoming text.
* Offer cards have semantic headings and high-contrast status pills (emerald for accepted, amber for pending, rose for rejected).
* Keyboard navigation allows tabbing through reaction buttons and action cards.

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Style offer cards with an architectural luxury aesthetic (crisp hairline border, champagne accent numbers, clear legal-style layout).
* **DO**: Provide clear visual confirmation dialog before accepting an offer, as acceptance atomically updates the listing state to `under offer`.
* **AVOID**: Playful cartoonish chat bubbles; use clean, structured cards with refined slate typography.
