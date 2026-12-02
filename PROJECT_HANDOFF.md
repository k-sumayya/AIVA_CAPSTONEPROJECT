# AIVA Capstone Project — Technical Handoff & Codebase Analysis

> **Purpose:** Complete technical reference for continuing development of **AIVA** (an AI-powered digital commerce platform for artisans, weavers, and small business owners).
> **Scope of this document:** Based strictly on the actual codebase at the time of handoff. No existing source files were modified.

---

## 1. Project Structure

The repository is split into two independent folders at the root: `aiva-app/` (React + Vite frontend) and `aiva-backend/` (Node.js + Express + MongoDB backend).

```
AIVA_CAPSTONEPROJECT/
├── .gitignore                        # Root gitignore (ignores node_modules, .env, dist, logs, etc.)
├── README.md                         # Minimal project title ("# AIVA_CAPSTONEPROJECT")
├── package-lock.json                 # Stray lockfile at root (do not use; use inner package.json files)
│
├── aiva-app/                         # FRONTEND (React 19 + Vite 8)
│   ├── index.html                    # HTML entry point; loads Playfair Display & Inter Google Fonts
│   ├── package.json                  # Frontend dependencies & scripts (dev, build, lint, preview)
│   ├── vite.config.js                # Vite config + /api proxy to http://localhost:5001
│   ├── .oxlintrc.json                # Oxlint configuration
│   ├── public/                       # Static public assets (favicon.svg, icons.svg)
│   └── src/
│       ├── main.jsx                  # React entry point; mounts <App /> into #root
│       ├── index.css                 # Global CSS reset, CSS variables (:root), and Google Fonts import
│       ├── App.jsx                   # React Router setup + placeholder routes
│       ├── App.css                   # Empty/minimal placeholder CSS
│       ├── assets/                   # Default Vite template assets (hero.png, react.svg, vite.svg)
│       └── pages/
│           └── auth/
│               ├── Auth.css          # Complete styling for Sign In and Sign Up pages
│               ├── SignIn.jsx        # Sign In page component (Email/Password + Google OAuth)
│               └── SignUp.jsx        # Sign Up page component (Seller/Buyer + Google OAuth)
│
└── aiva-backend/                     # BACKEND (Node.js + Express 4 + Mongoose 8)
    ├── package.json                  # Backend dependencies & scripts (start, dev)
    ├── .env                          # Environment variables (DO NOT COMMIT — ignored by .gitignore)
    ├── server.js                     # Express entry point, middleware, MongoDB connection, server listen
    ├── models/
    │   └── User.js                   # Mongoose User schema & model
    └── routes/
        └── auth.js                   # Authentication routes (/signup, /signin, /logout, /google, /google/callback)
```

### Entry Points
* **Frontend Entry Point:** `aiva-app/index.html` → `aiva-app/src/main.jsx` → `aiva-app/src/App.jsx`
* **Backend Entry Point:** `aiva-backend/server.js`

### Where New Code Should Be Added
| What you are adding | Recommended Location |
|---|---|
| New frontend pages (Dashboards, Marketplace, Product pages) | `aiva-app/src/pages/<feature>/` (e.g., `src/pages/seller/SellerDashboard.jsx`) |
| Reusable UI components (Navbar, Sidebar, ProtectedRoute, Cards) | `aiva-app/src/components/` |
| Frontend API helper functions / auth context | `aiva-app/src/context/` or `aiva-app/src/utils/` |
| New MongoDB Mongoose models (Product, Order, Store, etc.) | `aiva-backend/models/` |
| New Express route files | `aiva-backend/routes/` (mounted in `aiva-backend/server.js`) |
| Express auth/role middleware (`verifyToken`, `requireRole`) | `aiva-backend/middleware/` |

---

## 2. Frontend Implementation

### Framework, Libraries & Styling
From `aiva-app/package.json`:
* **React:** `^19.2.8` & **React DOM:** `^19.2.8`
* **React Router DOM:** `^7.6.2`
* **Vite:** `^8.3.0` (`@vitejs/plugin-react`: `^6.1.1`)
* **Linter:** `oxlint` (`^1.81.0`)
* **Styling Approach:** **Plain/Normal CSS only** (`src/index.css` + `src/pages/auth/Auth.css`). No Tailwind CSS, Bootstrap, Material UI, or CSS-in-JS libraries are installed.

