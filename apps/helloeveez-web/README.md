# Hello EV Solutions website

Customer marketing site for [Hello EV](https://helloeveez.com/), rebuilt as a separate Next.js app. Booking requests are posted to MoventraX (`POST /api/v1/public/bookings`) and appear in the DigiSwitchride admin **Bookings** list as `Draft` / source `Website`.

## Local

```bash
npm install
npm run dev -w helloeveez-web
```

Open http://localhost:3100

Requires the API on http://localhost:4000 (or set `NEXT_PUBLIC_API_URL`).

Set `NEXT_PUBLIC_TENANT_SLUG` to the Hello EV tenant slug in MoventraX (default `helloeveez`). Create that organization in admin if it does not exist.

## Production build

```bash
docker build -f apps/helloeveez-web/Dockerfile -t helloeveez-web .
```

Deploy as its **own** App Platform component / app. Do not put it on the same `/` ingress as the admin portal.

Environment:

- `NEXT_PUBLIC_API_URL` — `https://fleetel-switchride-pmxt5.ondigitalocean.app/api/v1`
- `NEXT_PUBLIC_TENANT_SLUG` — Hello EV tenant slug
- `PORT` — `3100`
