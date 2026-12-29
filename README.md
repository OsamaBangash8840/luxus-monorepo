# LUXUS Real Estate — Full-Stack Monorepo

> **Production Luxury Real Estate Platform**  
> Integrated architecture with Next.js 15 App Router (`apps/web`) and Node.js / Express REST API with Socket.IO (`apps/api`).

---

## 1. Monorepo Architecture

```
luxus-monorepo/
├── apps/
│   ├── web/                     # Frontend Application (Next.js 15, TypeScript, Tailwind CSS, RTK Query)
│   │   ├── src/app/             # 40 App Router routes (Public, Member, Seller, Admin)
│   │   ├── public/              # Static media, SVG icons, fonts
│   │   ├── Dockerfile           # Multi-stage production container
│   │   └── package.json         # Workspace package: @luxus/web
│   │
│   └── api/                     # Backend API & WebSocket Engine (Express, Mongoose, Socket.IO)
│       ├── controllers/         # Request controllers & business logic
│       ├── models/              # Mongoose data schemas (Property, User, Tour, Escrow, etc.)
│       ├── routes/              # Express API routers with rate limiters
│       ├── socketConnection.js  # Real-time multi-device WebSocket rooms
│       ├── tests/               # Jest integration test suite (100% pass)
│       ├── Dockerfile           # Backend container
│       └── package.json         # Workspace package: @luxus/api
│
├── docs/                        # Complete FigCraft specifications & frontend design system
├── docker-compose.yml           # Unified multi-service orchestration (Mongo + API + Web)
├── package.json                 # Root monorepo orchestration & npm workspaces
├── .env.example                 # Consolidated environment variables reference
└── .gitignore                   # Universal monorepo ignore rules
```

---

## 2. Quickstart & Installation

### Prerequisites
- **Node.js**: `>= 20.0.0`
- **npm**: `>= 10.0.0`
- **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017`) or MongoDB Atlas URI

### Single-Command Setup
Clone the monorepo and install all workspace dependencies in one command:

```bash
# Install root + all workspace dependencies with automatic hoisting
npm install
```

### Environment Configuration
Copy `.env.example` to the respective workspace directories:

```bash
# Configure Frontend environment
cp .env.example apps/web/.env.local

# Configure Backend environment
cp .env.example apps/api/.env
```

---

## 3. Development Workflow

Run both Frontend and Backend concurrently from the root:

```bash
# Start both Web (localhost:3000) and API (localhost:8000) concurrently
npm run dev
```

### Targeted Workspace Commands

| Purpose | Command | Description |
| :--- | :--- | :--- |
| **Dev (All)** | `npm run dev` | Runs Web and API concurrently via `concurrently` |
| **Dev (Web only)** | `npm run dev:web` | Starts Next.js dev server on `http://localhost:3000` |
| **Dev (API only)** | `npm run dev:api` | Starts Express nodemon server on `http://localhost:8000` |
| **Build** | `npm run build` | Compiles Next.js for production (40/40 routes) |
| **Typecheck** | `npm run typecheck` | Static TypeScript validation (`tsc --noEmit`) |
| **Test** | `npm run test` | Runs backend Jest test suite (`8` suites, `23` tests) |
| **Lint** | `npm run lint` | Runs design compliance, color token, and ESLint checks |

---

## 4. Docker Deployment

Spin up the complete full-stack environment (MongoDB, Express API, Next.js Web) with Docker Compose:

```bash
docker compose up -d --build
```

- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`
- **MongoDB**: `localhost:27017`

---

## 5. Production Verification Status

- **Frontend Routes**: `40/40` static and dynamic routes compiled successfully with Next.js 15.
- **Type Safety**: `0 errors` via `npm run typecheck` (`tsc --noEmit`).
- **Backend Suite**: `8/8` test suites passed with `23/23` tests passing (100%).
- **WebSocket Rooms**: Multi-device real-time sync via `user:<userId>` room namespaces.