### Existing Routing Mechanism
Configured in `aiva-app/src/App.jsx` using `BrowserRouter`, `Routes`, `Route`, and `Navigate` from `react-router-dom`:

| Path | Component | Notes |
|---|---|---|
| `/` | `<Navigate to="/sign-in" replace />` | Default redirect to Sign In |
| `/sign-in` | `<SignIn />` | Full Sign In page |
| `/sign-up` | `<SignUp />` | Full Sign Up page |
| `/forgot-password` | `<ForgotPwd />` | Inline placeholder screen in `App.jsx` |
| `/seller/dashboard` | `<Placeholder title="Seller Dashboard" />` | Inline placeholder screen in `App.jsx` |
| `/buyer/dashboard` | `<Placeholder title="Buyer Dashboard" />` | Inline placeholder screen in `App.jsx` |
| `*` | `<Navigate to="/sign-in" replace />` | Catch-all redirect to Sign In |

### Sign In & Sign Up Page Structure
* Both `SignIn.jsx` and `SignUp.jsx` are self-contained functional components in `aiva-app/src/pages/auth/`.
* Both define small inline SVG icon helpers (`IcoEye`, `IcoCheck`, `IcoSpinner`, `IcoGoogle`, `AIVAEmblem`) inside the file (not yet extracted to a shared `components/` folder).
* **Navigation between Sign In and Sign Up** uses `<Link to="/sign-up">` and `<Link to="/sign-in">` inside `.auth-page-tabs` (clean underline tabs at the top of the card).

### Form Validation & Error Handling
* **SignIn.jsx (`validateEmailForm`):**
  * `email`: required + regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
  * `password`: required + min 6 characters.
* **SignUp.jsx (`validate`):**
  * `fullName`: required (trimmed).
  * `email`: required + valid email regex.
  * `phone`: required (digits only enforced on input via `.replace(/\D/g, '')`, combined with `dialCode` such as `+91`).
  * `password`: required + min 8 characters (also renders `PasswordStrength` 4-bar meter).
  * `confirmPassword`: required + must match `password`.
  * `language`: required (10 languages dropdown: `en`, `hi`, `ta`, `te`, `kn`, `ml`, `mr`, `gu`, `bn`, `pa`).
  * `terms`: checkbox must be checked.
* **API Error Handling:** Errors returned from `fetch()` (or network failures) are displayed in `.backend-err` above the form. On `SignIn.jsx`, query params `?error=google_not_configured` and `?error=google_auth_failed` are also read via `useSearchParams()` and shown in `.backend-err`.

### API Requests
* Uses native browser `fetch()` with relative URLs (`/api/auth/signin`, `/api/auth/signup`), `headers: { 'Content-Type': 'application/json' }`, and `credentials: 'include'` so HTTP-only cookies are sent and received.
* Google OAuth uses full-page browser redirects (`window.location.href = '/api/auth/google'` or `/api/auth/google?accountType=${form.accountType}`).

### CSS Variables, Fonts & Design Conventions
Defined in `aiva-app/src/index.css` and `aiva-app/src/pages/auth/Auth.css`:
* **Fonts:** `'Playfair Display', Georgia, serif` (headings/brand) and `'Inter', system-ui, sans-serif` (UI/forms). Loaded in both `index.html` and `src/index.css`.
* **Color Palette:**
  * Dark dotted page background: `#161b2e` with `radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)` (`24px 24px`)
  * Cream card: `#FAF7F2` (`border-radius: 22px`, `max-width: 440px`)
  * Navy primary (`--navy`): `#1B2D4F` (hover `#142240`)
  * Terracotta accent (`--terra`): `#C0532A` (links, errors, tagline)
  * Gold accent (`--gold`): `#D4A843`
  * Sage green (`--sage` / `--success`): `#3D6B52`
  * Borders: `#DDD7CE` / `#EAE4DC`
