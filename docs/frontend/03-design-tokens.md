# Luxus Real Estate — Phase 3: Design Tokens & Architectural System Specification

**Generated Date**: October 25, 2026 (Redesigned with Taste-Skill v2, Design Motion Principles & UI/UX Pro Max)  
**Document Status**: Phase 3 Deliverable (Anti-Slop Redesign Complete)  
**FigCraft File**: [`docs/frontend/luxus-design-system.figcraft`](file:///d:/Clones/nextJs/luxusRealState/Luxus%20Main/docs/frontend/luxus-design-system.figcraft)  
**FigCraft Pages for Review**:  
1. **Page 1: `Foundations`** — Warm Alabaster Canvas, Deep Onyx Typography, Brushed Bronze Accents, 8px Spatial Rhythm, Elevation & Motion Curves.  
2. **Page 2: `Components`** — Architectural Cards (44px touch targets), Floating Hairline Search, Emil Kowalski micro-interactions, Skeletons.  

---

## 1. Design Philosophy & Anti-Slop Architectural Guidelines

The redesigned visual system for **Luxus Real Estate** integrates three specialized design skills:
- **Taste-Skill v2 (Anti-Slop Art Direction)**:
  - Eliminates generic AI boilerplate (no emoji-in-text, no floating gradient pills, no useless icon cards).
  - High-substance editorial layout: photos of properties are the visual heroes; the interface steps back into architectural limestone, plaster, and deep onyx.
  - Asymmetric balance, editorial margins, and confident typographic scale.
- **UI/UX Pro Max**:
  - Strict 8px spatial grid (`8, 16, 24, 32, 40, 48, 64, 80, 96, 128px`).
  - Strict WCAG AAA / AA contrast ratios (Deep Onyx `#141413` against Warm Alabaster `#FAF9F5` exceeds 14:1 contrast).
  - Guaranteed touch target dimensions (all buttons and interactive selectors >= 44×44px).
- **Design Motion Principles (Emil Kowalski / Jakub Krehel)**:
  - Context-aware timing: fast 150ms `cubic-bezier(0.16, 1, 0.3, 1)` for button states, 250ms spring curves for modal sheets and overlays.
  - Spatial continuity for search tabs and negotiation state transitions.

---

## 2. FigCraft Canvas Architecture

The design system has been refactored in FigCraft:

### Page 1: Foundations (Canvas ID: `3`, 1440 × 1286 px)
- **Design Tokens Header**: Refined typography with Champagne Bronze eyebrow label (`#A88242`).
- **Color Swatches Row**: Warm Alabaster Canvas (`#FAF9F5`), Crisp Surface (`#FFFFFF`), Deep Onyx (`#141413`), and Brushed Bronze Accent (`#A88242`).
- **Typography Scale**: Typographic scale from Display (48px) down to Micro Caption (11px).
- **Spatial Rhythm & Metrics**: 8px spatial rhythm with limestone hairpins (`#EBE8E1`).

### Page 2: Components (Canvas ID: `49`, 1440 × 2700 px)
- **Section 1: Buttons & Status Badges**:
  - Buttons: Primary Deep Onyx (`#141413`), Brushed Bronze Accent (`#A88242`), Secondary Outline (`#EBE8E1`). Min height >= 41-44px.
  - Badges: `For Sale` (Neutral Umber), `Under Offer` (Brushed Bronze), `Approved` (Forest Verdigris), `Pending` (Terracotta Amber), `Rejected` (Deep Carmine).
- **Section 2: Form Inputs & Hero Search Bar**:
  - Architectural Floating Search Bar with hairline dividers (`#EBE8E1`), clean text labels (zero emoji clutter), and Brushed Bronze Search CTA (`#A88242`).
- **Section 3: Property Cards & Map Pins**:
  - Property Card: 16:10 architectural photo frame, Deep Onyx price tag, and subtle metadata row.
  - Interactive Map Pin: Deep Onyx pill with Brushed Bronze border (`#A88242`).
- **Section 4: Navigation Bar & Header**:
  - Editorial Navbar with Brushed Bronze CTA button and limestone bottom border (`#EBE8E1`).

---

## 3. Design Tokens Specification

### 3.1 Color Scale Tokens

| Token Name | FigCraft Variable | Hex Value | Tailwind Class | Semantic Role / Taste-Skill Guidance |
| :--- | :--- | :--- | :--- | :--- |
| **`bg.canvas`** | `bg/canvas` | `#FAF9F5` | `bg-[#FAF9F5]` | Warm Alabaster Plaster (organic luxury canvas) |
| **`bg.surface`** | `bg/surface` | `#FFFFFF` | `bg-white` | Cards, modals, drawers, floating search |
| **`bg.subtle`** | `bg/surface-hover`| `#F3F1EB` | `bg-[#F3F1EB]` | Table headers, skeleton loaders, segmented tabs |
| **`text.primary`** | `text/primary` | `#141413` | `text-[#141413]` | Deep Onyx (headings, titles, primary price) |
| **`text.secondary`** | `text/secondary` | `#4A4946` | `text-[#4A4946]` | Warm Mineral Umber (body copy, descriptions) |
| **`text.muted`** | `text/muted` | `#8A8780` | `text-[#8A8780]` | Sandstone Muted (captions, micro-labels, placeholders) |
| **`accent.primary`** | `accent/primary` | `#A88242` | `bg-[#A88242]` / `text-[#A88242]` | Brushed Champagne Bronze (singular brand accent) |
| **`accent.hover`** | `accent/hover` | `#967234` | `hover:bg-[#967234]` | Interactive hover state for bronze buttons |
| **`accent.subtle`** | `accent/subtle` | `#F8F3EA` | `bg-[#F8F3EA]` | Soft bronze veil for active filter pills |
| **`border.subtle`** | `border/subtle` | `#EBE8E1` | `border-[#EBE8E1]` | Limestone hairline borders (0.5px–1px) |
| **`border.medium`** | `border/medium` | `#D6D1C4` | `border-[#D6D1C4]` | Focused inputs and active tab indicators |
| **`surface.dark`** | `surface/dark` | `#121211` | `bg-[#121211]` | Deep Espresso/Onyx for architectural hero framing |
| **`state.success`** | `state/success` | `#1E4E38` | `text-[#1E4E38]` / `bg-[#EAF4EF]` | Approved listing tag, verified title badge |
| **`state.warning`** | `state/warning` | `#8F5419` | `text-[#8F5419]` / `bg-[#FAF1E8]` | Pending moderation status |
| **`state.error`** | `state/error` | `#882E2E` | `text-[#882E2E]` / `bg-[#FAEEEE]` | Rejected listing, cancellation warnings |

---

### 3.2 Typography Tokens (Inter)

| Token | Size | Line Height | Weight | Letter Spacing | Tailwind Class |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`display`** | 48px (3.0rem) | 56px | Bold (700) | -0.025em (`tracking-tight`) | `text-5xl font-bold tracking-tight` |
| **`h1`** | 36px (2.25rem) | 44px | SemiBold (600) | -0.02em | `text-4xl font-semibold tracking-tight` |
| **`h2`** | 30px (1.875rem)| 38px | SemiBold (600) | -0.015em | `text-3xl font-semibold` |
| **`h3`** | 24px (1.5rem)  | 32px | SemiBold (600) | -0.01em | `text-2xl font-semibold` |
| **`h4`** | 20px (1.25rem) | 28px | SemiBold (600) | 0 | `text-xl font-semibold` |
| **`body-lg`** | 16px (1.0rem) | 24px | Regular (400) | 0 | `text-base` |
| **`body-base`**| 14px (0.875rem)| 20px | Regular (400) | 0 | `text-sm` |
| **`caption`** | 12px (0.75rem) | 16px | Medium (500) | 0.01em | `text-xs font-medium` |
| **`micro`** | 11px (0.6875rem)| 14px | SemiBold (600)| 0.05em (`tracking-wider`) | `text-[11px] font-semibold uppercase tracking-wider` |

---

### 3.3 8px Spatial Grid & Spacing Tokens

| Token | Pixels | Tailwind Class | Common Usage |
| :--- | :--- | :--- | :--- |
| **`space-1`** | 4px | `p-1`, `gap-1`, `m-1` | Badge padding, micro tag gaps, borders |
| **`space-2`** | 8px | `p-2`, `gap-2`, `m-2` | Small button vertical padding, icon-text gap |
| **`space-3`** | 12px | `p-3`, `gap-3`, `m-3` | Standard button padding, form input vertical padding |
| **`space-4`** | 16px | `p-4`, `gap-4`, `m-4` | Card internal padding, button horizontal padding |
| **`space-6`** | 24px | `p-6`, `gap-6`, `m-6` | Modal internal padding, section margins |
| **`space-8`** | 32px | `p-8`, `gap-8`, `m-8` | Container gutters, hero search bar padding |
| **`space-12`**| 48px | `p-12`, `gap-12`, `m-12`| Section separation, page level vertical rhythm |
| **`space-16`**| 64px | `p-16`, `gap-16`, `m-16`| Header-to-content separation, large grid margins |
| **`space-24`**| 96px | `py-24`, `my-24` | Hero banner vertical spacing |

---

### 3.4 Corner Radius Tokens

| Token | Pixels | Tailwind Class | Applied Elements |
| :--- | :--- | :--- | :--- |
| **`radius-sm`** | 4px | `rounded` / `rounded-sm` | Image badges, code tags, micro tooltips |
| **`radius-md`** | 6px | `rounded-md` | Thumbnail images, small buttons |
| **`radius-lg`** | 8px | `rounded-lg` | Standard buttons, form input fields, tabs |
| **`radius-xl`** | 12px | `rounded-xl` | Property cards, table containers, search bars |
| **`radius-2xl`**| 16px | `rounded-2xl` | Modals, floating dropdowns, empty state cards |
| **`radius-full`**| 9999px | `rounded-full` | Status pills, filter chips, map pins, avatar images |

---

### 3.5 Elevation & Shadow Tokens

| Token | CSS Box Shadow | Tailwind Equivalent | Purpose |
| :--- | :--- | :--- | :--- |
| **`shadow-sm`** | `0 1px 2px 0 rgba(15, 23, 42, 0.05)` | `shadow-sm` | Subtle card borders, input focus |
| **`shadow-md`** | `0 4px 6px -1px rgba(15, 23, 42, 0.07), 0 2px 4px -2px rgba(15, 23, 42, 0.05)` | `shadow-md` | Property cards on hover, map pins |
| **`shadow-lg`** | `0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.04)` | `shadow-lg` | Navigation header on scroll, active dropdowns |
| **`shadow-modal`**| `0 20px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.06)` | `shadow-2xl` | Modals, schedule tour dialogs |

---

## 4. Component Interaction Matrix & Motion Timing

### 4.1 Buttons (Touch Target >= 44px)

| Variant | Normal State | Hover State (150ms `ease-out`) | Active / Pressed | Disabled |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Deep Onyx** | `#141413`, Text `#FFFFFF` | `#262624` | `#0A0A0A` | `#F3F1EB`, Text `#8A8780` |
| **Brushed Bronze Accent** | `#A88242`, Text `#FFFFFF` | `#967234` | `#82622A` | `#F3F1EB`, Text `#8A8780` |
| **Secondary Outline**| Border `#EBE8E1`, Text `#141413` | Border `#D6D1C4`, BG `#FAF9F5` | BG `#F3F1EB` | Border `#F3F1EB`, Text `#8A8780` |
| **Destructive** | `#882E2E`, Text `#FFFFFF` | `#732424` | `#5A1A1A` | `#FAEEEE`, Text `#D49B9B` |

### 4.2 Status Badges (Backend `Property.status` / `Tour.status`)

| Backend Value | Badge Label | Background | Border | Text Color |
| :--- | :--- | :--- | :--- | :--- |
| `approved` / `for sale` | `For Sale` | `#F3F1EB` | `#EBE8E1` | `#141413` |
| `under_offer` | `Under Offer` | `#F8F3EA` | `#A88242` | `#8A6726` |
| `approved` (Admin) | `Approved` | `#EAF4EF` | `#BCE0CE` | `#1E4E38` |
| `pending` (Admin) | `Pending Review` | `#FAF1E8` | `#F2D5B8` | `#8F5419` |
| `rejected` (Admin) | `Revision Required` | `#FAEEEE` | `#F4C7C7` | `#882E2E` |

---

## 5. Tailwind CSS Configuration Snippet

When implementing in Phase 6, `luxusrealestate/tailwind.config.ts` will extend these exact tokens:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        canvas: "#FAF9F5",
        surface: "#FFFFFF",
        subtle: "#F3F1EB",
        onyx: {
          DEFAULT: "#141413",
          50: "#F9F9F8",
          100: "#F3F1EB",
          200: "#EBE8E1",
          300: "#D6D1C4",
          400: "#8A8780",
          500: "#4A4946",
          600: "#363532",
          700: "#262624",
          800: "#1A1A19",
          900: "#141413",
          950: "#0A0A0A",
        },
        bronze: {
          DEFAULT: "#A88242",
          50: "#F8F3EA",
          100: "#F0E4D0",
          200: "#E2CBA3",
          300: "#D2B075",
          400: "#BD9655",
          500: "#A88242",
          600: "#967234",
          700: "#82622A",
          800: "#694D1E",
          900: "#4D3613",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Cormorant Garamond", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      borderRadius: {
        sm: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
        "2xl": "16px",
      },
      boxShadow: {
        luxury: "0 2px 4px rgba(20, 20, 19, 0.02), 0 12px 24px -8px rgba(20, 20, 19, 0.06)",
        "luxury-lg": "0 8px 16px -2px rgba(20, 20, 19, 0.04), 0 24px 48px -12px rgba(20, 20, 19, 0.08)",
      },
      transitionTimingFunction: {
        "out-spring": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
};

export default config;
```

---

## 6. Next Steps & Approval Gateway

Phase 3 redesign is complete. The full architectural design token inventory and FigCraft pages are ready for your review:
- **Foundations Page (Page 1)**: Redesigned in FigCraft (`luxus-design-system.figcraft`) with Warm Alabaster Canvas (`#FAF9F5`), Deep Onyx typography (`#141413`), and Brushed Bronze (`#A88242`).
- **Components Page (Page 2)**: Redesigned in FigCraft (`luxus-design-system.figcraft`) with 44px touch targets, zero emoji clutter, and limestone hairline borders (`#EBE8E1`).
- **Core Public Header & Hero**: Redesigned on **Page - Home (/)** with architectural full-bleed layout and hairline floating search bar.

Per project rules, please review and approve this Foundations & Component redesign before we roll out the full screen-by-screen updates across the remaining batches.
