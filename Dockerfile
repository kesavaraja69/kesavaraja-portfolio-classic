# =============================================================================
# Stage 1 — build the Vite / React application
# =============================================================================
FROM node:24-alpine AS build

WORKDIR /app

# Fail fast and make npm output non-interactive in CI.
ENV CI=true

# Copy manifests first so the dependency layer is cached across source edits.
# `npm ci` requires package-lock.json to be present and in sync.
COPY package.json package-lock.json ./

RUN npm ci

# Copy the rest of the source and produce the production bundle.
COPY . .

RUN npm run build

# =============================================================================
# Stage 2 — serve the static build with Nginx
# =============================================================================
FROM nginx:1.29-alpine AS runtime

# Replace the stock server block with the project configuration.
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy only the built output — no source, no node_modules, no secrets.
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# busybox wget ships with nginx:alpine, so no extra package is required.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -qO- http://127.0.0.1/health >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