* **Responsiveness:** Mobile breakpoint `@media (max-width: 480px)` in `Auth.css` makes `.auth-card` full-bleed (`min-height: 100vh`, `border-radius: 0`).
* **Maintaining Design Consistency:** Reuse the CSS custom properties in `src/index.css` (`var(--navy)`, `var(--cream)`, `var(--terra)`, `var(--gold)`, `var(--sage)`, `var(--font-serif)`, `var(--font-sans)`) when building new dashboard or marketplace stylesheets.

---

## 3. Backend Implementation

### Architecture & Entry Point
* **Framework:** Express `^4.21.1` (CommonJS modules) in `aiva-backend/server.js`.
* **DNS Workaround:** Line 1 of `server.js` runs `require('dns').setServers(['8.8.8.8', '1.1.1.1'])` to prevent `querySrv EBADRESP` errors when connecting to MongoDB Atlas `mongodb+srv://` URIs on certain local routers.
* **Port:** `process.env.PORT || 5000` (configured to `5001` in `.env` because macOS AirPlay Receiver occupies port `5000`).

### Middleware Configured (`server.js`)
1. `express.json()` — Parses JSON request bodies.
2. `cookieParser()` — Parses cookies onto `req.cookies` (note: no route reads `req.cookies` yet; ready for future auth middleware).
3. `cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true })` — Enables cross-origin cookies from the Vite dev server.
4. Route mounting: `app.use('/api/auth', authRoutes)`.

### Frontend-to-Backend Communication
* In development, `aiva-app/vite.config.js` proxies all `/api/*` requests to `http://localhost:5001` (`changeOrigin: true`).
* Therefore, frontend `fetch('/api/auth/...')` calls appear same-origin to the browser, and HTTP-only cookies work seamlessly.

### Existing API Endpoints

| Method | URL | Auth Required | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | No | Returns `{ status: 'ok', message: 'AIVA backend is running' }` |
| `POST` | `/api/auth/signup` | No | Registers a new user, hashes password, sets `aiva_token` cookie |
| `POST` | `/api/auth/signin` | No | Verifies email & password, sets `aiva_token` cookie |
| `POST` | `/api/auth/logout` | No | Clears `aiva_token` cookie |
| `GET` | `/api/auth/google` | No | Redirects to Google OAuth 2.0 consent screen |
| `GET` | `/api/auth/google/callback` | No | Handles Google OAuth callback, creates/links user, sets `aiva_token` cookie, redirects to dashboard |

### Environment Variables Required (`aiva-backend/.env`)
| Variable | Purpose | Example / Format |
|---|---|---|
| `PORT` | Port Express listens on | `5001` |
| `MONGO_URI` | MongoDB Atlas or local connection string | `mongodb+srv://<user>:<password>@<cluster>/aiva?retryWrites=true&w=majority` |
| `JWT_SECRET` | Secret key used by `jsonwebtoken` to sign/verify tokens | Strong random string |
| `CLIENT_URL` | Frontend origin for CORS and OAuth redirects | `http://localhost:5173` |
| `GOOGLE_CLIENT_ID` | Google Cloud OAuth 2.0 Client ID | `...apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Google Cloud OAuth 2.0 Client Secret | `GOCSPX-...` |
| `GOOGLE_CALLBACK_URL` | Google OAuth redirect URI | `http://localhost:5001/api/auth/google/callback` |

---

## 4. MongoDB Database

### Connection
* Connected in `aiva-backend/server.js` using `mongoose.connect(process.env.MONGO_URI)`.
* **Database Name:** `aiva` (specified in `MONGO_URI`).
* **Collection Name:** `users` (auto-pluralized by Mongoose from model name `'User'`).

### User Schema (`aiva-backend/models/User.js`)
| Field | Type | Required | Unique / Default / Enum | Notes |
|---|---|---|---|---|
| `fullName` | `String` | Yes | `trim: true` | User's full name |
| `email` | `String` | Yes | `unique: true`, `lowercase: true`, `trim: true` | Indexed unique email |
| `phone` | `String` | No | `trim: true` | Optional in schema (for Google users), required in `/signup` route |
| `password` | `String` | No | `minlength: 6` | Optional in schema (for Google users), hashed with bcrypt (`saltRounds = 10`) |
| `googleId` | `String` | No | `unique: true`, `sparse: true` | Sparse unique index for Google OAuth users |
| `language` | `String` | No | `default: 'en'` | Preferred language code |
| `accountType` | `String` | No | `enum: ['seller', 'buyer']`, `default: 'buyer'` | Role of user |
| `createdAt`, `updatedAt` | `Date` | Auto | `{ timestamps: true }` | Managed by Mongoose |

