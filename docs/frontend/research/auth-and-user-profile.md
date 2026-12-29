# UX Research: Authentication & User Account Suite

> **Portal**: Auth & User Management  
> **Routes**: `/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`, `/complete-signup`, `/profile`, `/favorites`, `/saved-searches`, `/contact`  
> **Target Audience**: All Authenticated & Prospective Users  
> **Priority**: Core

---

## 1. Competitive Industry Study (Compass, Airbnb, Apple ID UX)
* **Distraction-Free Auth**: Luxury platforms present authentication in clean, split-screen layouts (Left: Evocative architectural hero photograph; Right: Ultra-minimal form with generous whitespace, subtle inputs, and Google OAuth SSO).
* **Frictionless Onboarding**: Registration only asks for necessary fields (Name, Email, Password, Role). Role selection (Buyer vs. Seller) is clearly explained with visual benefit pills.
* **Account Hub**: Profile, Saved Favorites, and Saved Searches are grouped under an intuitive account navigation dropdown with unified typography and card layouts.

## 2. User's Main Goals & Primary Actions
* **Auth Goal**: Log in or register securely with email or Google in under 30 seconds.
* **Account Goal**: Manage personal contact info, view saved favorite properties, and organize search alerts.
* **Primary Actions**: "Sign In", "Create Account", "Save Property to Favorites", "Update Profile".

## 3. Content & Components (Mapped to Backend)

### 3.1. Authentication Screens
* **Login (`/login`)**:
  * Inputs: `email`, `password`.
  * Actions: "Sign In" (`POST /api/login`), "Continue with Google" (`GET /api/auth/google`), links to `/forgot-password` and `/register`.
  * Success: Sets HTTP-only `token` and `refreshToken` cookies, redirects to `/properties` or return URL.
* **Register (`/register`)**:
  * Inputs: `username`, `email`, `password` (regex: min 8 chars, 1 uppercase, 1 number), `role` (`buyer` or `seller` toggle card), optional `phone`.
  * Action: "Create Account" (`POST /api/register`).
  * Success: Displays notification to check email for verification link.
* **Email Verification (`/verify-email?token=...`)**:
  * On mount: Calls `POST /api/verify-email` with `{ token }`.
  * Success card: *"Email Verified Successfully. Welcome to Luxus Real Estate."* -> Button to Log In.
  * Resend dialogue: Calls `POST /api/resend-verification` with email (5-minute cooldown timer).
* **Password Reset (`/forgot-password` & `/reset-password?token=...`)**:
  * Forgot: Enters email -> `POST /api/forget-password` (neutral confirmation to prevent user enumeration).
  * Reset: Enters new password -> `POST /api/reset-password/:token` (revokes all active sessions).
* **Complete Google Signup (`/complete-signup?token=...`)**:
  * For first-time Google signups. User picks role (`buyer` or `seller`) and confirms `username` -> `POST /api/complete-google-signup`.

### 3.2. Account Pages
* **User Profile (`/profile`)**:
  * Endpoint: `GET /api/profile`, `PUT /api/profile`.
  * Shows: Avatar, Username, Email, Role pill, Verification badge, Total Properties listed (if seller), Member since date.
  * Form: Update username and phone number.
* **My Favorites (`/favorites`)**:
  * Endpoint: `GET /api/favorites`, `DELETE /api/favorites/:propertyId`.
  * Grid of saved properties with real-time price updates and quick removal heart button.
  * Empty state: *"You haven't saved any luxury properties yet. Click the heart icon on any estate to bookmark it here."*
* **Saved Searches (`/saved-searches`)**:
  * Endpoint: `GET /api/saved-searches`, `DELETE /api/saved-searches/:id`.
  * Cards showing saved search name, filter criteria tags (Category, Min/Max Price, Keywords), and timestamp of last automated email alert.

### 3.3. Contact Us (`/contact`)
* **Endpoint**: `POST /api/submit`.
* **Inputs**: `name`, `email`, `mobile` (validated regex `^\+?[0-9 ]{10,15}$`), `message`.
* Success alert: *"Thank you. Your inquiry has been routed to our concierge team."*

## 4. State Handling & Edge Cases
* **Loading**: Form input skeleton placeholders; card grid pulse skeletons.
* **Validation Errors**: Real-time inline field validation (e.g. invalid email format, weak password, mismatched password confirmation).
* **Account Banned State**: If user account is flagged `isBanned`, login returns HTTP 403. Displays support contact modal: *"This account has been suspended. Please contact concierge support."*
* **Token Expired State**: If reset password link is expired (>1 hour), displays alert: *"This password reset link has expired. Please request a new link."*

## 5. Responsive Behavior
* **Desktop (1440px)**: 50/50 split screen for auth (Left: Full-height architectural hero photo; Right: Centered minimal form container, max-width 440px). Profile and Favorites use spacious 3-column layouts.
* **Mobile (375px)**: Single-column centered auth form with compact brand header. Favorites render as a single-column card stack.

## 6. Accessibility (a11y)
* Password inputs have accessible "Show / Hide Password" toggle buttons with `aria-label`.
* Form errors are connected to inputs via `aria-describedby="[field]-error"`.
* Auto-focus on first form field on page load for rapid keyboard entry.

## 7. Minimalist Design Decisions ("Do This, Avoid That")
* **DO**: Style the Google SSO button with a clean minimal border and authentic Google SVG icon, avoiding heavy colored blocks.
* **DO**: Keep the profile page clean and focused on verified contact details rather than unnecessary social widgets.
* **AVOID**: Multi-page onboarding questionnaires; keep authentication and account setup straightforward and immediate.
