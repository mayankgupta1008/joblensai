# ==================================
# Stage 1: Install Dependencies
# ==================================
FROM node:22-alpine AS dependencies

# Install libc6-compat for compatibility with native modules
RUN apk add --no-cache libc6-compat

WORKDIR /home/app

# Copy package files for dependency installation
COPY package.json package-lock.json ./

# Use npm ci for reproducible, faster builds
# --omit=dev excludes devDependencies (saves ~50MB)
RUN npm ci --omit=dev

# ==================================
# Stage 2: Build Application
# ==================================
FROM node:22-alpine AS builder

# Install Chromium and dependencies for Puppeteer
# Required for web scraping functionality
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont

# Tell Puppeteer to use installed Chromium instead of downloading
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

WORKDIR /home/app

# Copy installed dependencies from previous stage
COPY --from=dependencies /home/app/node_modules ./node_modules

# Copy package files (needed for build)
COPY package.json package-lock.json ./

# Install ALL dependencies (including devDependencies) for build
# TypeScript, ESLint, etc. are needed during build phase
RUN npm ci

# Copy source code (done last to leverage Docker layer caching)
# Any code changes won't invalidate dependency installation layers
COPY . .

# Disable Next.js telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# Set NODE_ENV for build
ARG NODE_ENV=production
ENV NODE_ENV="${NODE_ENV}"

# Build Next.js application
# With output: 'standalone', this creates .next/standalone with only needed files
RUN npm run build

# ==================================
# Stage 3: Production Runtime
# ==================================
FROM node:22-alpine AS runner

# Install Chromium and dependencies for Puppeteer runtime
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont \
    dumb-init

# Configure Puppeteer
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

WORKDIR /home/app

# Disable telemetry in production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
ENV PORT=3000

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy standalone output (minimal production bundle)
COPY --from=builder --chown=nextjs:nodejs /home/app/.next/standalone ./

# Copy static files
COPY --from=builder --chown=nextjs:nodejs /home/app/.next/static ./.next/static

# Copy public folder (images, fonts, etc.)
COPY --from=builder --chown=nextjs:nodejs /home/app/public ./public

# Switch to non-root user
USER nextjs

# Expose application port
EXPOSE 3000

# Add health check for container orchestration
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})" || exit 1

# Use dumb-init to handle signals properly
ENTRYPOINT ["/usr/bin/dumb-init", "--"]

# Start the application
CMD ["node", "server.js"]
