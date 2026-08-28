FROM node:22-bookworm-slim AS build

WORKDIR /app
COPY . .
RUN chmod +x scripts/*.sh && npm ci --ignore-scripts && npm run build

FROM node:22-alpine AS runtime

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=build /app/dist/standalone ./dist/standalone
COPY --from=build /app/dist/client ./dist/client

EXPOSE 3000
CMD ["node", "dist/standalone/server.js"]
