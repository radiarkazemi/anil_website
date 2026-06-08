# Handoff: Anil Gold Gallery (گالری طلای آنیل) — Backend Implementation

## Overview
This is the **frontend** of an Iranian online gold shop. It is a multi-page web app with three
surfaces:

1. **Storefront** (`Anil Gold Gallery.html`) — public catalog, live price ticker, product
   quick-view with full Iranian price breakdown.
2. **User account** (`account.html`) — dashboard, orders, gold wallet (طلای آب‌شده), wishlist,
   addresses, profile, customer-club tier.
3. **Admin panel** (`admin.html`) — KPIs, product/order/customer management, and gold-rate control.

Your task is to build the **backend** (API + database + auth + integrations) that this frontend
talks to, and to replace the mocked data with real API calls.

The whole app is **Right-to-Left Persian (Farsi)**. Currency is **Toman**, dates are **Jalali
(Shamsi)**. The frontend currently renders Persian digits and the `٬` thousands separator at the
view layer (see `js/helpers.jsx`).

---

## About the Design Files
The files in this project are a **working frontend prototype built in HTML/CSS/React (via in-browser
Babel)**. They are not just static mockups — they are functional, but every piece of data is
**hard-coded mock data**. Treat them as:

- The **visual + interaction spec** (pixel-accurate, final look).
- The **data contract**: the shapes in `js/data.jsx` and `js/appdata.jsx` are exactly what your API
  should return.
- The **business-logic spec**: the pricing formula in `js/helpers.jsx` is the rule the backend must
  enforce authoritatively.

You may either (a) keep this HTML/React frontend and wire it to your API, or (b) port the screens into
a production framework (Next.js, etc.) using the same design tokens and component structure. Either
way, **the backend contract below is the same.**

## Fidelity
**High-fidelity.** Colors, typography, spacing, and interactions are final. Design tokens are in
`css/styles.css` (`:root`) and the dashboard shell in `css/app.css`.

---

## ⚠️ Critical business rule: gold pricing (Iranian model)
This is the heart of the app. **Prices are never stored as a fixed number** — they are computed live
from the day's gold rate. The authoritative formula lives in `js/helpers.jsx → priceBreakdown()` and
**must be reimplemented server-side**. Never accept a price from the client.

```
gold_value   = weight_grams × gram_rate_18k      // ارزش طلا
making_fee   = gold_value × ojrat_rate            // اجرت ساخت (per-product %, e.g. 0.18)
base         = gold_value + making_fee
seller_profit= base × profit_rate                 // سود فروشنده (default 0.07)
vat          = (making_fee + seller_profit) × 0.09 // مالیات ارزش افزوده — ONLY on fee+profit, NOT on gold
final_price  = gold_value + making_fee + seller_profit + vat
```

Notes:
- `gram_rate_18k` (نرخ هر گرم طلای ۱۸ عیار) is a single global value set by the admin / a price feed.
- `ojrat_rate` is **per product** (stored on the product).
- `profit_rate` (7%) and `vat` (9%) are global config; expose them in admin settings.
- The product list price, cart totals, and order totals must all be (re)computed from the **current**
  rate at the moment of the action. Persist a **price snapshot** on the order at checkout time.

---

## Data models
Derived directly from the mock data. Field names map to the JS objects in `js/data.jsx` /
`js/appdata.jsx`.

### MarketRate (singleton / time-series) — from `MARKET`
| field | type | meaning |
|---|---|---|
| gram18 | int (Toman) | نرخ هر گرم طلای ۱۸ عیار — drives all pricing |
| mazaneh | int | مظنه (price of a mithqal of 17k gold) |
| ounce | int (USD) | انس جهانی |
| dollar | int (Toman) | نرخ دلار |
| meltedGold | int | طلای آبشده per gram |
| coins[] | list | see Coin |
| updatedAt | datetime | last update |

