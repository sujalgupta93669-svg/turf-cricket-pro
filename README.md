# Turf Cricket Management SaaS

A premium full-stack turf cricket management web app with a Next.js dashboard, Express API, JWT auth, QR payments, live scoring over WebSockets, booking automation, player/team management, rankings, dues, loans, and analytics.

Public deployment guide: `DEPLOY_PUBLIC.md`

## Quick Start

1. Install Node.js 20+.
2. Double-click `start-turfpro.bat`.
3. Open `http://localhost:3000`.

Manual start:

1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

Owner login:

- Username: `admin`
- Password: value from `.env` (`ADMIN_PASSWORD`)

If `MONGODB_URI` is empty, the backend uses an in-memory store so the app works immediately for demos. The backend includes a MongoDB connection scaffold and collection structure; for real production data retention, connect MongoDB and extend the persistence layer in `server/index.js` from the documented collection shapes.

## What Is Included

- Animated landing page with particle field, pricing, counters, testimonials, and booking CTAs.
- Role-based login for owner admin, team manager, players, and guests.
- Admin dashboard for pricing, UPI ID, QR generation, bookings, payments, loans, teams, players, and scorecards.
- Live scoring system using Socket.IO.
- UPI QR generation that updates when the UPI ID changes.
- Partial/offline payments, pending dues, loan tracking, and approval flow.
- Team rules that prevent one player from joining multiple main teams.
- Player dashboards with batting, bowling, achievements, dues, and match history.
- Dark/light mode, responsive sidebar, notifications, charts, and PWA files.
