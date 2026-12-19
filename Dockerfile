# ─── Stage 1: build the static Astro site ──────────────────────────────
# `astro build` outputs a fully static site to dist/ (no server runtime
# needed). Deploys as gcr.io/modelworks-436101/xrouter-web behind the
# modelworks-ingress at https://xrouter.modelworks.ai.
FROM node:24-alpine AS builder
WORKDIR /app
# 1️⃣ install deps first for layer caching
COPY package.json package-lock.json ./
RUN npm ci
# 2️⃣ bring in the rest and build
COPY . .
RUN npm run build

# ─── Stage 2: nginx runtime ─────────────────────────────────────────────
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
