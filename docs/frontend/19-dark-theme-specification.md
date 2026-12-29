# Luxus Real Estate — Phase 19: Dark Theme Architecture & Token Specification

**Date**: October 31, 2026  
**Document Status**: Proposal & Architectural Plan  
**Target FigCraft File**: `docs/frontend/luxus-design-system.figcraft`  

---

## 1. Executive Summary & Design Vision

Luxus Real Estate is defined by an understated, minimalist architectural aesthetic. In Light Mode, the interface evokes warm alabaster plaster, crisp limestone, and deep onyx text with brushed champagne bronze accents. 

For **Dark Theme (Nocturne / Obsidian Edition)**, the goal is not a jarring pure black `#000000`, but a curatorial obsidian-and-graphite environment:
- **Canvas**: Deep Obsidian Slate (`#0C0C0B` / `hsl(60 5% 5%)`), providing depth without eye strain.
- **Surfaces & Cards**: Elevated Graphite Layer (`#161615` / `hsl(60 4% 9%)`), subtly elevated above canvas.
- **Borders & Dividers**: Hairline Charcoal (`#292826` / `hsl(45 4% 16%)`), preserving the crisp architectural 1px framing.
- **Primary Typography**: Warm Off-White / Alabaster Chalk (`#F5F4EE` / `hsl(48 20% 95%)`), ensuring strict WCAG AAA contrast (> 12:1).
- **Secondary / Body**: Soft Muted Sand (`#9E9B93` / `hsl(42 6% 60%)`), avoiding washed-out gray text.
- **Champagne Bronze Accent**: Tuned Luminous Bronze (`#D4AF37` / `#C59E38`), recalibrated for vibrant contrast against dark grounds while remaining sophisticated.
- **Property Visuals First**: High-resolution photography remains the sole luminous focus, framed by subtle dark matte borders.

---

## 2. Token Mapping Matrix (Light vs. Dark)

| Design Token | Light Mode Value | Dark Mode (Nocturne) Value | Semantic Role |
| :--- | :--- | :--- | :--- |
| **`--background`** | `48 33% 97%` (`#FAF9F5`) | `60 5% 5%` (`#0C0C0B`) | Base canvas plaster |
| **`--foreground`** | `60 3% 8%` (`#141413`) | `48 20% 95%` (`#F5F4EE`) | Primary display headings & labels |
| **`--card`** | `0 0% 100%` (`#FFFFFF`) | `60 4% 9%` (`#161615`) | Property cards, dropdowns, panels |
| **`--card-foreground`**| `60 3% 8%` (`#141413`) | `48 20% 95%` (`#F5F4EE`) | Card content titles |
| **`--popover`** | `0 0% 100%` (`#FFFFFF`) | `60 4% 10%` (`#1A1A18`) | Modals, context menus, tooltips |
| **`--popover-foreground`**| `60 3% 8%` (`#141413`) | `48 20% 95%` (`#F5F4EE`) | Popover labels |
| **`--primary`** | `60 3% 8%` (`#141413`) | `48 20% 95%` (`#F5F4EE`) | Primary button surface |
| **`--primary-foreground`**| `48 33% 97%` (`#FAF9F5`)| `60 5% 5%` (`#0C0C0B`) | Primary button text |
| **`--secondary`** | `42 20% 92%` (`#EBE8E1`) | `60 4% 14%` (`#242422`) | Secondary button & interactive tags |
| **`--secondary-foreground`**| `60 3% 8%` (`#141413`) | `48 20% 95%` (`#F5F4EE`) | Secondary button text |
| **`--muted`** | `42 20% 94%` (`#F3F1EB`) | `60 4% 12%` (`#1E1E1C`) | Inactive tabs, skeleton loaders |
| **`--muted-foreground`**| `45 3% 40%` (`#8A8780`) | `42 6% 62%` (`#9E9B93`) | Secondary subtitles, captions |
| **`--accent`** | `38 44% 46%` (`#A88242`)| `43 65% 52%` (`#D4AF37`) | Brushed Champagne Bronze accent |
| **`--accent-foreground`**| `0 0% 100%` (`#FFFFFF`)| `60 5% 5%` (`#0C0C0B`) | Text on bronze badges / buttons |
| **`--border`** | `42 20% 90%` (`#EBE8E1`) | `45 4% 16%` (`#292826`) | Hairline 1px structural framing |
| **`--input`** | `42 20% 90%` (`#EBE8E1`) | `45 4% 16%` (`#292826`) | Form input borders |
| **`--ring`** | `38 44% 46%` (`#A88242`) | `43 65% 52%` (`#D4AF37`) | Focus ring indicator |
| **`--success`** | `153 44% 21%` (`#1E4E38`)| `150 48% 38%` (`#329068`) | Approved listing badge & indicators |
| **`--warning`** | `23 82% 31%` (`#92400E`) | `32 75% 45%` (`#C87820`) | Pending review badge |
| **`--destructive`** | `0 70% 35%` (`#991B1B`)| `0 68% 48%` (`#CD3838`) | Rejected listing badge & alerts |

---

## 3. Implementation Blueprint & Execution Plan

### Step 1: Design in FigCraft
- Open `luxus-design-system.figcraft`.
- Create a dedicated Dark Theme artboard displaying:
  1. Dark Color Palette & Variable Swatches.
  2. Nocturne Navigation Bar with Theme Toggle.
  3. Dark Architectural Property Card (showing photo framing, badge, price, location).
  4. Dark Filter Bar & Search Module.

### Step 2: Theme Infrastructure (`next-themes`)
- Install `next-themes` in `luxusrealestate`.
- Wrap the app in a client-side `ThemeProvider` supporting `attribute="class"` and `defaultTheme="system"`.
- Prevent hydration mismatch by adding `suppressHydrationWarning` on `<html>`.

### Step 3: Minimalist Architectural Theme Switcher
- Create a refined `ThemeToggle` component in `Navbar` and `MobileMenu` with smooth transition icons (Sun / Moon) and zero layout shift.
- Support options: `Light`, `Dark`, `System`.

### Step 4: Token Tuning in `globals.css` & Components
- Replace provisional `.dark` classes in `globals.css` with the verified Nocturne HSL values above.
- Verify Leaflet map tile filtering in dark mode (applying inverted contrast CSS filter to keep maps dark and elegant without breaking tile rendering).
- Verify Toast system in dark mode.

### Step 5: Validation & Quality Control
- Run `node scripts/check-hardcoded-colors.mjs`.
- Run `npm run build` to verify zero static/dynamic page generation errors.
- Commit and push to GitHub.

