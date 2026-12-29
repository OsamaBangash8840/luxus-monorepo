# Phase 20: 404 Page Not Found Architectural Redesign

## 1. Problem Statement
The original 404 page was ambiguous and misleading:
- Displayed the headline **"Property Not Found"**, leading users to believe an active property was missing or deleted even when hitting general unrouted links (e.g. invalid profile, typo in URL, or broken admin routes).
- Lacked a prominent visual **404** anchor, so users could not immediately recognize that an HTTP 404 routing error had occurred.
- Offered no active wayfinding mechanism for users who mistyped an address.

## 2. Architectural Design Specifications
The redesign elevates the 404 screen to an architectural error state consistent with the modern minimalist luxury design system:

### Visual Elements
1. **Monumental 404 Numeral Watermark**:
   - `text-[120px] sm:text-[180px] md:text-[220px]` in `font-mono font-black` with low opacity (`text-foreground/[0.07]`).
   - Acts as an unmistakable typographic anchor signaling 404 immediately.
2. **Status Pill**:
   - Layered over the numeral watermark: `HTTP 404 • Page Not Found`.
   - Accompanied by a pulsing Champagne Bronze dot (`bg-accent animate-pulse`) and `ShieldAlert` icon.
3. **Clear Typography**:
   - Headline: **Page Not Found** (`text-3xl sm:text-5xl md:text-6xl font-extrabold`).
   - Reassuring narrative explaining possible reasons (acquired estate, typo, or moved resource).
4. **Direct Search Recovery**:
   - An inline search console embedded directly on the 404 page allowing visitors to type city, enclave, or property keywords and be directed to filtered results in 1 click.
5. **Clear Wayfinding CTAs**:
   - Primary: **Return to Sanctuary** (`/`) with `Home` icon.
   - Secondary: **Explore Active Estates** (`/properties`) with `Compass` icon.
6. **Curated Enclave Directory**:
   - Direct pills to real backend categories (`Modernist Villas`, `Sky Penthouses`, `Waterfront Havens`, `Architectural Icons`, and `Private Client Desk`).

### Design Tokens & Dark Mode Compatibility
- Semantic colors only: `bg-background`, `text-foreground`, `text-body`, `border-border`, `bg-card`, `text-accent`.
- Seamless transition between Light mode and Nocturne Dark Mode.
- 8px grid spacing, 2px border radius.

