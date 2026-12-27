# Two images: `server` renders pages, `nginx` fronts it. See MIGRATION.md.
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Baked in at build time: each tenant's image points at its own backend.
ARG VITE_API_URL=https://app.partsmanager.com.au/api/v1
ENV VITE_API_URL=$VITE_API_URL
# REQUIRED, no default: a wrong slug serves another tenant's data.
ARG VITE_TENANT_SLUG
ENV VITE_TENANT_SLUG=$VITE_TENANT_SLUG
# Optional, per-tenant — see .env.example. Empty => no GTM rendered.
ARG VITE_GTM_ID
ENV VITE_GTM_ID=$VITE_GTM_ID
RUN npm run build

FROM node:22-alpine AS server
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
# optional: skips the typescript peer dependency, 23 MB unused at runtime.
RUN npm ci --omit=dev --omit=optional
COPY --from=builder /app/build ./build
# Rendering needs no root, so a compromised process has none.
USER node
EXPOSE 3000
CMD ["npx", "react-router-serve", "./build/server/index.js"]

FROM nginx:alpine AS nginx
COPY --from=builder /app/build/client /usr/share/nginx/html/client
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/security-headers.conf /etc/nginx/security-headers.conf
EXPOSE 80
