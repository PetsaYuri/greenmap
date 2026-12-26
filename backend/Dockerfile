FROM node:24-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY --from=shared . /shared
COPY --from=scripts . /scripts
COPY . .
RUN npm run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY migrations ./migrations
CMD ["node", "dist/main"]
