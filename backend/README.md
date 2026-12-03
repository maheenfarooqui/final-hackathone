# Hackathon Backend (Express + MongoDB + ImageKit + Google Login)

## Setup (5 min)
1. `npm install`
2. `cp .env.example .env` aur saari values bharo (neeche dekho)
3. `npm run dev` -> http://localhost:5000
4. Admin banane ke liye `.env` mein ADMIN_* bharo, phir `npm run seed:admin`

## .env mein kya badalna hai (naye project ke liye)
| Variable | Kahan se milega |
|---|---|
| `MONGO_URI` | Atlas > Connect > Drivers. URI mein **database ka naam zaroor likho** (`.net/my_hackathon_db?...`) |
| `JWT_SECRET` | `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `ADMIN_SIGNUP_CODE` | Koi bhi secret code. Signup par Admin role isi code se milta hai (khali = admin signup band) |
| `CLIENT_URL` | Frontend URL (local + deployed, comma se alag) |
| `GOOGLE_CLIENT_ID/SECRET` | Google Cloud Console > naya project > APIs & Services > Credentials > OAuth client (Web) |
| `GOOGLE_CALLBACK_URL` | `<BACKEND_URL>/api/users/google/callback` (Google Console ke Authorized redirect URIs mein bhi EXACT yahi) |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit dashboard > Developer options |
| `IMAGEKIT_FOLDER` | Is project ka folder, jaise `/my-hackathon` (andar `products/`, `posts/` khud ban jayenge) |

## API
Auth (`/api/users`): `POST /register` (body: username, email, password, role=user|admin, adminCode), `POST /login`, `POST /logout`, `GET /me`, `GET /google`, `GET /google/callback`
Products (`/api/products`): `GET /fetch?q=&page=&limit=`, `GET /fetch/:id`, admin: `POST /create`, `PUT /edit/:id`, `DELETE /delete/:id` (form-data, field `image`)
Cart (`/api/cart`): `GET /`, `POST /create`, `PUT /edit/:productId`, `DELETE /delete/:productId`
Orders (`/api/orders`): `POST /create`, `GET /my-orders`, admin: `GET /admin/all`, `PATCH /admin/:id/status`
Contact (`/api/contact`): `POST /`, admin: `GET /`, `PATCH /:id/status`
Posts (`/api/posts`): `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` <- yeh **reference CRUD** hai, naya resource banane ke liye copy karo

Token cookie (`token`) ya header `Authorization: Bearer <token>` dono se chalta hai.

## Naya resource kaise banayein (hackathon mein)
`models/post.model.js`, `controllers/post.controller.js`, `routes/post.route.js` ko copy karo, naam/fields badlo, `src/app.js` mein `app.use("/api/xyz", xyzRoute)` add karo.

## Deploy (Vercel)
Backend ke Vercel project ki Environment Variables mein `.env` ki saari values daalo. Frontend alag domain par ho to `CLIENT_URL` mein uska URL do.
Orders transactions use karte hain, isliye MongoDB Atlas (replica set) chahiye, local standalone mongod par order create nahi hoga.
