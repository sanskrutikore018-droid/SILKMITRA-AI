# SILKMITRA AI — Cloud Hosting Provider Comparison Report

**Project:** SILKMITRA AI — Intelligent Companion for Sericulture  
**Evaluation Date:** November 29, 2026  
**Auditor:** Principal Cloud Architect & DevOps Lead  
**Scope:** Frontend, Backend, Relational Persistence, and Media Storage Hosting Analysis  

---

## 1. Frontend Hosting Comparison (Next.js 16 / React 19)

The SILKMITRA AI frontend is built with Next.js 16 (App Router) and React 19, utilizing static page pre-rendering (SSG), client-side state transitions, and responsive Tailwind styling across 4 languages (English, Hindi, Kannada, Marathi).

| Provider | Free Tier Availability | Commercial Pricing | Edge CDN & POPs | Next.js 16 Optimization | SSL & Custom Domain | Deployment Setup | Cold Start | Final Verdict |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Vercel** *(Recommended)* | **Yes** (100 GB bandwidth, unlimited domains) | $20 / member / mo (Pro) | 300+ Edge POPs worldwide | **Native** (Maintained by Next.js creators) | Automatic HTTPS, 1-click domain | Zero-config Git push | **0 ms** (Edge cached) | **WINNER (Best for Frontend)** |
| **Netlify** | **Yes** (100 GB bandwidth, 300 build mins) | $19 / member / mo (Pro) | High-performance Global CDN | Excellent (via `@netlify/plugin-nextjs`) | Automatic Let's Encrypt | 1-click Git connect | **0 ms** (Edge cached) | **Strong Alternative** |
| **Cloudflare Pages** | **Yes** (Unlimited bandwidth) | $20 / mo (Pro) | 330+ Global Data Centers | Good (Requires OpenNext adapter) | Automatic Cloudflare Universal SSL | Git connected | **0 ms** | **Viable Alternative** |
| **Self-Hosted VPS (PM2)** | No free tier (VPS cost applies) | Included with VPS ($4 - $12/mo) | Single VPS location (No edge) | Good (Runs `next start` on Node 20) | Manual Certbot Nginx config | Manual SSH / Git pull / PM2 | **0 ms** (Always-on) | **Best for Single-Box Setup** |

### Detailed Frontend Insights
- **Why Vercel Wins:** Vercel was designed specifically for Next.js. Deploying SILKMITRA AI's Next.js 16 frontend requires simply linking the GitHub repository; Vercel automatically detects the App Router, generates static chunks, provisions SSL, and caches all pages across its global CDN. It costs **$0/month** for non-commercial and pilot usage while delivering sub-50ms page load speeds across India.

---

## 2. Backend Hosting Comparison (Python FastAPI + PyTorch + OpenCV)

The backend requires a persistent environment capable of hosting Python 3.10+, executing OpenCV 48-D feature extraction, loading a 6.2 MB YOLOv8n detector, and holding at least **532.88 MB** peak memory without crashing.

| Provider | Minimum Usable Plan | Monthly Cost (USD) | Monthly Cost (INR) | Memory (RAM) | Compute (CPU) | Persistent Disk | ML Compatibility (PyTorch/CV) | Cold Start | Reliability & UX |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Railway** *(Recommended Cloud)* | Hobby / Usage | **$5 - $12 / mo** | **₹420 - ₹1,000 / mo** | 1.0 - 2.0 GB | Shared / Dedicated | $0.25/GB/mo volume | **Flawless** (Native Linux container) | **0 ms** (Always-on) | **High (Seamless CI/CD)** |
| **Hetzner Cloud VPS** *(Recommended VPS)* | CX22 Instance | **$4.10 / mo** (€3.79) | **~₹350 / mo** | **4.0 GB** | **2 vCPUs** (x86_64) | **40 GB NVMe SSD** (Included) | **Flawless** (Bare-metal Linux performance) | **0 ms** (Always-on) | **Maximum (Best Price/RAM)** |
| **Render** | Standard Web Service | **$15 - $25 / mo** | **₹1,260 - ₹2,100 / mo**| 1.0 - 2.0 GB | 0.5 - 1.0 vCPU | $1.00/GB/mo disk | Flawless | **0 ms** on paid | High (Higher cost) |
| **Render Free Tier** | Free (Zero cost) | **$0 / mo** | **₹0 / mo** | 512 MB | 0.1 vCPU | **No persistent disk** | **FAIL (OOM Crash at 532 MB)** | **50+ seconds** | **UNUSABLE (Crashes & Sleeps)**|
| **Fly.io** | Shared-cpu-1x | **$6 - $11 / mo** | **₹500 - ₹920 / mo** | 1.0 - 2.0 GB | 1x Shared Core | $0.15/GB/mo volume | Flawless (Docker VM) | **0 ms** (Configurable) | High |
| **DigitalOcean Droplet** | Basic Droplet | **$12 / mo** | **₹1,000 / mo** | 2.0 GB | 1 vCPU | 50 GB SSD (Included) | Flawless | **0 ms** (Always-on) | Very High |
| **AWS Lightsail** | Virtual Instance | **$10 / mo** | **₹840 / mo** | 2.0 GB | 1 vCPU | 60 GB SSD (Included) | Flawless | **0 ms** (Always-on) | Very High |

