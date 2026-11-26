# SILKMITRA AI — Production Deployment Guide

**Project:** SILKMITRA AI (Intelligent Sericulture Companion)  
**Author:** Principal Software Architect & DevOps Lead  
**Date:** November 26, 2026  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Status:** **DEPLOYMENT READY**

---

## 1. System Requirements & Prerequisites

### 1.1 Hardware Specifications
- **CPU:** 2 vCPU minimum (4 vCPU recommended for high concurrency).
- **RAM:** 4 GB minimum (8 GB recommended for simultaneous image processing).
- **Storage:** 10 GB available SSD space (includes ML models and temporary upload buffers).
- **Network:** Outbound HTTPS access to `api.open-meteo.com` (meteorological data).

### 1.2 Software Dependencies
- **Operating System:** Windows 10/11, Ubuntu 22.04 LTS, or Debian 12.
- **Python:** Python 3.10, 3.11, 3.12, 3.13, or 3.14.
- **Node.js:** Node.js 18.x, 20.x, or 22.x LTS.
- **Package Managers:** `pip` (Python) and `npm` (Node).

---

## 2. Environment Configuration

### 2.1 Frontend Configuration (`.env.local`)
Create or verify `.env.local` in the project root:
```ini
# Backend API Base URL
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8001

# Production Node Environment
NODE_ENV=production
```

### 2.2 Backend Configuration
The FastAPI backend reads standard environment variables with sensible defaults defined in `backend/app/config.py`:
```ini
APP_NAME="SILKMITRA AI"
APP_VERSION="1.0.0"
HOST="127.0.0.1"
PORT=8001
CORS_ORIGINS=["http://localhost:3000","http://127.0.0.1:3000","http://localhost:8001"]
WEATHER_PROVIDER="open-meteo"
```

---

## 3. Local & Single-Click Launch Options

### Option A: Windows Single-Click Batch Launch (`run_app.bat`)
Double-click `run_app.bat` or run from cmd:
```bat
@echo off
start "" /b python -m uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001
start "" /b cmd /c npm.cmd run start
echo SILKMITRA AI services successfully launched.
```

### Option B: Automated Python Supervisor (`start_silkmitra.py`)
Run the health-checking supervisor:
```bash
python start_silkmitra.py
```
This script checks port health, launches missing backend or frontend instances in background processes, and reports ready status.

---

## 4. Production Cloud Deployment Architectures

### Architecture 1: Single VPS (Ubuntu / Debian + Nginx + PM2 + Systemd)

#### Step 1: Clone & Install
```bash
git clone <repository_url> /opt/silkmitra
cd /opt/silkmitra

# Python Backend Setup
python3 -m venv venv
source venv/bin/activate
pip install -r backend/requirements.txt

# Node.js Frontend Setup
npm ci
npm run build
```

#### Step 2: Systemd Service for FastAPI (`/etc/systemd/system/silkmitra-backend.service`)
```ini
[Unit]
Description=SILKMITRA AI FastAPI Backend
After=network.target

[Service]
User=www-data
WorkingDirectory=/opt/silkmitra
ExecStart=/opt/silkmitra/venv/bin/uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001 --workers 4
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
```

#### Step 3: PM2 Process for Next.js Frontend
```bash
npm install -g pm2
pm2 start npm --name "silkmitra-frontend" -- start -- -p 3000
pm2 save
pm2 startup
```

#### Step 4: Nginx Reverse Proxy (`/etc/nginx/sites-available/silkmitra`)
```nginx
server {
    listen 80;
    server_name silkmitra.example.com;

    client_max_body_size 6M;

    # Frontend Next.js
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Backend FastAPI
    location /api/ {
        proxy_pass http://127.0.0.1:8001/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /health {
        proxy_pass http://127.0.0.1:8001/health;
    }
}
```

---

### Architecture 2: Cloud Split (Vercel + Render / AWS EC2)
- **Frontend (Vercel):**
  1. Link the repository to Vercel.
  2. Set Framework Preset to **Next.js**.
  3. Add Environment Variable: `NEXT_PUBLIC_API_BASE_URL=https://api.silkmitra.com`.
  4. Deploy with automatic CI/CD on git push.
- **Backend (Render / Railway / AWS):**
  1. Build Command: `pip install -r backend/requirements.txt`
  2. Start Command: `uvicorn --app-dir backend app.main:app --host 0.0.0.0 --port $PORT`
  3. Configure CORS in `backend/app/config.py` to allow the Vercel domain.

---

## 5. Health Monitoring & Verification Checklist

Post-deployment, execute the automated integration check:
```bash
python test_integration.py
```
Expected output:
- `health.http_status: 200`
- `climate_district.http_status: 200`
- `yield_prediction.http_status: 200`
- `rearing_recommendations.http_status: 200`
- `leaf_analysis.http_status: 200`
- `disease_detection.http_status: 200`
- All 7 frontend pages: `http_status: 200`

---

## 6. Security & Maintenance Best Practices

1. **Upload Size Limits:** Nginx (`client_max_body_size 6M`) and FastAPI (`MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024`) strictly reject oversized payloads, mitigating Denial of Service (DoS) risks.
2. **File Processing in Memory:** All uploaded image buffers are validated and decoded entirely in volatile RAM buffers (`io.BytesIO`) without persisting uninspected temporary files to the disk.
3. **CORS Whitelisting:** Restrict `CORS_ORIGINS` to trusted frontend domains in production.
4. **Log Rotation:** Keep standard log rotations on systemd journal and PM2 access logs.
