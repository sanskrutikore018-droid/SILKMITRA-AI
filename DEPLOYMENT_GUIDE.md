# SILKMITRA AI — Production Deployment Guide

**System:** SILKMITRA AI — Intelligent Companion for Sericulture  
**Document Version:** 2.1 (Production Verified)  
**Target Environments:** Vercel (Frontend), Render / Railway / Ubuntu VPS (Backend)  
**Author:** Principal Software Architect & DevOps Lead  

---

## 1. System Requirements & Prerequisites

### 1.1 Compute & Memory Hardware
- **Frontend (Edge / CDN):** Serverless (Vercel, Netlify, or Cloudflare Pages) or 512 MB Node.js 18+ container.
- **Backend (Python ASGI):**
  - **CPU:** Minimum 1 vCPU (2 to 4 vCPUs recommended for multi-worker OpenCV and YOLO inference).
  - **RAM:** Minimum 2 GB (4 GB recommended for 2-4 worker concurrency).
  - **Storage:** Minimum 15 GB SSD with a persistent volume mounted at `backend/app/data/` for SQLite database (`silkmitra.db`) and uploaded sample images.
  - **Outbound Connectivity:** HTTPS egress to `https://api.open-meteo.com` (weather forecasts).

### 1.2 Software Dependencies
- **Frontend:** Node.js 18.x, 20.x, or 22.x LTS, npm 9+.
- **Backend:** Python 3.10, 3.11, 3.12, 3.13, or 3.14.
- **Database:** SQLite 3.35+ (built into Python standard library, WAL mode enabled).
- **Reverse Proxy / Ingress:** Nginx 1.18+ or Cloudflare Reverse Proxy.

---

## 2. Architecture 1: Cloud-Split Deployment (Recommended)

This architecture places the Next.js frontend on **Vercel** (global edge CDN) and the FastAPI backend on **Render** or **Railway** (persistent long-running container).

### 2.1 Deploying the Next.js Frontend to Vercel

