# SILKMITRA AI — Step-by-Step Production Deployment Guide

**Target Audience:** Beginner to Intermediate Full-Stack Developers & System Administrators  
**Architecture:** Next.js Frontend on Vercel + FastAPI Backend on Railway / VPS  
**Project Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Date:** November 2026  

---

## Pre-Deployment Readiness Check

Before deploying to the public internet, ensure you have:
- A free [GitHub](https://github.com) account.
- A free [Vercel](https://vercel.com) account.
- A [Railway](https://railway.app) account (or a $4/month Ubuntu VPS such as Hetzner).
- Your code tested and working locally.

---

## Step 1: GitHub Repository Preparation & Git Hygiene

### 1.1 Verify `.gitignore`
Inspect your root `.gitignore` and `backend/.gitignore` to verify that sensitive secrets and local runtime files are never committed to GitHub:
```gitignore
# Environment files
.env
.env.local
.env.production
backend/.env

# Local database files and caches
backend/app/data/*.db
backend/app/data/*.db-wal
backend/app/data/*.db-shm
__pycache__/
*.pyc

# Node build artifacts
node_modules/
.next/
out/
```

### 1.2 Push Clean Source Code to GitHub
Open your terminal in `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`:
```bash
# 1. Initialize git (if not already done)
git status

# 2. Add all source files (excluding ignored files)
git add .

# 3. Commit the changes
git commit -m "Production ready SILKMITRA AI with SQLite WAL and hardened endpoints"

# 4. Link to your GitHub repository and push
git branch -M main
git remote add origin https://github.com/your-username/silkmitra-ai.git
git push -u origin main
```

---

## Step 2: Deploying the Backend on Railway

Railway will host the FastAPI backend, execute PyTorch/YOLO inference, and persist the SQLite database.

### 2.1 Create a New Project on Railway
1. Log in to your [Railway Dashboard](https://railway.app).
2. Click **New Project** > **Deploy from GitHub repo**.
3. Select your `silkmitra-ai` repository.

### 2.2 Configure Backend Build & Start Commands
In your Railway service dashboard, navigate to **Settings**:
1. **Root Directory:** Leave blank (or set to `/` if using monorepo root).
2. **Build Command:**
   ```bash
   pip install --upgrade pip && pip install -r backend/requirements.txt
   ```
3. **Start Command:**
   ```bash
   uvicorn --app-dir backend app.main:app --host 0.0.0.0 --port $PORT --workers 2
   ```

### 2.3 Attach a Persistent Volume (Crucial for SQLite Database)
To prevent your farmer rearing history and sample images from being erased on container restarts:
1. In the Railway project canvas, click on your backend service.
2. Go to the **Volumes** tab.
3. Click **Add Volume**.
4. **Mount Path:** Enter `/app/backend/app/data`.
5. **Volume Size:** 5 GB (recommended).
6. Click **Add Volume**.

### 2.4 Set Backend Environment Variables
In the Railway service dashboard, open the **Variables** tab and enter:
```ini
ENVIRONMENT=production
HOST=0.0.0.0
PORT=8001
CORS_ORIGINS=["https://*.vercel.app"]
EXPERT_TOKEN=generate-a-secure-64-character-token
WEATHER_PROVIDER=open-meteo
LOG_LEVEL=INFO
```
*(Leave `GEMINI_API_KEY` blank unless you wish to enable Google Gemini fallback).*

### 2.5 Generate Public Domain
1. In Railway **Settings** > **Networking**, click **Generate Domain**.
2. Railway will issue a public HTTPS address such as:  
   `https://silkmitra-api-production.up.railway.app`
3. Copy this URL. You will need it for the frontend configuration!

### 2.6 Test Backend Liveness
Open your browser or terminal and test:
```bash
curl -i https://silkmitra-api-production.up.railway.app/health
```
Expected response: HTTP `200 OK` with `"status": "healthy"`.

---

## Step 3: Deploying the Frontend on Vercel

Vercel will build and host your Next.js 16 frontend across global edge servers.

### 3.1 Import Project into Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **Add New...** > **Project**.
3. Select your GitHub repository: `silkmitra-ai`.
4. In the configuration screen:
   - **Framework Preset:** Select `Next.js`.
   - **Root Directory:** `./` (root).
   - **Build Command:** `next build` (default).
   - **Output Directory:** `.next` (default).

### 3.2 Configure Frontend Environment Variables
Before clicking Deploy, expand the **Environment Variables** section and add:
```ini
NEXT_PUBLIC_API_BASE_URL=https://silkmitra-api-production.up.railway.app
NODE_ENV=production
```
*(Replace the URL above with your actual Railway backend URL from Step 2.5).*

### 3.3 Deploy
1. Click **Deploy**.
2. Vercel will build the Next.js static pages, optimize images, and deploy within 60 to 90 seconds.
3. You will receive a live URL:  
   `https://silkmitra-ai.vercel.app`

---

## Step 4: Finalize CORS Configuration

Now that you have your live Vercel frontend domain:
1. Return to your [Railway Dashboard](https://railway.app).
2. Go to **Variables** on your backend service.
3. Update `CORS_ORIGINS` to include your exact Vercel frontend domain:
   ```json
   CORS_ORIGINS=["https://silkmitra-ai.vercel.app","https://*.vercel.app"]
   ```
4. Railway will automatically redeploy the backend with the new CORS policy within seconds.

---

## Step 5: Post-Deployment Smoke Testing & Verification

Open your live frontend URL (`https://silkmitra-ai.vercel.app`) on a mobile phone or desktop browser and verify each feature:

1. **Dashboard Loading:** Verify that the page loads in under 1 second without errors.
2. **Climate Live Weather:** Click **Fetch GPS Climate** or choose Ramanagara district from the dropdown. Verify that live temperature and relative humidity render.
3. **Leaf CV Analysis:** Upload a sample leaf photograph. Verify that the computer vision analysis, disease diagnosis, confidence score, and YOLO lesion localization boxes appear.
4. **Yield Prediction:** Navigate to **Yield Prediction**, enter 100 DFLs and Bivoltine breed, and verify the cocoon yield estimate in kilograms.
5. **CSB Recommendations:** Navigate to **Recommendations**, enter your space and leaf availability, and verify the capacity recommendations.
6. **Knowledge Assistant:** Open the assistant chat and ask:  
   *"What causes yellow leaves?"*  
   Verify that the 8-step structured response appears with CSB source citations.
7. **Farmer History Persistence:** Complete a leaf analysis, refresh the browser, and check the History tab to confirm the session was persisted to the SQLite database.

---

## Step 6: Automated Database Backup Configuration

To create daily automated backups of your SQLite database:
In your Railway container or VPS terminal, configure a daily backup cron script:
```bash
#!/bin/bash
# silkmitra-backup.sh
BACKUP_DIR="/app/backend/app/data/backups"
mkdir -p "$BACKUP_DIR"
sqlite3 /app/backend/app/data/silkmitra.db ".backup '$BACKUP_DIR/silkmitra_$(date +%F_%H%M%S).db'"
# Retain backups for 30 days
find "$BACKUP_DIR" -type f -name "*.db" -mtime +30 -delete
```

---

## Step 7: (Alternative) Single-Box Ubuntu VPS Deployment

If you prefer to host both Frontend and Backend together on a single 4 GB RAM Ubuntu VPS (such as Hetzner CX22 for ~₹350/mo):

1. **SSH into your VPS:**
   ```bash
   ssh root@your_vps_ip
   ```
2. **Install Node.js 20, Python 3.11, Nginx, and Certbot:**
   ```bash
   apt update && apt upgrade -y
   apt install -y python3-pip python3-venv git nginx certbot python3-certbot-nginx
   curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
   apt install -y nodejs
   npm install -g pm2
   ```
3. **Clone Repository & Build:**
   ```bash
   git clone https://github.com/your-username/silkmitra-ai.git /var/www/silkmitra
   cd /var/www/silkmitra
   python3 -m venv venv
   source venv/bin/activate
   pip install -r backend/requirements.txt
   npm ci
   npm run build
   ```
4. **Run Backend via Systemd & Frontend via PM2:**
   - Launch Next.js: `pm2 start npm --name "silkmitra-fe" -- start -- -p 3000`
   - Launch FastAPI: Create `/etc/systemd/system/silkmitra-be.service` running Uvicorn on port 8001 with 4 workers.
5. **Provision Nginx Reverse Proxy with Free SSL:**
   ```bash
   certbot --nginx -d silkmitra.yourdomain.com
   ```