### Password Hashing & Authentication Method
* **Password Hashing:** `bcryptjs` (`bcrypt.genSalt(10)` + `bcrypt.hash(password, salt)` on signup; `bcrypt.compare(password, user.password)` on signin). Plain-text passwords are never saved.
* **Authentication Method:** **JWT stored in an HTTP-only cookie** (`aiva_token`).
  * Payload: `{ userId: user._id, accountType: user.accountType }`
  * Expiry: `'30d'` if `rememberMe === true`, otherwise `'7d'`.
  * Cookie options: `httpOnly: true`, `sameSite: 'lax'`, `secure: process.env.NODE_ENV === 'production'`.
  * Frontend JavaScript **cannot** read `aiva_token` (no `localStorage` or `sessionStorage` tokens are used).

---

## 5. Authentication Flow (Step-by-Step)

### A. Signup Flow (`POST /api/auth/signup`)
1. User fills `SignUp.jsx` (selects `accountType`: `seller` or `buyer`, enters `fullName`, `email`, `dialCode` + `phone`, `password`, `confirmPassword`, `language`, checks `terms`) and submits.
2. Frontend `validate()` runs. If valid, `fetch('/api/auth/signup', { method: 'POST', credentials: 'include', ... })` is called.
3. Backend (`routes/auth.js`):
   * Checks required fields (`fullName`, `email`, `phone`, `password`, `accountType`), `password.length >= 8`, and valid `accountType`.
   * Checks `User.findOne({ email })`; if found, returns `409 Conflict` (`"An account with this email already exists."`).
   * Hashes `password` with `bcryptjs` and creates the `User` document in MongoDB.
   * Calls `sendAuthCookie(res, user)` to set the `aiva_token` HTTP-only cookie.
   * Returns `201` with `{ message, user }` (excluding `password`).
4. Frontend shows the `"Welcome to the Guild"` success screen and after `1200ms` redirects to `/seller/dashboard` or `/buyer/dashboard`.

### B. Login Flow (`POST /api/auth/signin`)
1. User enters `email`, `password`, optional `rememberMe` in `SignIn.jsx` and submits.
2. Frontend `validateEmailForm()` runs. If valid, `fetch('/api/auth/signin', { method: 'POST', credentials: 'include', ... })` is called.
3. Backend (`routes/auth.js`):
   * Validates `email` and `password` are present (`400` if missing).
   * Finds user via `User.findOne({ email })` (`401` if not found).
   * Compares password with `bcrypt.compare(password, user.password)` (`401` if mismatch). *(Note: if a Google-only user with no `password` tries email login, `bcrypt.compare` will throw or fail — see Section 7).*
   * Calls `sendAuthCookie(res, user, rememberMe)` to set the `aiva_token` HTTP-only cookie.
   * Returns `200` with `{ message, user }`.
4. Frontend shows `"Welcome back, Maker."` and after `1000ms` redirects to `/seller/dashboard` or `/buyer/dashboard`.

### C. Google OAuth Flow (`GET /api/auth/google` → `/api/auth/google/callback`)
1. Clicking **"Continue with Google"** navigates to `/api/auth/google` (with `?accountType=...` on Sign Up).
2. Backend redirects to Google's OAuth 2.0 screen (`https://accounts.google.com/o/oauth2/v2/auth`) with `state=accountType`.
3. Google redirects back to `http://localhost:5001/api/auth/google/callback?code=...&state=...`.
4. Backend exchanges `code` for an access token at `oauth2.googleapis.com/token`, fetches profile from `googleapis.com/oauth2/v2/userinfo`, finds or creates the `User` in MongoDB, sets `aiva_token` HTTP-only cookie, and redirects to `${CLIENT_URL}/seller/dashboard` or `/buyer/dashboard`.

