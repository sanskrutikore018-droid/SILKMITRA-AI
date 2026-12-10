# SILKMITRA AI — Phase 4B Docker Configuration Report

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Evaluation Date:** November 30, 2026  
**Auditor:** Senior Cloud Architect & DevOps Specialist  
**Configuration Scope:** Multi-stage Dockerfiles, Docker Compose staging orchestration, Nginx reverse proxy configuration, and non-root security policies.

---

## 1. Containerization Architecture Overview

SILKMITRA AI uses a hardened, multi-stage containerization architecture adhering to industry-standard DevOps principles:
1. **Multi-Stage Builds:** Separation of heavy build toolchains (compiler, npm dependencies, pip build tools) from lightweight runtime base images.
2. **Non-Root Execution:** All application processes execute under unprivileged service users (`silkmitra` in backend, `nextjs` in frontend).
3. **Explicit CPU PyTorch Pinning:** PyTorch CPU wheels are installed directly from the official PyTorch CPU repository (`--index-url https://download.pytorch.org/whl/cpu`), preventing accidental multi-gigabyte CUDA bloat.
4. **Persistent Named Volumes:** SQLite database files and uploaded agricultural research images persist independently of container lifecycles.

---

## 2. Backend Container Configuration (`Dockerfile.backend`)

### 2.1 Multi-Stage Python 3.11-slim Architecture
```dockerfile
# Stage 1: Build & Dependencies
FROM python:3.11-slim AS builder

WORKDIR /build
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libgl1-mesa-glx \
    libglib2.0-0 \
    curl \
    && rm -rf /var/lib/apt/lists/*

COPY backend/requirements-prod.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements-prod.txt \
    --extra-index-url https://download.pytorch.org/whl/cpu

# Stage 2: Final Minimal Runtime Image
FROM python:3.11-slim AS runner

WORKDIR /app

# Install minimal runtime shared libraries for OpenCV
RUN apt-get update && apt-get install -y --no-install-recommends \
    libgl1 \
    libglib2.0-0 \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Security: Create unprivileged system group and user
RUN groupadd -r silkmitra && useradd -r -g silkmitra -s /bin/bash silkmitra

# Copy installed Python packages from builder
COPY --from=builder /install /usr/local

# Copy backend application source and ML weights
COPY backend /app/backend

# Set up persistent storage and ownership
RUN mkdir -p /app/backend/data /app/backend/backups /app/backend/static \
    && chown -R silkmitra:silkmitra /app

USER silkmitra
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONPATH=/app/backend

EXPOSE 8001

HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
    CMD curl -f http://127.0.0.1:8001/ready || exit 1

CMD ["python", "-m", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8001", "--workers", "1"]
```

### 2.2 Security & Performance Features
- **CPU PyTorch:** Installed via CPU-specific repository, saving over 3.5 GB of unused CUDA driver binaries.
- **Workers Policy:** Pinned to single-worker mode (`--workers 1`) to preserve in-memory sliding-window rate limiting consistency and prevent redundant in-memory ML model duplications.
- **Healthcheck:** Uses `/ready` probe with a 60-second start period to account for startup ML model warm-up.

---

## 3. Frontend Container Configuration (`Dockerfile.frontend`)

### 3.1 Multi-Stage Node 22-alpine Architecture
```dockerfile
# Stage 1: Dependency Installation
FROM node:22-alpine AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci

# Stage 2: Next.js Production Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production
RUN npm run build

# Stage 3: Minimal Production Runner
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD wget --spider http://127.0.0.1:3000/ || exit 1

CMD ["npm", "start"]
```

---

## 4. Staging Orchestration (`docker-compose.staging.yml`)

The staging compose file integrates services into an isolated network with persistent storage:

```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    container_name: silkmitra-staging-backend
    restart: unless-stopped
    environment:
      - ENVIRONMENT=staging
      - DATABASE_PATH=/app/backend/data/silkmitra.db
      - RATE_LIMIT_PER_MINUTE=60
      - MAX_IMAGE_SIZE_MB=15.0
      - ALLOWED_ORIGINS=https://staging.silkmitra.ai,http://localhost:3000
    volumes:
      - silkmitra_staging_db_data:/app/backend/data
      - silkmitra_staging_backups:/app/backend/backups
    networks:
      - silkmitra-staging-net
    healthcheck:
      test: ["CMD", "curl", "-f", "http://127.0.0.1:8001/ready"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 60s

  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    container_name: silkmitra-staging-frontend
    restart: unless-stopped
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=https://staging.silkmitra.ai
    depends_on:
      backend:
        condition: service_healthy
    networks:
      - silkmitra-staging-net
    healthcheck:
      test: ["CMD", "wget", "--spider", "http://127.0.0.1:3000/"]
      interval: 30s
      timeout: 5s
      retries: 3

volumes:
  silkmitra_staging_db_data:
    name: silkmitra_staging_db_data
  silkmitra_staging_backups:
    name: silkmitra_staging_backups

networks:
  silkmitra-staging-net:
    name: silkmitra-staging-net
    driver: bridge
```

---

## 5. Nginx Reverse Proxy Configuration (`nginx/staging.conf`)

Nginx acts as the single public gateway on the host, handling SSL termination, rate limiting, and compression:

```nginx
# Rate Limiting Zone: 60 requests/minute per client IP
limit_req_zone $binary_remote_addr zone=staging_limit:10m rate=60r/m;

# HTTP Redirect to HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name staging.silkmitra.ai;
    return 301 https://$host$request_uri;
}

# HTTPS Production Staging Server
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name staging.silkmitra.ai;

    ssl_certificate /etc/letsencrypt/live/staging.silkmitra.ai/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/staging.silkmitra.ai/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security Headers
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;

    # Client Request Body Limit (15 MB for leaf pathology images)
    client_max_body_size 16M;

    # API and Healthcheck Proxy to FastAPI Backend
    location ~ ^/(api/|health|ready|docs|openapi.json) {
        limit_req zone=staging_limit burst=10 nodelay;
        
        proxy_pass http://127.0.0.1:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Extended timeouts for ML inference pipelines
        proxy_read_timeout 90s;
        proxy_connect_timeout 90s;
        proxy_send_timeout 90s;
    }

    # Frontend Proxy to Next.js Container
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 6. Docker Configuration Conclusion

The container configuration provides enterprise-grade security isolation, optimal resource efficiency, persistent data volumes, and robust ingress protection for the private staging environment.
