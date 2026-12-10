# SILKMITRA AI — PRODUCTION ENVIRONMENT VARIABLES SPECIFICATION
**Intelligent Sericulture Companion System**
*Definitive Reference for Frontend and Backend Production Configurations*

**Audit Date:** November 29, 2026  
**Auditor:** Lead DevOps Engineer & Cloud Configuration Architect  

---

## 1. Executive Summary

This document specifies every environment variable required to run SILKMITRA AI in staging and production environments. It strictly enforces security boundaries: secrets are never exposed to client-side bundles, and frontend configuration is limited to the public API gateway URL.

---

## 2. Frontend Production Variables (`.env.production`)

Place this file in the project root directory during production build or configure in your deployment platform's environment settings.

```bash
# ==============================================================================
# SILKMITRA AI — Frontend Production Configuration (.env.production)
# ==============================================================================

# Public API Gateway Base URL (Must be accessible from the farmer's mobile browser)
# Replace with your actual public domain or subdomain
NEXT_PUBLIC_API_BASE_URL=https://api.silkmitra.com

# Node.js Production Runtime Flag
NODE_ENV=production
```

### Variable Breakdown:
- `NEXT_PUBLIC_API_BASE_URL`: **Required.** Specifies the HTTPS origin where the FastAPI backend daemon is hosted. If left blank, the frontend falls back to `http://127.0.0.1:8001`, which will fail on public farmer devices.
- `NODE_ENV`: **Required.** Set to `production` to trigger Next.js code minification, bundle optimization, dead-code elimination, and disable developer error overlays.

---

## 3. Backend Production Variables (`backend/.env.production`)

Place this file in `backend/.env` on the production server or configure via Docker environment variables.

```bash
# ==============================================================================
# SILKMITRA AI — Backend Production Configuration (backend/.env)
# ==============================================================================

# Application Metadata
APP_NAME="SILKMITRA AI"
APP_ENV=production

# Server Binding
# Bind to 127.0.0.1 if running behind local Nginx reverse proxy;
# Bind to 0.0.0.0 if running inside Docker container
HOST=127.0.0.1
PORT=8001

# Cross-Origin Resource Sharing (CORS)
# Exact comma-separated list of allowed frontend origins (NO trailing slashes)
CORS_ORIGINS=https://silkmitra.com,https://www.silkmitra.com

# Interactive Documentation Flag (Swagger UI & Redoc)
# Recommended: false in public production to prevent API schema scraping
ENABLE_DOCS=false

# Active API Rate Limiter
# Maximum allowed requests per minute per client IP
RATE_LIMIT_PER_MINUTE=60

# Meteorological Telemetry Provider
# Default: open-meteo (100% Free, Zero API credentials required)
WEATHER_PROVIDER=open-meteo

# Optional Alternate Weather Provider Key
# Only required if WEATHER_PROVIDER is explicitly changed to "openweathermap"
OPENWEATHERMAP_API_KEY=

# Internal Administration & Expert Verification Key
# Generate a cryptographically random 32-character string in production
EXPERT_SECRET_KEY=generate_a_random_32_character_hex_string_here
```

### Variable Breakdown:
- `APP_ENV`: **Required.** Must be set to `production`. Activates strict CORS validation, enables HSTS security headers, and disables loose regex origin matching.
- `HOST`: **Required.** `127.0.0.1` for local reverse proxy (recommended) or `0.0.0.0` for Docker containerization.
- `PORT`: **Required.** Listening port (default `8001`).
- `CORS_ORIGINS`: **Required.** Exact domain allowlist. Requests from origins outside this list are rejected by the browser CORS preflight.
- `ENABLE_DOCS`: **Recommended.** Set to `false` in production to disable `/docs` and `/redoc`.
- `RATE_LIMIT_PER_MINUTE`: **Required.** Limits request velocity to prevent denial-of-service and brute force queries (default 60 req/min).
- `WEATHER_PROVIDER`: **Required.** Set to `open-meteo` for credential-free live weather telemetry.
- `EXPERT_SECRET_KEY`: **Required.** Secret token used by agricultural officers to verify farmer field specimens.

---

## 4. Secret Generation Guidelines

To generate a secure `EXPERT_SECRET_KEY` on Linux/macOS or Windows PowerShell:

```powershell
python -c "import secrets; print(secrets.token_hex(32))"
```
Example output: `f4b8d7a12e9c058143a5712e0b57119e34a719d20c57193b21a571e40a1b8c2d`

---

## 5. Security Checklist Before Launch

- [ ] `.env.production` is added to `.gitignore` and never committed to public Git repositories.
- [ ] No secret keys contain default strings (`your_key_here`, `silkmitra_expert_dev_key`).
- [ ] `NEXT_PUBLIC_API_BASE_URL` uses an authentic `https://` domain with a valid TLS certificate.
- [ ] `CORS_ORIGINS` strictly matches the frontend production domain without trailing slashes.
