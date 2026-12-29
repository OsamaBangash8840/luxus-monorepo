# Centralized Auth State & Route Protection Architecture

## 1. Overview
Previously, authentication in the frontend relied on ad-hoc, individual cookie checks (`getCookie('token')` vs `getCookie('user_data')`) scattered across separate pages (`admin/layout.tsx`, `AddProperty/index.tsx`, `Navbar/index.tsx`, `login/page.tsx`, `chat/page.tsx`, `stats/index.tsx`, etc.). This caused fragmented state, token desynchronization across components, and missing route guards.

We replaced individual cookie checks with a **Centralized Authentication & Route Protection System**:
1. **Centralized Redux Auth Slice**: Stores user, token, authentication status, and loading state in Redux. Handles all cookie read/write/delete operations synchronously.
2. **`useAuth` Custom Hook**: Provides universal reactive access to `user`, `token`, `isAuthenticated`, `isLoading`, `role`, `isAdmin`, `isSeller`, `login`, and `logout`.
3. **Next.js Edge Middleware (`src/middleware.ts`)**: Server-side edge protection that intercepts all HTTP/browser visits to protected and guest-only routes with HTTP 307 redirects before any HTML is served.
4. **Client-Side `AuthGuard` Component (`src/app/components/common/AuthGuard`)**: Seamless client-side route guard that renders an architectural shimmer `<Skeleton />` during authentication check and prevents unauthorized navigation.
5. **Unified User Portal Layout (`src/app/(pages)/(user)/user/layout.tsx`)**: Wraps all `/user/*` routes in `<AuthGuard>` in a single centralized declaration.

---

## 2. Component & Architecture Map

### 2.1 Centralized Redux Slice (`src/app/lib/features/auth/authSlice.ts`)
- **State Schema**:
  ```ts
  export interface AuthState {
    user: UserProfile | null
    token: string | null
    isAuthenticated: boolean
    isLoading: boolean
  }
  ```
- **Actions**:
  - `setCredentials({ user, token })`: Updates Redux state, writes `user_data` and `token` cookies (7 days max-age, root path `/`), and emits `luxus-auth-changed` event.
  - `updateUser(partialUser)`: Updates user profile fields in Redux and rewrites `user_data` cookie.
  - `syncFromCookies()`: Reads cookies upon app mount or cross-tab storage events, extracts user data, sets `isAuthenticated`, and marks `isLoading: false`.
  - `logout()`: Clears Redux state, deletes `token` and `user_data` cookies, and broadcasts logout to all listeners.

### 2.2 Centralized `useAuth` Hook (`src/app/hooks/useAuth.ts`)
Exposes a clean API for all components:
```ts
const {
  user,
  token,
  isAuthenticated,
  isLoading,
  role,
  isAdmin,
  isSeller,
  login,
  logout,
  updateProfile,
  sync,
} = useAuth()
```

### 2.3 Edge Middleware (`src/middleware.ts`)
Runs at the Next.js edge level on all matched routes:
- **Protected Routes**:
  - `/admin/:path*` (requires authentication + `role === 'admin'`)
  - `/user/:path*` (requires authentication)
  - `/properties/addProperty` (requires authentication)
  - `/favorites`, `/saved-searches`, `/messages`, `/chat` (requires authentication)
  - Unauthenticated visitors are redirected to `/login?redirect=${pathname}`.
  - Authenticated non-admin visitors attempting to access `/admin` are redirected to `/`.
- **Guest-Only Routes**:
  - `/login`, `/register`, `/signup`
  - Authenticated visitors are automatically redirected to `/admin/dashboard` (if admin) or `/properties`.

### 2.4 Client-Side Route Guard (`AuthGuard`)
- Renders an architectural skeleton while `isLoading` is true.
- If unauthenticated, triggers immediate replacement to `/login?redirect=...`.
- If role does not match `requiredRole` (`'admin'` or `'seller'`), displays an architectural clearance notice with a "Return to Sanctuary" button.

---

## 3. Pages & Components Refactored
| Component / Route | Previous Behavior | New Centralized Architecture |
|---|---|---|
| `Navbar` | Read `getCookie('token')` once on mount via local state | Uses `useAuth()`. Reactively updates login avatar, name, and role immediately upon login or logout without page reload. |
| `admin/layout.tsx` | Local `useEffect` checking `getCookie('token')` | Wrapped in `<AuthGuard requiredRole="admin">`. No manual cookie checks. |
| `(user)/user/layout.tsx` | No layout wrapper; individual page checks | Centralized `<AuthGuard>` wrapping all `/user/*` subroutes (`profile`, `favorites`, `saved-searches`, `seller`, etc.). |
| `properties/addProperty` | Local `useEffect` checking `getCookie('token')` | Wrapped in `<AuthGuard>` at page level; removed `getCookie` and redundant redirects. |
| `chat/page.tsx` | Directly read `getCookie('token')` | Obtains `token` from `useAuth()`; wrapped in `<AuthGuard>`. |
| `admin/dashboard/stats` | Checked `getCookie('token')` and skipped queries | Uses `isAuthenticated` from `useAuth()`. |
| `login/page.tsx` | Directly called `setCookie` with raw JSON | Calls `authenticateUser(user, token)` from `useAuth()`, redirecting to `redirect` param or role dashboard. |
| `RegisterMain.tsx` | Directly called `setCookie` | Calls `authenticateUser(user, token)` from `useAuth()`. |
| `updateUserProfile` | Directly called `setCookie` | Calls `updateProfile(user)` from `useAuth()`. |
| `axiosBaseQuery.ts` | Only checked `getCookie('token')` | Gracefully resolves token from either `token` cookie or inside `user_data` cookie. |

---

## 4. Verification Test Results
- **TypeScript**: `tsc --noEmit` exited with 0 errors.
- **Design Tokens**: `check-hardcoded-colors.mjs` passed with 0 violations.
- **Next.js Production Build**: `next build` completed with all 39 static and dynamic routes compiled successfully.
- **Route Interception Tests**:
  - `GET /user/favorites` (unauthenticated) -> `HTTP 307` redirect to `/login?redirect=%2Fuser%2Ffavorites`
  - `GET /admin/dashboard` (unauthenticated) -> `HTTP 307` redirect to `/login?redirect=%2Fadmin%2Fdashboard`
  - `GET /properties/addProperty` (unauthenticated) -> `HTTP 307` redirect to `/login?redirect=%2Fproperties%2FaddProperty`
  - `GET /chat` (unauthenticated) -> `HTTP 307` redirect to `/login?redirect=%2Fchat`
  - `GET /user/favorites` (with auth cookie) -> `HTTP 200 OK`
  - `GET /admin/dashboard` (with non-admin auth cookie) -> `HTTP 307` redirect to `/`
  - `GET /admin/dashboard` (with admin auth cookie) -> `HTTP 200 OK`
  - `GET /` (home page) -> `HTTP 200 OK`
