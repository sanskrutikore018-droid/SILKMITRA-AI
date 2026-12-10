# SILKMITRA AI — Phase 4B Staging Deployment Instructions

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Document Type:** Step-by-Step Production Staging Runbook  
**Target OS:** Ubuntu 22.04 / 24.04 LTS (Hetzner Cloud CX22 or equivalent VPS)  
**Audience:** Beginner-friendly step-by-step instructions.

---

> [!IMPORTANT]
> **DO NOT DEPLOY WITHOUT USER PERMISSION:** This runbook documents the exact procedures to follow *when you are ready to launch staging*. No cloud accounts have been purchased, and no servers have been provisioned yet.

---

## Step 1: Server Provisioning & SSH Access

1. Log into your cloud console (e.g., [Hetzner Cloud Console](https://console.hetzner.cloud/)).
2. Create a new server:
   - **Location:** Falkenstein / Nuremberg (EU) or Ashburn (US).
   - **Image:** Ubuntu 24.04 LTS or Ubuntu 22.04 LTS.
   - **Type:** Shared vCPU $\rightarrow$ **CX22** (2 vCPUs, 4 GB RAM, 40 GB NVMe @ €4.49/mo).
   - **SSH Keys:** Add your local public SSH key (`~/.ssh/id_rsa.pub` or `id_ed25519.pub`).
3. Connect to your server from your terminal:
   ```bash
   ssh root@<YOUR_SERVER_IP>
   ```

---

## Step 2: System Hardening & Firewall Setup

Update packages and enable the Uncomplicated Firewall (UFW) to block unauthorized ports:

```bash
# 1. Update OS packages
apt update && apt upgrade -y

# 2. Configure firewall rules
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP (Certbot & Redirect)'
ufw allow 443/tcp comment 'HTTPS'

# 3. Enable firewall
ufw --force enable
ufw status verbose
```

---

## Step 3: Install Docker & Docker Compose

Install the official Docker Engine and Compose plugin:

```bash
# 1. Install prerequisite utilities
apt install -y ca-certificates curl gnupg lsb-release

# 2. Add Docker's official GPG key
mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# 3. Set up repository
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null

# 4. Install Docker Engine and Compose plugin
apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin nginx certbot python3-certbot-nginx

# 5. Verify Docker installation
docker --version
docker compose version
```

---

## Step 4: Clone Repository & Configure Environment

Clone the repository to the staging deployment directory:

```bash
# 1. Create deployment directory
mkdir -p /opt/silkmitra && cd /opt/silkmitra

# 2. Clone repository (using your Git repository URL)
git clone <YOUR_GIT_REPO_URL> .

# 3. Create staging environment configuration files
cp .env.staging.example .env.staging
cp backend/.env.staging.example backend/.env.staging

# 4. Edit environment variables (set domain, secret keys, allowed origins)
nano .env.staging
nano backend/.env.staging
```

---

## Step 5: Provision Free SSL Certificate (Let's Encrypt)

If using a domain or subdomain (e.g., `staging.silkmitra.ai` pointed to `<YOUR_SERVER_IP>`):

```bash
# Obtain automated SSL certificate via Certbot
certbot --nginx -d staging.silkmitra.ai --non-interactive --agree-tos --email admin@silkmitra.ai
```

If testing via raw IP without a domain during private evaluation:
- You may use a self-signed certificate, or
- Test over HTTP initially by binding ports internally and tunneling via SSH:
  `ssh -L 8080:localhost:80 root@<YOUR_SERVER_IP>`

---

## Step 6: Configure & Start Host Nginx Reverse Proxy

Link the pre-tested staging Nginx configuration into active Nginx sites:

```bash
# 1. Copy staging Nginx configuration
cp nginx/staging.conf /etc/nginx/sites-available/silkmitra-staging.conf

# 2. Enable configuration
ln -s /etc/nginx/sites-available/silkmitra-staging.conf /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# 3. Test and reload Nginx
nginx -t && systemctl reload nginx
```

---

## Step 7: Build & Launch Docker Containers

Build and launch the frontend and backend containers:

```bash
# 1. Build and start containers in detached mode
docker compose -f docker-compose.staging.yml --env-file .env.staging up -d --build

# 2. Inspect container status
docker compose -f docker-compose.staging.yml ps
```

---

## Step 8: Verify Deployment Health

Run verification commands to confirm all services and ML pipelines are healthy:

```bash
# 1. Check container health status
docker inspect --format='{{json .State.Health}}' silkmitra-staging-backend
docker inspect --format='{{json .State.Health}}' silkmitra-staging-frontend

# 2. Verify backend readiness probe
curl -s http://127.0.0.1:8001/ready | jq .
# Expected output:
# {"status": "ready", "database": "connected", "models": "loaded"}

# 3. Verify public HTTPS ingress
curl -I https://staging.silkmitra.ai/health

# 4. View real-time container logs
docker compose -f docker-compose.staging.yml logs -f --tail=50 backend
```

---

## Step 9: Configure Automated Daily SQLite Backups

Set up an automated nightly cron job to create consistent, compressed SQLite snapshots:

```bash
# 1. Add cron entry for daily 2:00 AM online backup
(crontab -l 2>/dev/null; echo "0 2 * * * docker exec silkmitra-staging-backend python app/scripts/backup_restore.py >> /var/log/silkmitra_backup.log 2>&1") | crontab -

# 2. Verify crontab entry
crontab -l
```

---

## Step 10: Rollback Procedure (Emergency Recovery)

If a new deployment causes regressions, execute the immediate rollback runbook:

```bash
# 1. Roll back code to the last known stable Git commit
git log -n 5 --oneline
git checkout <PREVIOUS_COMMIT_HASH>

# 2. Rebuild and restart containers
docker compose -f docker-compose.staging.yml up -d --build

# 3. If database corruption occurred, restore latest healthy backup:
docker exec silkmitra-staging-backend python app/scripts/backup_restore.py --restore /app/backend/backups/silkmitra_backup_YYYYMMDD_HHMMSS.db.gz
```

---

## Runbook Verification Status

Every script, Dockerfile, Nginx configuration, and healthcheck in this runbook has been validated locally in the staging preparation harness.
