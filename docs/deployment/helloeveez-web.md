# Deploy helloeveez-web as its own application

The public site (`apps/helloeveez-web`, port **3100**) is a **separate web application**. It sits beside admin, API, and location — it is not a route on the MoventraX admin hostname.

Admin already owns path `/` on App Platform app `digi-switchride` (`.do/app.yaml`). A fourth service on that app cannot also use `/`. The marketing site must be a **second App Platform app** so it can use `/` and later **helloeveez.com**.

```
GitHub  →  App 1 (digi-switchride):  admin :3000  +  api :4000  +  location :4100
        →  App 2 (helloeveez-web):   web :3100   ←  helloeveez.com
                 |
                 v
          same Nest API  /api/v1/public/*  with tenant slug helloeveez
```

## App Platform (production)

1. Keep the existing app from `.do/app.yaml` (api, admin, location). Do **not** add `helloeveez-web` there.
2. **Apps → Create App → App Spec** and paste `.do/helloeveez-app.yaml` (same GitHub repo `megalasai/Digi-Switchride`, branch `cursor/nestjs-mongodb-platform-scaffold`). If you created the app from GitHub instead of the spec, set **Source Directory** to `/` (repository root), not `apps/helloeveez-web`. A context of `apps/helloeveez-web` fails with `package-lock.json: no such file`.
3. After the first deploy, copy the `*.ondigitalocean.app` URL and confirm home + `/plans` load.
4. **Settings → Domains**: add `helloeveez.com` and `www.helloeveez.com`. Point DNS A/CNAME as DigitalOcean shows. Let’s Encrypt is issued on that app.
5. `NEXT_PUBLIC_API_URL` must be the **public** API (`https://fleetel-switchride-pmxt5.ondigitalocean.app/api/v1`). It is baked at Docker **build** time. Changing it requires a rebuild/redeploy of **helloeveez-web**.
6. `NEXT_PUBLIC_TENANT_SLUG=helloeveez` (Mongo tenant slug).

Health check: `GET /` on port 3100. Dockerfile: `apps/helloeveez-web/Dockerfile`.

## Droplet compose (POC)

```bash
docker compose -f infra/digitalocean/docker-compose.poc.yml --env-file infra/digitalocean/.env.poc up -d --build helloeveez
```

Site: `http://<droplet>:3100`. With Caddy `--profile tls`, host `helloeveez.<POC_DOMAIN>`.

## Local

```bash
npm run dev:helloeveez
```

http://localhost:3100 — API default `http://127.0.0.1:4000/api/v1`.
