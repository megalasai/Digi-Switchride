# helloeveez website

Customer marketing and store site for [helloeveez.com](https://helloeveez.com/). Business, fleet and service coverage is **Bengaluru only**. Rentals, Book EV and store checkout pay with **PayU**. WhatsApp, call and Contact us are for queries only.

This app is deployed **on its own** (port 3100). It is not mounted under the admin portal. See [docs/deployment/helloeveez-web.md](../../docs/deployment/helloeveez-web.md).

## Local

```bash
npm install
npm run dev -w helloeveez-web
```

Open http://localhost:3100

Requires the API on http://localhost:4000. Book & Pay posts to this site at `/api/v1/public/checkout`, which proxies to the API. Set `API_PROXY_TARGET` if the API is not on localhost:4000.

Set `NEXT_PUBLIC_TENANT_SLUG` to `helloeveez`.

## Production (separate App Platform app)

```bash
docker build -f apps/helloeveez-web/Dockerfile -t helloeveez-web .
```

Import **`.do/helloeveez-app.yaml`** as a **new** DigitalOcean app. Do not add this Dockerfile to `.do/app.yaml` (admin already uses `/`).

Then attach custom domains **helloeveez.com** and **www.helloeveez.com**.

Environment (build + run):

- `NEXT_PUBLIC_API_URL` — public API, e.g. `https://fleetel-switchride-pmxt5.ondigitalocean.app/api/v1`
- `NEXT_PUBLIC_TENANT_SLUG` — `helloeveez`
- `PORT` — `3100`
- `HOSTNAME` — `0.0.0.0`
