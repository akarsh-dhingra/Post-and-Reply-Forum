# ---------- Stage 1: Builder ----------
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci

# Copy source files
COPY . .

# ✅ Generate Prisma client before Next.js build
RUN npx prisma generate

# ✅ Now build Next.js
RUN npm run build

# ---------- Stage 2: Runner ----------
FROM node:20-alpine AS runner
WORKDIR /app

# Copy built output + dependencies
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Install only production deps
RUN npm ci --only=production

EXPOSE 3000
CMD ["npm", "start"]
