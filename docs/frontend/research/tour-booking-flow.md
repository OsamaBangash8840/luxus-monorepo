# UX Research: Tour Booking & Stripe VIP Payment Flow

> **Component / Flow**: Tour Booking Modal & Checkout  
> **Trigger Routes**: `/properties/[id]`, `/book-tour/[propertyId]`  
> **Target Audience**: Prospective Buyers, High-Net-Worth VIP Clients  
> **Priority**: Core

---

## 1. Competitive Industry Study (Compass Private Showing, Airbnb Experiences Checkout)
* **Two-Step Luxury Scheduling**:
  * Step 1: Select preferred date on a clean calendar and pick an available 30-minute time slot.
  * Step 2: Choose viewing tier:
    * **Standard Private Showing** (Complimentary): Direct walkthrough with property representative.
    * **VIP Premium Concierge Tour** ($50.00 USD): Private chauffeured viewing, architectural dossier, champagne reception, dedicated senior agent.
* **Frictionless Payment**: If VIP tier is selected, Stripe Elements embeds seamlessly into the modal without redirecting off-site.

## 2. User's Main Goal & Primary Action
* **Main Goal**: Reserve a confirmed 30-minute private walkthrough of the estate on a specific date and time.
* **Single Primary Action**: Confirm Reservation (Free) or Pay & Book ($50 USD VIP Tour).

## 3. Content & Components (Mapped to Backend)
* **Date Picker & Slot Selector**:
  * Date selection -> triggers `GET /api/available-slots?propertyId=...&date=YYYY-MM-DD`.
  * Available slots chips (`09:00 AM - 09:30 AM`, `10:00 AM - 10:30 AM`, etc., operating 09:00 - 18:00 Asia/Dubai time).
* **Tour Tier Selector**:
  * Radio/Toggle card between Free (`isPremium: false`) and VIP Concierge (`isPremium: true`).
* **Contact Information Form**:
  * `name`, `email`, `phone`, `message` (auto-filled from user profile if authenticated).
* **Stripe Payment Elements (VIP Tour only)**:
  * Trigger: `POST /api/create-payment-intent` with `{ propertyId }`.
  * Backend returns `{ clientSecret, paymentIntentId }` for fixed amount $50.00 (5000 cents USD).
  * Stripe Card Element / Apple Pay / Google Pay embedded securely.
* **Confirmation Action**:
  * Submits `POST /api/schedule-tour` with `{ propertyId, name, email, phone, date, time, message, isPremium, paymentIntentId? }`.
* **Cancellation Modal / Action**:
  * Action: `DELETE /api/cancel/:id`.
  * If tour is premium and cancelled >24 hours before start time, backend triggers automated Stripe refund. Clear UX notice: *"Free cancellation and 100% refund up to 24 hours prior to tour"*.

## 4. State Handling & Edge Cases
* **Loading Slots**: Shimmering chips while fetching `/available-slots`.
* **No Slots Available**: Friendly notice: *"All private viewing slots are booked for this date. Please choose an alternative date on the calendar."*
* **Payment Failure**: Inline Stripe error message with card error code (e.g. "Card declined", "Insufficient funds") without resetting user form inputs.
* **Slot Conflict (409 Conflict)**: If another buyer books the exact slot simultaneously: *"This time slot was just reserved by another client. Please select another slot."*
* **Success State**: Elegant confirmation modal with calendar invite download (.ics) and confirmation email notice.

## 5. Responsive Behavior
* **Desktop**: Centered floating modal with 2-column layout (Left: Property summary & date picker; Right: Slot chips & Stripe checkout).
* **Mobile**: Bottom sheet that expands to full screen on interaction, with sticky "Confirm Reservation" button above keyboard.

## 6. Accessibility (a11y)
* Calendar widget is fully keyboard-accessible with arrow key date navigation.
* Slot chips have `role="radio"` with `aria-checked` states.
* Error alerts have `role="alert"` for instant screen-reader announcements.

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Clearly distinguish the VIP tour option with a subtle gold accent border and badge, rather than pushy upsell graphics.
* **DO**: Automatically pre-populate the buyer's name, email, and phone from their authenticated session.
* **AVOID**: Giant multi-page wizards; keep the entire booking flow inside a single responsive modal.