1. **Repository Push:** Ensure all changes are committed and pushed to your GitHub/GitLab repository.
2. **Import Project into Vercel:**
   - Log in to [vercel.com](https://vercel.com).
   - Click **Add New Project** and select your repository.
   - **Framework Preset:** Select `Next.js`.
   - **Root Directory:** `./` (project root).
   - **Build Command:** `npm run build` (runs `next build --webpack`).
   - **Output Directory:** `.next` (default).
3. **Configure Environment Variables:**
   Under **Settings > Environment Variables**, add:
   ```ini
   NEXT_PUBLIC_API_BASE_URL=https://api.silkmitra.yourdomain.com
   NODE_ENV=production
   ```
4. **Deploy:** Click **Deploy**. Vercel will build and publish the frontend to a global edge network with automatic HTTPS.
5. **Custom Domain:** Add your custom domain under **Settings > Domains** (e.g., `silkmitra.yourdomain.com`).

---

### 2.2 Deploying the FastAPI Backend to Render

Render provides a managed container platform with persistent disk support, ideal for PyTorch and SQLite.

1. **Create Web Service:**
   - Log in to [render.com](https://render.com) and click **New > Web Service**.
   - Connect your GitHub repository.
   - **Name:** `silkmitra-api`
   - **Region:** Singapore / Frankfurt / Oregon (select closest to your farmers, e.g., Singapore for India).
   - **Runtime:** `Python 3`
   - **Build Command:**
     ```bash
     pip install --upgrade pip && pip install -r backend/requirements.txt
     ```
   - **Start Command:**
     ```bash
     uvicorn --app-dir backend app.main:app --host 0.0.0.0 --port $PORT --workers 2
     ```
2. **Attach Persistent Disk (Crucial for SQLite WAL):**
   - Under **Disks**, click **Add Persistent Disk**.
   - **Name:** `silkmitra-data`
   - **Mount Path:** `/opt/render/project/src/backend/app/data`
   - **Size:** 5 GB - 10 GB.
   *(This ensures `silkmitra.db` and uploaded images persist across deployments and container restarts).*
3. **Set Environment Variables:**
   - `APP_ENV=production`
   - `ENABLE_DOCS=false`
   - `PORT=10000`
   - `CORS_ORIGINS=https://silkmitra.yourdomain.com,https://your-app.vercel.app`
   - `EXPERT_SECRET_KEY=<GENERATE_A_SECURE_64_CHAR_TOKEN>`
4. **Health Check Path:** Set to `/health`.
5. **Deploy:** Click **Create Web Service**.

---

### 2.3 Deploying the FastAPI Backend to Railway

Railway is an alternative zero-downtime container platform:
1. Click **New Project > Deploy from GitHub repo**.
2. Add a persistent volume mounted to `/app/backend/app/data`.
3. In service settings, set:
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `uvicorn --app-dir backend app.main:app --host 0.0.0.0 --port $PORT --workers 2`
4. Add environment variables identical to Render.
5. Generate a public Railway domain or map your custom domain `api.silkmitra.yourdomain.com`.

---

## 3. Architecture 2: Unified Ubuntu VPS Deployment

For complete ownership and lowest recurring cost, deploy both frontend and backend on a single 4GB RAM Ubuntu 22.04 / 24.04 LTS VPS (Hetzner, DigitalOcean, Linode, AWS EC2, or Azure).

### 3.1 Server Preparation & Prerequisites
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y python3-pip python3-venv git nginx certbot python3-certbot-nginx curl ufw

# Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

### 3.2 Clone Repository & Configure Application
```bash
sudo mkdir -p /var/www/silkmitra
sudo chown -R $USER:$USER /var/www/silkmitra
git clone https://github.com/your-username/silkmitra.git /var/www/silkmitra
cd /var/www/silkmitra

# 1. Setup Backend Virtual Environment
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r backend/requirements.txt

# 2. Setup Production SQLite Database
python3 -c "from backend.app.db import init_db; init_db()"

# 3. Setup Frontend Build
npm ci
cat << 'EOF' > .env.local
NEXT_PUBLIC_API_BASE_URL=https://silkmitra.yourdomain.com/api
NODE_ENV=production
EOF
npm run build
```

### 3.3 Create Systemd Service for FastAPI (`/etc/systemd/system/silkmitra-backend.service`)
```bash
sudo nano /etc/systemd/system/silkmitra-backend.service
```
Insert the following configuration:
```ini
[Unit]
Description=SILKMITRA AI FastAPI Production Backend
After=network.target

[Service]
Type=simple
User=www-data
Group=www-data
WorkingDirectory=/var/www/silkmitra
Environment="PATH=/var/www/silkmitra/venv/bin"
Environment="APP_ENV=production"
Environment="ENABLE_DOCS=false"
Environment="EXPERT_SECRET_KEY=change-this-to-a-very-strong-secret-token"
ExecStart=/var/www/silkmitra/venv/bin/uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001 --workers 4 --log-level info
Restart=always
RestartSec=5
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
```
Set permissions, enable, and start the service:
```bash
sudo chown -R www-data:www-data /var/www/silkmitra/backend/app/data
sudo systemctl daemon-reload
sudo systemctl enable silkmitra-backend
sudo systemctl start silkmitra-backend
sudo systemctl status silkmitra-backend
```

### 3.4 Manage Next.js Frontend with PM2
```bash
pm2 start npm --name "silkmitra-frontend" -- start -- -p 3000
pm2 save
pm2 startup
```

### 3.5 Configure Nginx Reverse Proxy with SSL (`/etc/nginx/sites-available/silkmitra`)
```bash
sudo nano /etc/nginx/sites-available/silkmitra
```
Insert:
```nginx
server {
    listen 80;
    server_name silkmitra.yourdomain.com;

    # Maximum file upload cap matching backend max_upload_size_bytes (15MB)
    client_max_body_size 15M;

    # Gzip compression for static assets
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Frontend Route (Next.js)
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Backend API Route (FastAPI)
    location /api/ {
        proxy_pass http://127.0.0.1:8001/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 30s;
        proxy_connect_timeout 10s;
    }

    # Backend Health Probe
    location /health {
        proxy_pass http://127.0.0.1:8001/health;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
Enable site and provision free Let's Encrypt SSL certificate:
```bash
sudo ln -s /etc/nginx/sites-available/silkmitra /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Issue Let's Encrypt Certificate
sudo certbot --nginx -d silkmitra.yourdomain.com
```

### 3.6 Configure Linux UFW Firewall
```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

---

## 4. Production Docker Containerization (Optional)

For container-based orchestrators (Docker Swarm, Kubernetes, Portainer):

### 4.1 Backend `Dockerfile` (`backend/Dockerfile`)
```dockerfile
FROM python:3.11-slim-bullseye

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    DEBIAN_FRONTEND=noninteractive

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libgl1-mesa-glx \
    libglib2.0-0 \
    curl \
    && rm -rf /var/lib/apt/lists/*

COPY backend/requirements.txt requirements.txt
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

COPY backend/ backend/

EXPOSE 8001

CMD ["uvicorn", "--app-dir", "backend", "app.main:app", "--host", "0.0.0.0", "--port", "8001", "--workers", "2"]
```

### 4.2 `docker-compose.production.yml`
```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: backend/Dockerfile
    container_name: silkmitra_api
    restart: always
    environment:
      - ENVIRONMENT=production
      - CORS_ORIGINS=["https://silkmitra.yourdomain.com"]
      - EXPERT_TOKEN=your_secure_secret_token
    volumes:
      - silkmitra_db_data:/app/backend/app/data
    ports:
      - "127.0.0.1:8001:8001"
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8001/health"]
      interval: 30s
      timeout: 5s
      retries: 3

volumes:
  silkmitra_db_data:
    driver: local
```

---

## 5. Post-Deployment Verification & Smoke Testing

Run the automated verification suite against the live deployment domain:
```bash
python test_integration.py
```
Or execute manual curl smoke tests:
```bash
# 1. Health Probe
curl -i https://silkmitra.yourdomain.com/health

# 2. Weather Verification
curl -i https://silkmitra.yourdomain.com/api/v1/climate?latitude=12.9716&longitude=77.5946

# 3. Yield Prediction
curl -i -X POST https://silkmitra.yourdomain.com/api/v1/yield-prediction \
  -H "Content-Type: application/json" \
  -d '{"dfl_count": 100, "silkworm_breed": "Bivoltine (FC1 x FC2)", "season": "Post-Monsoon", "farming_system": "Irrigated", "mulberry_variety": "V1"}'

# 4. Expert Endpoint Security Check (Must return 401 Unauthorized)
curl -i -X POST https://silkmitra.yourdomain.com/api/v1/expert/verify-sample \
  -H "Content-Type: application/json" \
  -d '{"sample_id": "test"}'
```

---

## 6. Maintenance & Disaster Recovery

1. **Daily SQLite Database Backup:**
   Add a daily cron job (`crontab -e`):
   ```bash
   0 3 * * * sqlite3 /var/www/silkmitra/backend/app/data/silkmitra.db ".backup '/var/backups/silkmitra_$(date +\%F).db'"
   ```
2. **Log Rotation:** Keep standard log rotations on systemd journal and Nginx access logs.
3. **Model Weights Integrity:** Model files in `backend/app/models/` are checked via checksum and version control.
