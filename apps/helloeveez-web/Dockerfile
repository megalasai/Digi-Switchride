# Build from repository root:
#   docker build -f apps/helloeveez-web/Dockerfile -t helloeveez-web .
# Deploy as its own App Platform app (.do/helloeveez-app.yaml), not as a
# fourth component on the admin/api/location app (that app already uses `/`).
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
COPY apps/api/package.json apps/api/package.json
COPY apps/admin-web/package.json apps/admin-web/package.json
COPY apps/helloeveez-web/package.json apps/helloeveez-web/package.json
COPY apps/location/package.json apps/location/package.json
COPY apps/telemetry/package.json apps/telemetry/package.json
COPY libs/shared/package.json libs/shared/package.json
ENV NODE_ENV=development
RUN npm ci -w helloeveez-web --include=dev --include=optional
RUN npm install -w helloeveez-web --no-save lightningcss-linux-x64-gnu@1.32.0 @tailwindcss/oxide-linux-x64-gnu@4.3.3 || true
COPY apps/helloeveez-web apps/helloeveez-web
ARG NEXT_PUBLIC_API_URL=/api/v1
ARG NEXT_PUBLIC_TENANT_SLUG=helloeveez
ARG NEXT_PUBLIC_BASE_PATH=/digi-switchride-apps-helloeveez-
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_TENANT_SLUG=$NEXT_PUBLIC_TENANT_SLUG
ENV NEXT_PUBLIC_BASE_PATH=$NEXT_PUBLIC_BASE_PATH
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_OPTIONS=--max-old-space-size=1536
ENV NODE_ENV=production
RUN npm run build -w helloeveez-web

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3100
ENV HOSTNAME=0.0.0.0
ARG NEXT_PUBLIC_BASE_PATH=/digi-switchride-apps-helloeveez-
ENV NEXT_PUBLIC_BASE_PATH=$NEXT_PUBLIC_BASE_PATH
COPY --from=build /app/apps/helloeveez-web/public ./apps/helloeveez-web/public
COPY --from=build /app/apps/helloeveez-web/.next/standalone ./
COPY --from=build /app/apps/helloeveez-web/.next/static ./apps/helloeveez-web/.next/static
EXPOSE 3100
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=5 \
  CMD node -e "const b=(process.env.NEXT_PUBLIC_BASE_PATH||'').replace(/\\/$/,''); fetch('http://127.0.0.1:'+(process.env.PORT||3100)+b+'/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "apps/helloeveez-web/server.js"]
