# SILKMITRA AI — STEP-BY-STEP PRODUCTION DEPLOYMENT GUIDE
**Intelligent Sericulture Companion System**
*End-to-End Walkthrough for Ubuntu 22.04 / 24.04 LTS VPS Deployment*

**Audit Date:** November 29, 2026  
**Auditor:** Senior Cloud Architect & DevOps Automation Specialist  
**Target OS:** Ubuntu 22.04 / 24.04 LTS (x86_64) on Hetzner CX22 or any cloud VPS  

---

## 1. Prerequisites

Before starting deployment:
1. A provisioned Linux server (Ubuntu 22.04/24.04 LTS) with root or sudo access.
2. A registered domain name (e.g. `silkmitra.com`) pointing to the server's public IP address via DNS A-records:
   - `silkmitra.com` -> `YOUR_SERVER_IP`
   - `api.silkmitra.com` -> `YOUR_SERVER_IP`
3. Port 80 (HTTP) and Port 443 (HTTPS) open in server firewall.

---

## 2. Server Provisioning & Base Packages

SSH into the server as root:
```bash
ssh root@YOUR_SERVER_IP

# Update apt repositories and install core dependencies
apt update && apt upgrade -y
apt install -y git curl wget build-essential python3-pip python3-venv sqlite3 nginx certbot python3-certbot-nginx
```

Install Node.js 20 or 22 LTS via NodeSource:
```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs
node -v # Verify v22.x or v24.x
```

---

## 3. Application Setup & File Placement

Create dedicated non-root application user:
```bash
useradd -m -s /bin/bash silkmitra
usermod -aG sudo silkmitra
su - silkmitra
```

Clone the repository into `/home/silkmitra/app`:
```bash
git clone https://github.com/your-username/SilkmitraAi.git /home/silkmitra/app
cd /home/silkmitra/app
```

---

## 4. Backend Python Virtual Environment Setup

```bash
cd /home/silkmitra/app/backend
python3 -m venv venv
source venv/bin/activate

# Install production dependencies with lightweight PyTorch CPU wheels
pip install --upgrade pip
pip install -r requirements-prod.txt

# Verify model files and run integrity check
python -c "from app.ml.disease_model_loader import is_disease_model_available; from app.ml.yolo_detector import is_yolo_model_available; print('SVM:', is_disease_model_available(), 'YOLO:', is_yolo_model_available())"
```

Configure backend production environment:
```bash
cat << 'EOF' > /home/silkmitra/app/backend/.env
APP_NAME=SILKMITRA AI
APP_ENV=production
HOST=127.0.0.1
PORT=8001
CORS_ORIGINS=https://silkmitra.com,https://www.silkmitra.com
ENABLE_DOCS=false
RATE_LIMIT_PER_MINUTE=60
WEATHER_PROVIDER=open-meteo
EXPERT_SECRET_KEY=paste_generated_32_character_secret_here
EOF
```

---

## 5. Frontend Next.js Production Build

```bash
cd /home/silkmitra/app

# Configure production frontend environment
cat << 'EOF' > .env.production
NEXT_PUBLIC_API_BASE_URL=https://api.silkmitra.com
NODE_ENV=production
EOF

# Install dependencies and compile static production build
npm ci
npm run build
```

---

## 6. Systemd Process Supervision (Daemons)

Configure automatic process supervision so both servers start automatically on boot and restart if crashed.

### 6.1 Backend Daemon (`/etc/systemd/system/silkmitra-backend.service`)
```ini
[Unit]
Description=SILKMITRA AI FastAPI Backend Daemon
After=network.target

[Service]
Type=simple
User=silkmitra
WorkingDirectory=/home/silkmitra/app/backend
EnvironmentFile=/home/silkmitra/app/backend/.env
ExecStart=/home/silkmitra/app/backend/venv/bin/uvicorn app.main:app --host 127.0.0.1 --port 8001 --workers 2
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
```

### 6.2 Frontend Daemon (`/etc/systemd/system/silkmitra-frontend.service`)
```ini
[Unit]
Description=SILKMITRA AI Next.js Frontend Daemon
After=network.target

[Service]
Type=simple
User=silkmitra
WorkingDirectory=/home/silkmitra/app
ExecStart=/usr/bin/npm start -- -p 3000
Restart=always
RestartSec=3
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

Enable and start services:
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now silkmitra-backend
sudo systemctl enable --now silkmitra-frontend
sudo systemctl status silkmitra-backend silkmitra-frontend
```

---

## 7. Nginx Reverse Proxy & SSL Setup

Create `/etc/nginx/sites-available/silkmitra.conf`:

```nginx
# Rate Limiting Zone (60 requests/minute with 10-request burst)
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=60r/m;

# 1. Frontend Web Server
server {
    server_name silkmitra.com www.silkmitra.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# 2. Backend API Gateway
server {
    server_name api.silkmitra.com;

    client_max_body_size 16M;

    location / {
        limit_req zone=api_limit burst=10 nodelay;

        proxy_pass http://127.0.0.1:8001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site and provision SSL certificates:
```bash
sudo ln -s /etc/nginx/sites-available/silkmitra.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Provision free automated Let's Encrypt certificates
sudo certbot --nginx -d silkmitra.com -d www.silkmitra.com -d api.silkmitra.com --non-interactive --agree-tos -m admin@silkmitra.com
```

---

## 8. Post-Deployment Verification

Verify public endpoints from an external terminal or browser:
```bash
curl -I https://silkmitra.com
curl https://api.silkmitra.com/health
```
Expected output: HTTP 200 OK with `status: "healthy"`.
