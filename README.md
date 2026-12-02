# Voltora — complete frontend demo

Havells-inspired, fictional appliance storefront. React 18, JavaScript (JSX), CSS, React Router DOM v6, Vite. No TypeScript, backend, payment gateway, database server, SMS or live email.

## Run

```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically http://localhost:5173). Production build: `npm run build`; preview: `npm run preview`. Configure static hosting to rewrite unknown paths to `/index.html` for BrowserRouter deep links.

## Demo walkthrough
- Home → menu or category → product detail → add to cart → cart → checkout → order history.
- Account icon → enter sample mobile 9876543210 → Receive OTP → enter 123456 → account.
- Product registration, AMC, loyalty, support forms and record references are simulated. No real requests or payments are sent. Use fictional data only.
- LocalStorage stores cart, demo mobile, sample orders and service record references. No delivery address or support messages are persisted. Clear demo data from My Account. This is not secure authentication; no user isolation or real OTP verification.

## Structure
`src/db.js` mock catalogue, banners, categories, FAQ, plans, links and policy copy.
`src/components/` shared header, footer, hero, product card, icons and layouts.
`src/pages/` route-level screens.
`src/hooks/` reusable localStorage and product filtering hooks.
`src/context/StoreContext.jsx` shared state, cart, demo account and records.
`src/App.jsx` router and layout. `src/styles.css` responsive CSS. `public/products/` original local SVG illustrations.

## Routes
/ · /products · /products/:id · /new-products · /best-sellers · /offers · /login · /signup · /cart · /checkout · /account · /orders · /support · /register-product · /amc · /loyalty · /brands · /about · /terms · /privacy · /shipping · fallback 404.

## Production work excluded
Express/Node APIs, MongoDB, real authentication, secure order and customer data, email and SMS providers, payment gateway, domain purchase, deployment, maintenance and final brand assets/policies. Products and prices are illustrative.
