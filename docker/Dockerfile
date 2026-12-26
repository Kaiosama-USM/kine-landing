FROM node:22-alpine AS build
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG PUBLIC_TURNSTILE_SITE_KEY
RUN npm run build

# El sitio es estático; el servidor Node existe por /api/contacto. No corre como root.
FROM node:22-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080
# Sin node_modules: el build ya deja las dependencias dentro de dist/server.
COPY --from=build /app/dist ./dist
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
CMD ["node", "./dist/server/entry.mjs"]
