# Bazaarly Frontend (React + Vite + Tailwind)

Backend (`backend-fixed.zip`) ke saath chalta hai.

## Local chalane ke liye
1. `npm install`
2. `cp .env.example .env` (`VITE_API_URL=http://localhost:5000`)
3. `npm run dev` -> http://localhost:5173
4. Backend `.env` mein `CLIENT_URL=http://localhost:5173` ho

## Deploy (Vercel)
**Backend pehle:**
- Backend Vercel par deploy karo, saari `.env` values Environment Variables mein daalo
- `CLIENT_URL` = frontend ka final URL (jaise `https://my-app.vercel.app`, bina `/` ke)
- `GOOGLE_CALLBACK_URL` = `https://<backend>.vercel.app/api/users/google/callback`, aur yahi Google Console ke Authorized redirect URIs mein bhi

**Phir frontend:**
- Vercel par import karo (Framework: Vite, build `npm run build`, output `dist`)
- Environment Variable: `VITE_API_URL=https://<backend>.vercel.app`
- `vercel.json` page refresh par 404 se bachata hai

## Structure
```
src/
  config/        env + site naam (brand yahan se badlo)
  lib/           axios (api.js), format, analytics, queryKeys
  services/      backend API calls (auth, product, cart, order, contact)
  context/       AuthProvider (login, register, google, logout)
  hooks/         useAuth, useDebounce
  routes/        AppRoutes, ProtectedRoute (role check), GuestRoute
  validations/   zod schemas (signup/login/contact/product/checkout)
  components/    ui, layout, auth, charts, common
  pages/         landing, auth, dashboard
```

## Roles
- Signup par User ya Admin chuno. Admin ke liye backend ki `ADMIN_SIGNUP_CODE` chahiye.
- Google se hamesha User account banta hai.

## Naya page banana
1. `services/xyz.service.js` banao
2. `pages/dashboard/XyzPage.jsx` banao (ProductsPage copy karo)
3. `routes/AppRoutes.jsx` mein route, `DashboardLayout.jsx` ke `navItems` mein link

## Auth kaise chalti hai
Login ke baad token `localStorage` mein save hota hai aur har request mein `Authorization: Bearer` jata hai, is se alag domains par bhi cookie block hone ka masla nahi aata.
