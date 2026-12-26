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
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
CMD ["node", "server.js"]
