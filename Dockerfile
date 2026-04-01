# Build

FROM node:20-alpine AS builder

WORKDIR /myapp

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

# Prod

FROM node:20-alpine AS runner

WORKDIR /myapp

ENV NODE_ENV=production


COPY --from=builder /myapp/package*.json ./
COPY --from=builder /myapp/node_modules ./node_modules
COPY --from=builder /myapp/.next ./.next

USER node

EXPOSE 3000

CMD ["npm", "start"]