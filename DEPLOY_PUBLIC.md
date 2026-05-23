# Publish This App Online (Free Start)

This project is already prepared for public deployment.

You only need to do account login steps on:

- MongoDB Atlas (database)
- Render (backend API + WebSocket)
- Vercel (frontend)

---

## 1) Create free MongoDB Atlas database

1. Go to `https://www.mongodb.com/cloud/atlas/register`.
2. Create a free project and free cluster (`M0`).
3. In Atlas:
   - Create a database user (username + password).
   - In Network Access, allow `0.0.0.0/0` (for first deployment).
4. Copy your connection string:
   - Format: `mongodb+srv://<user>:<pass>@...`
5. Replace `<password>` in that string with your real database password.

---

## 2) Deploy backend on Render

This repo already includes `render.yaml`.

1. Push this project to GitHub (same files).
2. Go to `https://dashboard.render.com/`.
3. Click `New` -> `Blueprint`.
4. Select this GitHub repo and deploy.
5. In Render service environment variables, set:
   - `MONGODB_URI` = your Atlas connection string
   - `ADMIN_PASSWORD` = owner password you want
   - `FRONTEND_URL` = your Vercel URL (add after Vercel deploy)
   - `CORS_ORIGINS` = your Vercel URL
6. Save and redeploy.
7. Copy backend URL:
   - Example: `https://turf-cricket-api.onrender.com`

Quick test:

- Open `https://<your-render-url>/health`
- Must return JSON with `ok: true`

---

## 3) Deploy frontend on Vercel

1. Go to `https://vercel.com/new`.
2. Import same GitHub repo.
3. Framework: Next.js (auto-detected).
4. Add project environment variables:
   - `NEXT_PUBLIC_API_URL` = your Render backend URL
   - `NEXT_PUBLIC_SOCKET_URL` = same Render backend URL
5. Click Deploy.
6. Copy frontend URL:
   - Example: `https://turf-cricket-pro.vercel.app`

---

## 4) Connect frontend URL back into Render

After Vercel gives your final URL:

1. Open Render service settings.
2. Set:
   - `FRONTEND_URL` = your Vercel URL
   - `CORS_ORIGINS` = your Vercel URL
3. Redeploy backend once.

Now public users can open your Vercel URL from mobile/desktop.

---

## 5) Owner login after deployment

- Username: `admin`
- Password: value in Render env `ADMIN_PASSWORD`

Only owner can edit live score/settings/revenue views.

---

## Notes

- Render free web services can sleep when idle and wake on request.
- Use paid plans later if you need always-on speed.
- For real payments in production, use verified gateway/webhook checks.