### Detailed Backend Insights
1. **The Render Free Tier Trap:** While Render provides a free tier, its 512 MB RAM ceiling causes an immediate OS kill (`Exit Code 137`) during leaf image analysis (which requires 532.88 MB). Furthermore, its 15-minute inactivity spin-down forces farmers to wait 50+ seconds for cold boots. Free-tier backend hosting is not viable for real agricultural use.
2. **Railway (Best Managed Container Platform):** Railway offers zero-downtime deployments directly from GitHub, simple persistent disk attachment, and dynamically scalable RAM up to 2 GB for ~$5 to $10/month.
3. **Hetzner Cloud (Best Dedicated Performance per Rupee):** For just **€3.79/month (~₹350/mo)**, Hetzner provides **4 GB RAM, 2 vCPUs, and 40 GB NVMe SSD**, offering 4x the memory of Render at a fraction of the cost.

---

## 3. Database Hosting Comparison

SILKMITRA AI persists farmer rearing history, differential diagnostic sessions, and expert sample reviews.

| Database Strategy | Hosting Provider | Monthly Cost | Latency Profile | Write Concurrency | Backup Strategy | Complexity | Suitability |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **SQLite WAL (Current)** *(Recommended)* | Local Disk / Volume Mount | **$0.00** (Included with disk) | **< 1 ms** (In-process memory/NVMe) | High (WAL mode: readers never block writers) | Automated JSON mirror + Daily SQLite snapshot | **Zero configuration** | **WINNER (Ideal for Current Scale)** |
| **Supabase (PostgreSQL)** | Managed Cloud | Free ($0) or $25/mo (Pro) | 40 - 120 ms (Network round-trip) | Very High | Managed automated point-in-time recovery | Moderate (Requires async client rewrite) | Overkill for Single Node; Great for multi-region scale |
| **Neon Serverless Postgres** | Managed Cloud | Free ($0) or $19/mo | 150 - 350 ms (Cold wake-up) | Very High | Automated branching & backups | Moderate | Cold wake-up latency undesirable for mobile farmers |
| **Self-Hosted PostgreSQL** | Same VPS / Container | $0 (Uses ~120 MB RAM) | 1 - 2 ms (Local Unix socket) | Very High | Daily `pg_dump` cron script | High (Maintenance overhead) | Good option when scaling beyond 50,000 sessions |

### Detailed Database Insights
- **Why SQLite WAL is Superior for SILKMITRA AI Today:**  
  1. Operating in Write-Ahead Logging (`WAL`) mode with `synchronous=NORMAL`, SQLite executes read and write transactions in **microsecond speeds** without network overhead.
  2. Because SQLite is embedded, there are **zero additional monthly service bills**.
  3. Our automated dual-sync mirror ensures every write is duplicated to JSON backups simultaneously, guaranteeing zero data loss.
  4. Migrating to an external PostgreSQL database today would add network latency (50-100ms per database query) and unnecessary operational complexity without offering any tangible benefits for a single-node backend.

---

## 4. Image Storage Comparison (Foliar Photographs & Diagnostic Thumbnails)

| Storage Option | Storage Model | Monthly Cost | Egress Bandwidth Cost | Direct CV Access | Complexity | Recommendation |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Persistent Volume / Disk** *(Recommended)* | Local SSD path (`/app/data`) | **$0 - $1 / mo** (Included in VPS/Volume) | **$0.00** (Internal) | **Instant** (`cv2.imread`) | **Zero setup** | **WINNER (Simplest & Fastest)** |
| **Cloudflare R2** | S3-Compatible Object Store | Free (10 GB) then $0.015/GB | **$0.00 (Zero Egress Fees)** | Requires HTTP stream fetch | Low (Standard S3 SDK) | **Best Future Cloud Storage** |
| **AWS S3** | S3 Cloud Object Store | ~$0.023 / GB / mo | $0.09 / GB (Egress charges) | Requires HTTP stream fetch | Moderate (IAM roles) | More expensive than R2 |

---

## 5. Summary Matrix & Provider Recommendations

| Layer | Primary Recommendation (Decoupled Cloud) | Secondary Recommendation (Unified VPS) | Primary Benefit |
| :--- | :--- | :--- | :--- |
| **Frontend** | **Vercel (Hobby Tier: $0/mo)** | **Nginx on Ubuntu VPS ($0 added)** | Sub-50ms Edge delivery, zero config, automatic HTTPS |
| **Backend** | **Railway ($5 - $10/mo)** | **Hetzner Cloud VPS 4GB (~₹350/mo)** | Dedicated RAM >1GB prevents OOM crashes; zero cold starts |
| **Database** | **SQLite WAL on Persistent Volume ($0)**| **SQLite WAL on VPS NVMe SSD ($0)** | Sub-millisecond latency, zero external database fees |
| **Storage** | **Persistent Volume Mount ($0 - $1/mo)** | **Local 40GB NVMe SSD ($0)** | Direct filesystem access for OpenCV and Pillow |
| **Monthly Cost**| **$5 - $10 / month (~₹420 - ₹850)** | **~$4.10 - $5 / month (~₹350 - ₹420)** | **Unbeatable price-to-performance ratio** |
