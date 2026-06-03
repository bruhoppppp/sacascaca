FROM node:20-slim AS build

WORKDIR /app

# Install all dependencies (including dev for build)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source and config
COPY tsconfig.server.json ./
COPY src ./src

# Build the standalone server
RUN npx tsc -p tsconfig.server.json && npx tsc-alias -p tsconfig.server.json

# Production stage
FROM node:20-slim AS production

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=build /app/dist ./dist

ENV PORT=9080
EXPOSE 9080

CMD ["node", "dist/server.js"]
