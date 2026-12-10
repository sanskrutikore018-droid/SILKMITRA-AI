# SILKMITRA AI — Production Environment Configuration Template

**Document:** Environment Variables & Configuration Specification  
**Version:** 2.0 (Production Verified)  
**Security Classification:** Configuration Guide (Do Not Commit Real Secrets)  

---

## 1. Overview

SILKMITRA AI uses environment variables to configure runtime behavior between local development, testing, staging, and production environments.

> [!CAUTION]
> Never commit actual production API keys, database secrets, or administrative tokens into public or private Git repositories. Always use secret managers (Vercel Environment Variables, Render Environment Secrets, AWS Secrets Manager, or uncommitted `.env` files).

---

## 2. Frontend Configuration (`.env.production` / `.env.local`)

The Next.js 16 frontend requires minimal environment configuration. Variables exposed to the browser MUST be prefixed with `NEXT_PUBLIC_`.

```ini
# ==============================================================================
# SILKMITRA AI — Production Frontend Environment Variables
# ==============================================================================

# Backend API Base URL
# - If frontend and backend are hosted on the same domain via Nginx reverse proxy:
#   NEXT_PUBLIC_API_BASE_URL=https://silkmitra.yourdomain.com/api
# - If frontend is on Vercel and backend is on Render / Railway:
#   NEXT_PUBLIC_API_BASE_URL=https://silkmitra-api.onrender.com
NEXT_PUBLIC_API_BASE_URL=https://silkmitra-api.onrender.com

# Node Environment Flag
NODE_ENV=production
```

### Frontend Configuration Reference
| Variable Name | Required | Default / Fallback | Sensitivity | Description |
| :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_API_BASE_URL` | **Yes (Cloud)** | `http://127.0.0.1:8001` (Dev only) | **Public** | The publicly reachable HTTPS URL of the FastAPI backend. Used by client browser requests for weather, image uploads, yield estimation, and knowledge chat. |
| `NODE_ENV` | Optional | `production` (during build) | **Public** | Optimizes React 19 rendering, disables development telemetry, and enables aggressive static asset minification. |

---

## 3. Backend Configuration (`backend/.env` / Cloud Environment Variables)

The FastAPI backend reads environment variables on startup. In production, configure these directly in your cloud dashboard (Render, Railway) or systemd environment file.

```ini
# ==============================================================================
# SILKMITRA AI — Production Backend Environment Variables
# ==============================================================================

# Application Identity & Deployment Mode
APP_NAME="SILKMITRA AI"
APP_VERSION="1.0.0"
ENVIRONMENT="production"

# Network Binding
# Use 0.0.0.0 for Docker / Render / Railway container listeners
# Use 127.0.0.1 if behind a local Nginx reverse proxy on a VPS
HOST="0.0.0.0"
PORT=8001

# CORS Allowed Origins (Must be valid JSON array of allowed origins)
# Wildcards like *.vercel.app are supported by regex matcher in main.py
CORS_ORIGINS=["https://silkmitra.yourdomain.com","https://*.vercel.app"]

# Database Engine & Persistence Path
# Ensure the parent directory has write permissions and persistent disk backing
DATABASE_PATH="/var/www/silkmitra/backend/app/data/silkmitra.db"

# Administrative & Expert Verification Security Token
# Generate a random 64-character token: openssl rand -hex 32
EXPERT_TOKEN="CHANGE_ME_TO_A_SECURE_RANDOM_HEX_TOKEN_64_CHARS"

# Meteorological Provider
# Options: "open-meteo" (Default, free, zero keys needed), "openweathermap"
WEATHER_PROVIDER="open-meteo"

# Optional External API Keys (Leave blank for 100% offline knowledge base)
# Gemini 1.5 Flash API Key for fallback advisory when offline knowledge misses
GEMINI_API_KEY=""

# OpenWeatherMap API Key (Only needed if WEATHER_PROVIDER="openweathermap")
OPENWEATHERMAP_API_KEY=""

# Logging Verbosity
# Options: DEBUG, INFO, WARNING, ERROR, CRITICAL
LOG_LEVEL="INFO"
```

### Backend Configuration Reference
| Variable Name | Required | Default Value | Sensitivity | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ENVIRONMENT` | Recommended | `development` | **Internal** | Set to `production` in live environments. Suppresses raw traceback dumps in API error responses. |
| `HOST` | Optional | `127.0.0.1` | **Internal** | Interface IP to bind Uvicorn. Use `0.0.0.0` for Docker/Cloud containers, `127.0.0.1` for local reverse proxy. |
| `PORT` | Optional | `8001` | **Internal** | TCP port for ASGI listener. Automatically overridden by `$PORT` on Render/Railway. |
| `CORS_ORIGINS` | **Yes (Cloud)** | `["http://localhost:3000","http://127.0.0.1:3000"]` | **Internal** | JSON array of approved HTTP/HTTPS origins allowed to make cross-origin browser requests. |
| `DATABASE_PATH` | Optional | `backend/app/data/silkmitra.db` | **Internal** | Absolute or relative file path to the production SQLite database file. Must reside on persistent storage. |
| `EXPERT_TOKEN` | **Yes (Security)** | `""` (Empty string = denied) | **CRITICAL SECRET** | High-entropy authorization token required to access the `/api/v1/expert/verify-sample` administrative curation endpoint. |
| `WEATHER_PROVIDER`| Optional | `open-meteo` | **Internal** | High-resolution meteorological data provider. Open-Meteo operates without API keys or billing overhead. |
| `GEMINI_API_KEY` | Optional | `""` (Offline KB mode) | **CRITICAL SECRET** | Google AI Studio key for Gemini 1.5 Flash. If blank, assistant operates seamlessly in 100% offline rule-based mode. |
| `OPENWEATHERMAP_API_KEY` | Optional | `""` | **CRITICAL SECRET** | Secondary meteorological key, only used if `WEATHER_PROVIDER="openweathermap"`. |
| `LOG_LEVEL` | Optional | `INFO` | **Internal** | Python logging level. Recommended `INFO` for production; `DEBUG` generates heavy logs during image matrix parsing. |

---

## 4. Secret Generation Helper Commands

To generate cryptographically secure tokens on Linux or Windows PowerShell:

### Generate 64-Character Administrative Token:
```bash
# On Linux / macOS / Git Bash:
openssl rand -hex 32

# On Windows PowerShell:
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 64 | ForEach-Object {[char]$_})
```