### Coin — from `MARKET.coins`
`{ key, name (سکه امامی/بهار آزادی/نیم/ربع/گرمی), price (Toman), change (%) }`

### Category — from `CATEGORIES`
`{ id (ring|necklace|bracelet|bangle|earring|set|coin|pendant), name (fa), productCount }`

### Product — from `PRODUCTS`
| field | type | meaning |
|---|---|---|
| id | int | |
| name | string (fa) | |
| categoryId | enum | FK → Category |
| weight | decimal (grams) | |
| ojrat | decimal (0–1) | making-fee rate, e.g. 0.18 |
| karat | int | عیار (18) |
| badge | enum/null | جدید / ویژه / پرفروش / سفارشی |
| stock | int | (see `STOCK` map in `js/admin.jsx`) |
| images[] | media refs | currently `assets/products/<category>.png` placeholders |
| **price** | **computed** | do NOT store; compute via formula above |

### User — from `USER`
`{ id, name, phone (E.164 / 09xxxxxxxxx), nationalCode (کد ملی), email, birthDate (Jalali),
   tier (الماس|طلایی|نقره‌ای), points (باشگاه مشتریان) }`

### Order — from `ORDERS`
| field | type | notes |
|---|---|---|
| id | int | shown as `#14082` |
| userId / customer | FK / string | |
| date | Jalali date string | store canonical, format on output |
| items[] | list | productId, qty, weight, **priceSnapshot** |
| itemCount | int | اقلام |
| totalWeight | decimal | |
| total | int (Toman) | sum of snapshots |
| status | enum | `processing|paid|shipped|delivered|cancelled` (labels in `STATUS`) |
| pay | enum | آنلاین / حضوری |

### Address — (see `AcAddress` in `js/account.jsx`)
`{ id, userId, label (منزل/محل کار), text, postalCode (کد پستی), isDefault }`

### GoldWallet (طلای آب‌شده) — from `WALLET`
`{ userId, grams (decimal), transactions[] }`
GoldTxn: `{ type (buy|sell), grams (±), toman, date, rateAtTime }`
> The wallet lets users buy/sell **digital gold by weight** at the live rate (like Iranian apps such
> as طلاسی/میلی). Buying converts Toman→grams at `gram18`; selling does the reverse. The buy
> calculator UI is in `js/account.jsx → BuyCalc`.

### Customer (admin view) — from `CUSTOMERS`
`{ name, phone, orders (count), spent (Toman), tier, joined (year) }`

### SalesPoint (admin charts) — from `SALES`
`{ month (fa), value (million Toman) }`

---

## Suggested REST API
(Adjust to your stack; shapes must match the models above.)

**Public / catalog**
- `GET /api/market/rate` → MarketRate (poll for the live ticker; consider SSE/WebSocket)
- `GET /api/categories`
- `GET /api/products?category=&q=&sort=&page=` → products **with computed price**
- `GET /api/products/:id` → product + full `priceBreakdown`

**Auth (not yet designed in frontend — see Gaps)**
- `POST /api/auth/request-otp` `{ phone }`
- `POST /api/auth/verify-otp` `{ phone, code }` → session/JWT

**User (authed)**
- `GET /api/me` / `PATCH /api/me`
- `GET /api/me/orders?status=`
- `GET /api/me/wishlist` / `POST` / `DELETE`
- `GET /api/me/addresses` + CRUD
- `GET /api/me/wallet` → balance + transactions
- `POST /api/me/wallet/buy` `{ toman }` → converts at live rate, returns new balance
- `POST /api/me/wallet/sell` `{ grams }`

**Cart / checkout** (frontend cart flow not built yet — see Gaps)
- `POST /api/cart` / `GET /api/cart`
- `POST /api/checkout` → creates Order, **snapshots prices**, returns payment-gateway redirect