### D. Protected Pages & Logout (To Be Implemented Next)
Currently, **no route protection or `/api/auth/me` endpoint exists yet**. To protect new pages:
1. **Backend:** Create `aiva-backend/middleware/auth.js` that reads `req.cookies.aiva_token`, verifies it with `jwt.verify(token, process.env.JWT_SECRET)`, and attaches `req.user` (`{ userId, accountType }`). Add a `GET /api/auth/me` route that returns the current user from MongoDB.
2. **Frontend:** Create an `AuthContext` or `<ProtectedRoute>` wrapper that calls `GET /api/auth/me` with `credentials: 'include'`. If `401`, redirect to `/sign-in`. If `user.accountType` doesn't match the route role, redirect appropriately.
3. **Logout:** Call `fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })` and navigate to `/sign-in`.

---

## 6. Integration Guide for the Next Developer

### Setup & Running Locally
```bash
# 1. Clone the repository
git clone <repo-url>
cd AIVA_CAPSTONEPROJECT

# 2. Install backend dependencies & configure .env
cd aiva-backend
npm install
# Create aiva-backend/.env with PORT, MONGO_URI, JWT_SECRET, CLIENT_URL,
# GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL

# 3. Install frontend dependencies
cd ../aiva-app
npm install
```

**Start Backend (Terminal 1):**
```bash
cd aiva-backend
npm run dev
# Expected: "Connected to MongoDB" and "Server running on http://localhost:5001"
```

**Start Frontend (Terminal 2):**
```bash
cd aiva-app
npm run dev
# Expected: Vite dev server at http://localhost:5173
```

### Adding New Routes & APIs
* **Frontend:** Add `<Route path="..." element={<YourPage />} />` in `aiva-app/src/App.jsx` and replace the `<Placeholder />` components on `/seller/dashboard` and `/buyer/dashboard`.
* **Backend:** Create route files in `aiva-backend/routes/` and mount them in `aiva-backend/server.js` (e.g., `app.use('/api/products', productRoutes)`). Always use `credentials: 'include'` on frontend `fetch()` calls.
* **Files NOT to modify unnecessarily:** `aiva-backend/models/User.js`, `aiva-backend/routes/auth.js`, `aiva-app/src/pages/auth/SignIn.jsx`, `SignUp.jsx`, `Auth.css`, and `aiva-app/vite.config.js` (unless adding production build config).

---

## 7. Existing Implementation Status

### Implemented
* Frontend Sign In (`SignIn.jsx`) and Sign Up (`SignUp.jsx`) UI & client-side validation.
* `aiva-app` production build (`npm run build` verified passing).
* Express server (`server.js`) with MongoDB Atlas connection, CORS, and cookie-parser.
* `User` Mongoose schema (`models/User.js`).
* Email/password `POST /api/auth/signup`, `POST /api/auth/signin`, `POST /api/auth/logout`.
* Google OAuth routes (`GET /api/auth/google`, `GET /api/auth/google/callback`).

### Partially Implemented / Needs Verification
* **Google OAuth:** Code is implemented and client credentials were added to `.env`, **but** the last test in the session returned `invalid_client` (`The provided client secret is invalid.`) — **Needs verification** by pasting the exact `client_secret` from the downloaded Google JSON file and adding test users in Google Cloud Console (**Audience → Test users**).
* **Email/Password Signup & Signin:** Code is complete and MongoDB Atlas connection was verified (`Connected to MongoDB`), **but** end-to-end form submission against MongoDB Atlas was not yet re-tested after fixing port `5001` — **Needs verification**.

### Missing (To Be Built)
* `GET /api/auth/me` endpoint and JWT verification middleware (`requireAuth` / `requireRole`).
* Frontend `ProtectedRoute` / Auth Context.
* Logout button UI on dashboards.
* Real `/seller/dashboard` and `/buyer/dashboard` pages (currently `<Placeholder />` in `App.jsx`).
* Real `/forgot-password`, `/terms`, and `/privacy` pages (`/terms` and `/privacy` links in `SignUp.jsx` currently fall through to `*` → `/sign-in`).
* Phone OTP login (intentionally deferred).

