# Phase 18: Realistic Production Seed Data (API Payloads & MongoDB Collections)

> **Source of Truth**: `server_clone/models/*` & `server_clone/controllers/*`  
> **Automated Seeder**: [`server_clone/seed.js`](file:///d:/Clones/nextJs/luxusRealState/Luxus%20Main/server_clone/seed.js)

This document provides realistic luxury architectural dummy data strictly matching the backend Mongoose schemas, validation rules, and REST endpoints so customers can immediately browse approved listings, filter by category/price/location, inspect GeoJSON map coordinates, read verified client reviews, and schedule tours.

---

## 1. Important Schema Constraints to Know

1. **Category Names (`Category.js`)**:
   - The backend schema strictly enforces an enum on `Category.name`:
     `['apartment', 'condo', 'house', 'villa', 'shop', 'office']`
2. **Customer Visibility (`Property.js`)**:
   - Public routes (`GET /api/properties`, `GET /api/properties/search`, `GET /api/category/:category`) only return properties where `status: "approved"`.
   - When creating a property via `POST /api/properties`, the backend sets `status: "pending"` by default. An Admin must either approve it via `PUT /api/admin/properties/:id/status` with `{ "status": "approved" }`, or you can insert it directly into MongoDB / run `node seed.js` with `status: "approved"`.
3. **GeoJSON Coordinates (`Property.js`)**:
   - `location.coordinates` is `[longitude, latitude]` (longitude first, latitude second) with a `2dsphere` index.

---

## 2. Option A: One-Command Automated Database Seeder

You can populate your MongoDB database with all categories, demo accounts (Admin, Seller, Buyer), 8 approved luxury properties, 2 pending/rejected properties (for Seller/Admin dashboards), reviews, tours, favorites, and saved searches by running:

```bash
cd server_clone
node seed.js
```

### Demo Accounts Created by `seed.js`
| Role | Username | Email | Password | Verified |
| :--- | :--- | :--- | :--- | :--- |
| **Admin** | `Victoria Sterling` | `admin@luxus.estate` | `LuxusAdmin2026!` | `true` |
| **Seller** | `Julian Vance` | `seller@luxus.estate` | `LuxusSeller2026!` | `true` |
| **Seller** | `Elena Rostova` | `elena.rostova@luxus.estate` | `LuxusSeller2026!` | `true` |
| **Buyer** | `Alexander Chen` | `buyer@luxus.estate` | `LuxusBuyer2026!` | `true` |
| **Buyer** | `Sophia Laurent` | `sophia.laurent@luxus.estate` | `LuxusBuyer2026!` | `true` |

---

## 3. Option B: REST API Payloads (Postman / UI / cURL)

### 3.1. Create Categories (`POST /api/categories` — Admin Auth Required)

Send each object below to `POST http://localhost:8000/api/categories` (or import the array in MongoDB `categories` collection):

```json
[
  {
    "_id": "671f00000000000000000101",
    "name": "villa",
    "images": ["https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg"]
  },
  {
    "_id": "671f00000000000000000102",
    "name": "apartment",
    "images": ["https://res.cloudinary.com/yckpvvkb/image/upload/v1793173249/luxus-properties/sky-penthouse.jpg"]
  },
  {
    "_id": "671f00000000000000000103",
    "name": "house",
    "images": ["https://res.cloudinary.com/yckpvvkb/image/upload/v1793173250/luxus-properties/waterfront-haven.jpg"]
  },
  {
    "_id": "671f00000000000000000104",
    "name": "condo",
    "images": ["https://res.cloudinary.com/yckpvvkb/image/upload/v1793173253/luxus-properties/penthouse-hero.jpg"]
  },
  {
    "_id": "671f00000000000000000105",
    "name": "office",
    "images": ["https://res.cloudinary.com/yckpvvkb/image/upload/v1793173252/luxus-properties/alpine-sanctuary.jpg"]
  },
  {
    "_id": "671f00000000000000000106",
    "name": "shop",
    "images": ["https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg"]
  }
]
```

---

### 3.2. Create Properties via API (`POST /api/properties` — Seller/Admin Auth Required)

Note: `POST /api/properties` expects `"category"` as the **category name string** (e.g. `"villa"`, `"apartment"`, `"house"`, `"condo"`, `"office"`, `"shop"`), and automatically resolves the `Category` ObjectId.

#### Property 1 — The Horizon Cantilever Villa (Beverly Hills, CA)
```json
{
  "title": "The Horizon Cantilever Villa — Trousdale Estates",
  "description": "Designed by Pritzker-laureate minimalist architects, The Horizon Villa cantilevers dramatically over a limestone promontory in Trousdale Estates. Floor-to-ceiling motorized Vitrocsa glass walls dissolve the boundary between the travertine grand salon and the 75-foot zero-edge infinity pool overlooking the Pacific Ocean and downtown Los Angeles skyline. Features a subterranean 8-car collector gallery, private screening room, and a temperature-controlled 1,200-bottle wine vault.",
  "price": 28500000,
  "address": {
    "street": "1140 Loma Vista Drive",
    "city": "Beverly Hills",
    "state": "CA",
    "zipCode": "90210",
    "country": "United States"
  },
  "location": {
    "type": "Point",
    "coordinates": [-118.3965, 34.0989]
  },
  "type": "Residential",
  "buildYear": 2024,
  "size": "14,200 sq ft",
  "lotSize": "1.15 Acres",
  "amenities": [
    "75-ft Zero-Edge Infinity Pool",
    "Subterranean 8-Car Collector Gallery",
    "1,200-Bottle Wine Vault",
    "Dolby Atmos Private Cinema",
    "Wellness Spa & Hammam",
    "Crestron Smart Estate Automation",
    "Biometric Security Perimeter"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173250/luxus-properties/waterfront-haven.jpg"
  ],
  "category": "villa"
}
```

#### Property 2 — The Sovereign Triplex Penthouse (Manhattan, NY)
```json
{
  "title": "The Sovereign Sky Penthouse — Billionaires' Row",
  "description": "Crowning the 82nd through 84th floors above Central Park South, this full-floor triplex residence commands 360-degree vistas from the Hudson River to the Atlantic horizon. Accessible via dual private high-speed elevators, the residence features 16-foot ceilings, book-matched Calacatta Viola marble fireplaces, a cantilevered glass conservatory, and a 2,400-square-foot landscaped sky terrace with an outdoor kitchen and reflecting pool.",
  "price": 42000000,
  "address": {
    "street": "220 Central Park South, PH82",
    "city": "New York",
    "state": "NY",
    "zipCode": "10019",
    "country": "United States"
  },
  "location": {
    "type": "Point",
    "coordinates": [-73.9808, 40.7678]
  },
  "type": "Residential",
  "buildYear": 2023,
  "size": "9,850 sq ft",
  "lotSize": "2,400 sq ft Terrace",
  "amenities": [
    "360-Degree Central Park Views",
    "Private High-Speed Elevator Landing",
    "2,400 sq ft Landscaped Sky Terrace",
    "24-Hour White-Glove Concierge",
    "Private Chauffeur Valet Suite",
    "Custom Gaggenau Chef's Culinary Atelier"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173249/luxus-properties/sky-penthouse.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173253/luxus-properties/penthouse-hero.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg"
  ],
  "category": "apartment"
}
```

#### Property 3 — Villa Azure Waterfront Sanctuary (Palm Jumeirah, Dubai)
```json
{
  "title": "Villa Azure — Frond G Private Beachfront Compound",
  "description": "Positioned at the tranquil tip of Frond G on Palm Jumeirah, Villa Azure is a bespoke Mediterranean-modernist compound with 65 meters of private white-sand beachfront and a deep-water yacht mooring for vessels up to 90 feet. Crafted with imported Italian Pietra Grey stone, double-height atrium lounges, a sunken firepit lounge within the lagoon pool, and separate staff quarters.",
  "price": 34800000,
  "address": {
    "street": "Frond G, Signature Villa 14",
    "city": "Dubai",
    "state": "Dubai",
    "zipCode": "00000",
    "country": "United Arab Emirates"
  },
  "location": {
    "type": "Point",
    "coordinates": [55.1389, 25.1185]
  },
  "type": "Residential",
  "buildYear": 2025,
  "size": "16,500 sq ft",
  "lotSize": "1.40 Acres",
  "amenities": [
    "65m Private Beachfront",
    "90-ft Deep-Water Yacht Berth",
    "Lagoon Pool with Sunken Firepit",
    "Rooftop Majlis & Observatory Deck",
    "Private Gym & Cryotherapy Suite",
    "Dedicated Chauffeur & Staff Wing"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173250/luxus-properties/waterfront-haven.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg"
  ],
  "category": "villa"
}
```

#### Property 4 — Chalet Engadin Alpine Sanctuary (St. Moritz, Switzerland)
```json
{
  "title": "Chalet Engadin — Suvretta Slope Architectural Sanctuary",
  "description": "Carved into the prestigious Suvretta hillside of St. Moritz, Chalet Engadin blends board-formed architectural concrete, aged larch timber, and monolithic Vals quartzite. Enjoy true ski-in/ski-out access, an indoor-outdoor heated thermal lap pool overlooking the Engadin valley lakes, a private subterranean wellness clinic, and a formal dining hall for sixteen guests.",
  "price": 31000000,
  "address": {
    "street": "Via Chasellas 48",
    "city": "St. Moritz",
    "state": "Graubünden",
    "zipCode": "7500",
    "country": "Switzerland"
  },
  "location": {
    "type": "Point",
    "coordinates": [9.8214, 46.4892]
  },
  "type": "Residential",
  "buildYear": 2024,
  "size": "11,800 sq ft",
  "lotSize": "0.95 Acres",
  "amenities": [
    "Direct Ski-In / Ski-Out Access",
    "Heated Indoor-Outdoor Thermal Pool",
    "Vals Quartzite Finnish Sauna & Steam Room",
    "Heated Boot & Equipment Gallery",
    "Geothermal Radiant Heating",
    "Internal Glass Lift to All 5 Levels"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173252/luxus-properties/alpine-sanctuary.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg"
  ],
  "category": "house"
}
```

#### Property 5 — One Hyde Park Residence (Knightsbridge, London)
```json
{
  "title": "The Knightsbridge Pavilion Condo — Hyde Park Gate",
  "description": "An extraordinary lateral condominium residence designed by Rogers Stirk Harbour + Partners, spanning an entire wing between Knightsbridge and Serpentine Lake. Features bespoke bronze-framed glazing, museum-grade climate and lighting controls for fine art collections, bullet-resistant windows, and direct underground passage to Mandarin Oriental hotel services.",
  "price": 24900000,
  "address": {
    "street": "100 Knightsbridge",
    "city": "London",
    "state": "Greater London",
    "zipCode": "SW1X 7LJ",
    "country": "United Kingdom"
  },
  "location": {
    "type": "Point",
    "coordinates": [-0.1606, 51.5019]
  },
  "type": "Residential",
  "buildYear": 2022,
  "size": "6,400 sq ft",
  "lotSize": "Lateral Wing",
  "amenities": [
    "Mandarin Oriental 24-Hour Room Service",
    "Museum-Grade Art Humidity Control",
    "21m Ozone Swimming Pool",
    "Private Squash Court & Golf Simulator",
    "Iris-Scanner Elevator Security"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173253/luxus-properties/penthouse-hero.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173249/luxus-properties/sky-penthouse.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg"
  ],
  "category": "condo"
}
```

#### Property 6 — Biscayne Bay Glass House (Miami Beach, FL)
```json
{
  "title": "Casa Brisa — Star Island Waterfront Glass House",
  "description": "Set on an oversized western-facing lot on guard-gated Star Island, Casa Brisa captures uninterrupted sunset views across Biscayne Bay and the Miami skyline. Built 14 feet above sea level with hurricane-rated architectural glass, coral stone colonnades, a 110-foot concrete dock, and a cantilevered guest pavilion.",
  "price": 22500000,
  "address": {
    "street": "28 Star Island Drive",
    "city": "Miami Beach",
    "state": "FL",
    "zipCode": "33139",
    "country": "United States"
  },
  "location": {
    "type": "Point",
    "coordinates": [-80.1518, 25.7768]
  },
  "type": "Residential",
  "buildYear": 2025,
  "size": "12,900 sq ft",
  "lotSize": "0.92 Acres",
  "amenities": [
    "110-ft Superyacht Concrete Dock",
    "Sunset-Facing Resort Infinity Pool",
    "Detached 2-Bedroom Guest Pavilion",
    "Rooftop Putting Green & Sky Lounge",
    "Whole-Estate Solar & Generator Backup"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173250/luxus-properties/waterfront-haven.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173249/luxus-properties/sky-penthouse.jpg"
  ],
  "category": "house"
}
```

#### Property 7 — Geneva Private Family Office Headquarters (Geneva, Switzerland)
```json
{
  "title": "Maison du Lac — Private Family Office & Diplomatic Suite",
  "description": "A discreet Neoclassical-meets-minimalist commercial mansion on Rue du Rhône overlooking Lake Geneva. Engineered specifically for a single-family office, sovereign wealth advisory, or private banking headquarters with SCIF-rated acoustic boardrooms, biometric vault storage, and a private courtyard motor court.",
  "price": 19500000,
  "address": {
    "street": "Rue du Rhône 62",
    "city": "Geneva",
    "state": "Genève",
    "zipCode": "1204",
    "country": "Switzerland"
  },
  "location": {
    "type": "Point",
    "coordinates": [6.1512, 46.2036]
  },
  "type": "Commercial",
  "buildYear": 2023,
  "size": "8,200 sq ft",
  "lotSize": "0.35 Acres",
  "amenities": [
    "SCIF-Rated Acoustic Executive Boardrooms",
    "Subterranean Biometric Vault",
    "Private Secured Motor Court (6 Vehicles)",
    "Executive Dining Room & Sommelier Kitchen",
    "Dedicated Fiber Redundancy & Server Room"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173252/luxus-properties/alpine-sanctuary.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173249/luxus-properties/sky-penthouse.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg"
  ],
  "category": "office"
}
```

#### Property 8 — Via Montenapoleone Flagship Gallery (Milan, Italy)
```json
{
  "title": "Galleria Montenapoleone — Haute Horlogerie Flagship",
  "description": "Triple-height retail and private client salon in the heart of Milan's Quadrilatero della Moda. Restored 18th-century palazzo facade opening into a minimalist Pietra Serena stone gallery with a private VIP rooftop garden for trunk shows and collector receptions.",
  "price": 16800000,
  "address": {
    "street": "Via Montenapoleone 18",
    "city": "Milan",
    "state": "Lombardy",
    "zipCode": "20121",
    "country": "Italy"
  },
  "location": {
    "type": "Point",
    "coordinates": [9.1954, 45.4682]
  },
  "type": "Commercial",
  "buildYear": 2024,
  "size": "5,100 sq ft",
  "lotSize": "0.18 Acres",
  "amenities": [
    "Triple-Height Street Frontage",
    "VIP Private Collector Salon",
    "Armored Display & Vault Infrastructure",
    "Landscaped Rooftop Reception Terrace"
  ],
  "images": [
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173253/luxus-properties/penthouse-hero.jpg",
    "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173249/luxus-properties/sky-penthouse.jpg"
  ],
  "category": "shop"
}
```

---

## 4. Direct MongoDB Collection Import Data (`properties` with `status: "approved"`)

If you are pasting directly into **MongoDB Compass** (`Add Data -> Insert Document`), use the JSON array below for the `properties` collection (matches the Category `_id`s from Section 3.1 and Seller `_id` `671f00000000000000000002`):

```json
[
  {
    "_id": { "$oid": "671f00000000000000000201" },
    "title": "The Horizon Cantilever Villa — Trousdale Estates",
    "description": "Designed by Pritzker-laureate minimalist architects, The Horizon Villa cantilevers dramatically over a limestone promontory in Trousdale Estates. Floor-to-ceiling motorized Vitrocsa glass walls dissolve the boundary between the travertine grand salon and the 75-foot zero-edge infinity pool overlooking the Pacific Ocean and downtown Los Angeles skyline. Features a subterranean 8-car collector gallery, private screening room, and a temperature-controlled 1,200-bottle wine vault.",
    "price": 28500000,
    "address": {
      "street": "1140 Loma Vista Drive",
      "city": "Beverly Hills",
      "state": "CA",
      "zipCode": "90210",
      "country": "United States"
    },
    "location": {
      "type": "Point",
      "coordinates": [-118.3965, 34.0989]
    },
    "type": "Residential",
    "buildYear": 2024,
    "size": "14,200 sq ft",
    "lotSize": "1.15 Acres",
    "amenities": [
      "75-ft Zero-Edge Infinity Pool",
      "Subterranean 8-Car Collector Gallery",
      "1,200-Bottle Wine Vault",
      "Dolby Atmos Private Cinema",
      "Wellness Spa & Hammam",
      "Crestron Smart Estate Automation"
    ],
    "images": [
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173250/luxus-properties/waterfront-haven.jpg"
    ],
    "category": { "$oid": "671f00000000000000000101" },
    "seller": { "$oid": "671f00000000000000000002" },
    "status": "approved",
    "propertyStatus": "for sale",
    "views": 1420
  },
  {
    "_id": { "$oid": "671f00000000000000000202" },
    "title": "The Sovereign Sky Penthouse — Billionaires' Row",
    "description": "Crowning the 82nd through 84th floors above Central Park South, this full-floor triplex residence commands 360-degree vistas from the Hudson River to the Atlantic horizon. Accessible via dual private high-speed elevators, the residence features 16-foot ceilings, book-matched Calacatta Viola marble fireplaces, a cantilevered glass conservatory, and a 2,400-square-foot landscaped sky terrace.",
    "price": 42000000,
    "address": {
      "street": "220 Central Park South, PH82",
      "city": "New York",
      "state": "NY",
      "zipCode": "10019",
      "country": "United States"
    },
    "location": {
      "type": "Point",
      "coordinates": [-73.9808, 40.7678]
    },
    "type": "Residential",
    "buildYear": 2023,
    "size": "9,850 sq ft",
    "lotSize": "2,400 sq ft Terrace",
    "amenities": [
      "360-Degree Central Park Views",
      "Private High-Speed Elevator Landing",
      "2,400 sq ft Landscaped Sky Terrace",
      "24-Hour White-Glove Concierge",
      "Custom Gaggenau Chef's Culinary Atelier"
    ],
    "images": [
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173249/luxus-properties/sky-penthouse.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173253/luxus-properties/penthouse-hero.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg"
    ],
    "category": { "$oid": "671f00000000000000000102" },
    "seller": { "$oid": "671f00000000000000000002" },
    "status": "approved",
    "propertyStatus": "for sale",
    "views": 2180
  },
  {
    "_id": { "$oid": "671f00000000000000000203" },
    "title": "Villa Azure — Frond G Private Beachfront Compound",
    "description": "Positioned at the tranquil tip of Frond G on Palm Jumeirah, Villa Azure is a bespoke Mediterranean-modernist compound with 65 meters of private white-sand beachfront and a deep-water yacht mooring for vessels up to 90 feet. Crafted with imported Italian Pietra Grey stone, double-height atrium lounges, and a sunken firepit lounge within the lagoon pool.",
    "price": 34800000,
    "address": {
      "street": "Frond G, Signature Villa 14",
      "city": "Dubai",
      "state": "Dubai",
      "zipCode": "00000",
      "country": "United Arab Emirates"
    },
    "location": {
      "type": "Point",
      "coordinates": [55.1389, 25.1185]
    },
    "type": "Residential",
    "buildYear": 2025,
    "size": "16,500 sq ft",
    "lotSize": "1.40 Acres",
    "amenities": [
      "65m Private Beachfront",
      "90-ft Deep-Water Yacht Berth",
      "Lagoon Pool with Sunken Firepit",
      "Rooftop Majlis & Observatory Deck",
      "Private Gym & Cryotherapy Suite"
    ],
    "images": [
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173250/luxus-properties/waterfront-haven.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg"
    ],
    "category": { "$oid": "671f00000000000000000101" },
    "seller": { "$oid": "671f00000000000000000003" },
    "status": "approved",
    "propertyStatus": "for sale",
    "views": 1895
  },
  {
    "_id": { "$oid": "671f00000000000000000204" },
    "title": "Chalet Engadin — Suvretta Slope Architectural Sanctuary",
    "description": "Carved into the prestigious Suvretta hillside of St. Moritz, Chalet Engadin blends board-formed architectural concrete, aged larch timber, and monolithic Vals quartzite. Enjoy true ski-in/ski-out access, an indoor-outdoor heated thermal lap pool overlooking the Engadin valley lakes, and a private subterranean wellness clinic.",
    "price": 31000000,
    "address": {
      "street": "Via Chasellas 48",
      "city": "St. Moritz",
      "state": "Graubünden",
      "zipCode": "7500",
      "country": "Switzerland"
    },
    "location": {
      "type": "Point",
      "coordinates": [9.8214, 46.4892]
    },
    "type": "Residential",
    "buildYear": 2024,
    "size": "11,800 sq ft",
    "lotSize": "0.95 Acres",
    "amenities": [
      "Direct Ski-In / Ski-Out Access",
      "Heated Indoor-Outdoor Thermal Pool",
      "Vals Quartzite Finnish Sauna & Steam Room",
      "Geothermal Radiant Heating",
      "Internal Glass Lift to All 5 Levels"
    ],
    "images": [
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173252/luxus-properties/alpine-sanctuary.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173254/luxus-properties/penthouse-interior.jpg",
      "https://res.cloudinary.com/yckpvvkb/image/upload/v1793173248/luxus-properties/villa-modernist.jpg"
    ],
    "category": { "$oid": "671f00000000000000000103" },
    "seller": { "$oid": "671f00000000000000000003" },
    "status": "approved",
    "propertyStatus": "for sale",
    "views": 1340
  }
]
```

---

## 5. Reviews Dummy Data (`POST /api/properties/:id/reviews` or `reviews` Collection)

```json
[
  {
    "propertyId": { "$oid": "671f00000000000000000201" },
    "userId": { "$oid": "671f00000000000000000004" },
    "name": "Alexander Chen",
    "rating": 5,
    "message": "Toured The Horizon Villa during twilight. The cantilevered travertine terrace and unobstructed sightlines from downtown LA to Catalina Island are unmatched in Trousdale."
  },
  {
    "propertyId": { "$oid": "671f00000000000000000201" },
    "userId": { "$oid": "671f00000000000000000005" },
    "name": "Sophia Laurent",
    "rating": 5,
    "message": "Museum-grade detailing throughout. The subterranean collector gallery and Vitrocsa motorized glazing transitions are executed to perfection."
  },
  {
    "propertyId": { "$oid": "671f00000000000000000202" },
    "userId": { "$oid": "671f00000000000000000004" },
    "name": "Alexander Chen",
    "rating": 5,
    "message": "The north-facing Central Park views from the 82nd floor salon feel suspended in mid-air. White-glove concierge and private elevator arrival were seamless."
  }
]
```