**Admin (role-gated)**
- `GET /api/admin/stats` → KPIs + SalesPoint[]
- `GET/POST/PATCH/DELETE /api/admin/products`
- `GET/PATCH /api/admin/orders/:id` (status changes)
- `GET /api/admin/customers`
- `PUT /api/admin/market/rate` → set gram18 / mazaneh / coin prices. **This recomputes every
  product price.** (UI: `js/admin.jsx → AdPrices`.)
- `GET/PUT /api/admin/settings` → profit_rate, vat_rate, store info, payment gateway

---

## Integrations to plan for
- **Gold price feed** — a live source for `gram18`/coins, or rely on manual admin updates (admin UI
  already exists). Cache + timestamp; the ticker shows "به‌روزرسانی: همین حالا".
- **Payment gateway** — Iranian gateways (e.g. درگاه بانکی / IPG). `pay = آنلاین | حضوری`.
- **SMS / OTP** — Iranian SMS provider for login + order notifications.
- **Media storage** — product photos (replace the generated `assets/products/*.png`).
- **Jalali calendar** — store Gregorian, present Shamsi.

---

## Gaps the frontend does NOT yet cover (decide before/with backend)
- **Login / OTP screen** — no auth UI exists yet (account/admin assume a logged-in user).
- **Cart & checkout flow** — quick-view has "افزودن به سبد خرید" buttons but no cart page/checkout.
- **Product detail page** — only a quick-view modal exists.
- **Order detail / tracking page.**
- **Wallet buy/sell confirmation + receipt screens** (calculator exists; no payment step).
- **Search results page** (search inputs exist, not wired).

Ask the product owner whether these should be designed (frontend) before or alongside backend work.

---

## Design tokens (from `css/styles.css :root`)
- bg `oklch(0.165 0.012 68)`, bg2 `oklch(0.195 0.013 70)`, surface `oklch(0.225 0.014 72)`,
  surface2 `oklch(0.265 0.015 74)`
- gold `oklch(0.82 0.125 86)`, gold-bright `oklch(0.90 0.11 90)`, gold-deep `oklch(0.66 0.13 74)`;
  gold gradient: `linear-gradient(135deg,#fce8a8→#e9c264→#c79433)` approx
- text cream `oklch(0.955 0.012 86)`, muted `oklch(0.70 0.018 82)`, faint `oklch(0.56 0.016 80)`
- up/green `oklch(0.76 0.13 150)`, down/red `oklch(0.70 0.16 28)`
- radius 16px, max content width 1280px
- Font: **Vazirmatn** (Google Fonts), weights 400–900
- Status pill tones: amber=processing, blue=paid, violet=shipped, green=delivered, red=cancelled

---

## File map
| File | Purpose |
|---|---|
| `Anil Gold Gallery.html` | Storefront entry |
| `account.html` | User dashboard entry |
| `admin.html` | Admin panel entry |
| `js/data.jsx` | **Catalog + market mock data (API shape source of truth)** |
| `js/appdata.jsx` | **Orders/customers/wallet/sales mock data** |
| `js/helpers.jsx` | **`priceBreakdown()` pricing logic + Persian formatting** |
| `js/components.jsx` | Logo, ticker, product card, change pill, image frame |
| `js/sections.jsx` | Hero, categories, price panel, services, footer, quick-view modal |
| `js/app.jsx` | Storefront composition + nav + filtering |
| `js/shell.jsx` | Shared dashboard shell (sidebar, topbar, stat, table, chart) |
| `js/account.jsx` | User dashboard screens |
| `js/admin.jsx` | Admin screens (incl. price control) |
| `css/styles.css` | Storefront styles + design tokens |
| `css/app.css` | Dashboard/app-shell styles |
| `assets/products/*.png` | Placeholder product images (replace with real photos) |

## Assets
All product imagery (`assets/products/*.png`) is **AI-generated placeholder studio art**, one per
category. Replace with real product photography. No third-party/brand assets are used. Vazirmatn font
is loaded from Google Fonts.