### Known Bugs / Edge Cases to Fix
1. **Google-only user signing in with password:** In `routes/auth.js` (`POST /api/auth/signin`), if a user registered via Google (so `user.password` is `undefined`) tries to sign in with email & password, `bcrypt.compare(password, user.password)` will throw an error (`500 Server error`) instead of returning `400/401` (`"Please sign in with Google"`). Add `if (!user.password)` check before `bcrypt.compare`.
2. **Duplicate root `package-lock.json`:** There is an unused `package-lock.json` at the root `AIVA_CAPSTONEPROJECT/package-lock.json` from an earlier command; ignore it or remove it so developers don't confuse the root with `aiva-app/` or `aiva-backend/`.

---

## 8. Exact Technical Reference

### Important File Paths
* `aiva-app/vite.config.js` — Vite dev proxy (`/api` → `http://localhost:5001`)
* `aiva-app/src/App.jsx` — `App`, `Placeholder`, `ForgotPwd`
* `aiva-app/src/index.css` — Global `:root` CSS variables
* `aiva-app/src/pages/auth/Auth.css` — Auth page styles
* `aiva-app/src/pages/auth/SignIn.jsx` — `SignIn`, `validateEmailForm`
* `aiva-app/src/pages/auth/SignUp.jsx` — `SignUp`, `validate`, `pwdScore`, `PasswordStrength`
* `aiva-backend/server.js` — Express app + Mongoose connect
* `aiva-backend/models/User.js` — `User` Mongoose model
* `aiva-backend/routes/auth.js` — `sendAuthCookie`, `/signup`, `/signin`, `/logout`, `/google`, `/google/callback`

### Example Request & Response Bodies

**`POST /api/auth/signup`**
```json
// Request
{
  "fullName": "Clara Weaver",
  "email": "clara@terrastudios.com",
  "phone": "+919876543210",
  "password": "StrongPassword1!",
  "language": "en",
  "accountType": "seller"
}

// Response (201 Created + Set-Cookie: aiva_token=...; HttpOnly)
{
  "message": "Account created successfully.",
  "user": {
    "id": "674...",
    "fullName": "Clara Weaver",
    "email": "clara@terrastudios.com",
    "phone": "+919876543210",
    "language": "en",
    "accountType": "seller"
  }
}
```

**`POST /api/auth/signin`**
```json
// Request
{
  "email": "clara@terrastudios.com",
  "password": "StrongPassword1!",
  "rememberMe": false
}

// Response (200 OK + Set-Cookie: aiva_token=...; HttpOnly)
{
  "message": "Signed in successfully.",
  "user": {
    "id": "674...",
    "fullName": "Clara Weaver",
    "email": "clara@terrastudios.com",
    "phone": "+919876543210",
    "language": "en",
    "accountType": "seller"
  }
}
```

---

## 9. Recommended Development Workflow

1. **Verify existing auth first:** Start `aiva-backend` and `aiva-app`, test Sign Up → check MongoDB Atlas `aiva.users` collection → test Sign In → verify `aiva_token` HTTP-only cookie in Browser DevTools → verify Google OAuth `client_secret` and test user.
2. **Add Backend Auth Middleware & `/api/auth/me`:** Create `aiva-backend/middleware/auth.js` to verify `req.cookies.aiva_token` with `jwt.verify()` and add `GET /api/auth/me` in `routes/auth.js`. Also guard `if (!user.password)` in `/signin`.
3. **Add Frontend Auth Context & `<ProtectedRoute>`:** Fetch `/api/auth/me` on app load (`credentials: 'include'`) and wrap `/seller/dashboard` and `/buyer/dashboard` so unauthenticated users are redirected to `/sign-in`.
4. **Build Seller & Buyer Dashboards + Logout:** Replace the `<Placeholder />` components in `App.jsx` and wire a Logout button to `POST /api/auth/logout`.
5. **Build Domain Models & Marketplace Features:** Add Mongoose models (`Product`, `Order`, `Store`), protected API routes, and UI pages following the existing cream/navy/terracotta design tokens in `src/index.css`.
