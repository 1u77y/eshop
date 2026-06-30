FROM node:22-alpine

# Prisma needs OpenSSL on Alpine
RUN apk add --no-cache openssl

WORKDIR /app

# Install dependencies (postinstall runs `prisma generate`, so the schema
# must be present before npm ci)
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci

# Copy the rest of the app and build
COPY . .
RUN npm run build

EXPOSE 3000

# Apply schema + seed, then start the server
CMD ["sh", "./docker-entrypoint.sh"]
