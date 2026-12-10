# SILKMITRA AI — Deployment Cost & Budget Estimation

**Project:** SILKMITRA AI — Intelligent Companion for Sericulture  
**Date:** November 29, 2026  
**Auditor:** Principal Cloud Architect & Financial Systems Analyst  
**Currency Baseline:** USD ($) and Indian Rupee (₹) [Assumed Exchange Rate: 1 USD = ₹84.50 INR]  

---

## 1. Budget Models Overview

To ensure complete flexibility for the user, three clear operational budgets are provided:

1. **Budget Tier A: Minimum-Cost Student / Academic Deployment**  
   *Target:* University demonstration, portfolio showcase, zero-to-low initial expenditure.
2. **Budget Tier B: Recommended Reliable Pilot Deployment**  
   *Target:* Real sericulture field trials in Ramanagara / Baramati, 500-2,000 farmers, zero cold starts, zero OOM crashes.
3. **Budget Tier C: Future Scalable State / Commercial Deployment**  
   *Target:* Commercial or state government sericulture portal (50,000+ active farmers), multi-zone redundancy, managed database.

---

## 2. Detailed Line-Item Budget Analysis

### Budget Tier A: Minimum-Cost Student / Academic Deployment
Designed to minimize out-of-pocket costs while preventing OOM crashes.

| Component | Provider & Tier | Specifications | Monthly Cost (USD) | Monthly Cost (INR) |
| :--- | :--- | :--- | :---: | :---: |
| **Frontend Hosting** | Vercel (Hobby Tier) | Global Edge CDN, 100 GB bandwidth/mo, SSL | **$0.00** | **₹0** |
| **Backend Compute** | Railway (Hobby Usage) | 1.0 GB RAM, shared vCPU, continuous uptime | **$5.00** | **₹422** |
| **Relational Database** | SQLite WAL Engine | Embedded in backend container, zero network fees | **$0.00** | **₹0** |
| **Storage (Persistent)** | Railway Volume Mount | 2 GB Persistent Storage (for `silkmitra.db` & samples) | **$0.50** | **₹42** |
| **Meteorological API** | Open-Meteo Live API | Free non-commercial tier (<10,000 requests/day) | **$0.00** | **₹0** |
| **Assistant AI (LLM)** | Local Knowledge Base | 80+ CSB curated questions (100% offline rule engine) | **$0.00** | **₹0** |
| **Domain & DNS** | Free Provider Subdomain | `*.vercel.app` + `*.up.railway.app` | **$0.00** | **₹0** |
| **Total Estimated Cost** | — | **Academic / Portfolio Baseline** | **$5.50 / mo** | **~₹464 / mo** |

*Note for Students:* With GitHub Student Developer Pack credits (offered on Railway and DigitalOcean), Tier A can frequently be run at **$0.00 out of pocket** for the first 6 to 12 months.

---

### Budget Tier B: Recommended Reliable Pilot Deployment (Best Value & Reliability)
Provides a dedicated custom domain, zero cold starts, and 2 to 4 GB RAM to comfortably handle concurrent farmer image uploads.

#### Option B1: Decoupled Cloud (Vercel Frontend + Railway 2GB Backend)
| Component | Provider & Tier | Specifications | Monthly Cost (USD) | Monthly Cost (INR) |
| :--- | :--- | :--- | :---: | :---: |
| **Frontend Hosting** | Vercel (Hobby Tier) | Global Edge CDN, automated HTTPS | **$0.00** | **₹0** |
| **Backend Compute** | Railway (Developer Plan) | 2.0 GB RAM, 1 vCPU, 2 Uvicorn workers | **$10.00** | **₹845** |
| **Database & Disk** | SQLite WAL on Volume | 5 GB Persistent NVMe Volume ($0.25/GB) | **$1.25** | **₹105** |
| **Custom Domain** | `.in` or `.com` Domain | e.g. `silkmitra.in` (~$10/year billed annually) | **$0.85** | **₹72** |
| **DNS & SSL** | Cloudflare Free Tier | Global DNS, DDoS protection, Universal SSL | **$0.00** | **₹0** |
| **Weather & LLM** | Open-Meteo + Local KB | Free high-precision sericulture forecasts | **$0.00** | **₹0** |
| **Total Option B1** | — | **Decoupled Cloud Managed Total** | **$12.10 / mo** | **~₹1,022 / mo** |

#### Option B2: Unified Cloud VPS (Hetzner Cloud 4GB RAM) — *Maximum Value*
| Component | Provider & Tier | Specifications | Monthly Cost (USD) | Monthly Cost (INR) |
| :--- | :--- | :--- | :---: | :---: |
| **Unified VPS Server** | Hetzner Cloud (CX22) | **2 vCPUs, 4 GB RAM, 40 GB NVMe SSD, 20 TB Traffic** | **$4.10** (€3.79) | **~₹347** |
| **Frontend Runtime** | PM2 Process Manager | Next.js 16 production server on Node 20 | Included | Included |
| **Backend Runtime** | Systemd + Uvicorn | 4 FastAPI ASGI workers on Python 3.11/3.14 | Included | Included |
| **Database Engine** | SQLite WAL on NVMe | Local embedded database, microsecond access | Included | Included |
| **Storage** | 40 GB NVMe SSD | Plenty of room for models, samples, and logs | Included | Included |
| **Custom Domain** | `.in` Domain | e.g. `silkmitra.in` (~₹700/year) | **$0.70** | **~₹60** |
| **Reverse Proxy & SSL** | Nginx + Certbot | Free Let's Encrypt automated TLS renewal | **$0.00** | **₹0** |
| **Total Option B2** | — | **Unified Dedicated VPS Total** | **$4.80 / mo** | **~₹407 / mo** |

*Recommendation:* **Option B2 (Unified Hetzner VPS)** delivers 4 GB RAM (4x the memory of standard cloud containers) for less than ₹420/month, making it the most cost-effective and highest-performing choice.

---

### Budget Tier C: Future Scalable State / Commercial Deployment
Designed for institutional adoption across hundreds of sericulture clusters.

| Component | Provider & Tier | Specifications | Monthly Cost (USD) | Monthly Cost (INR) |
| :--- | :--- | :--- | :---: | :---: |
| **Frontend Hosting** | Vercel (Pro Tier) | Team collaboration, advanced analytics, 1 TB bandwidth | **$20.00** | **₹1,690** |
| **Backend Cluster** | 2x Scaled Containers | 2x 2.0 GB containers on Render or AWS ECS | **$50.00** | **₹4,225** |
| **Managed Database** | Supabase Pro / AWS RDS | Managed PostgreSQL 15, daily automated backups | **$25.00** | **₹2,112** |
| **Media Cloud Storage** | Cloudflare R2 | 100 GB storage, zero egress bandwidth fees | **$1.50** | **₹127** |
| **Commercial Weather** | Open-Meteo Commercial | Commercial SLA, high-frequency updates | **$25.00** | **₹2,112** |
| **Enterprise DNS & WAF**| Cloudflare Pro | Web Application Firewall, bot mitigation | **$20.00** | **₹1,690** |
| **Domain Name** | Custom Brand Domain | e.g. `silkmitra.org` | **$1.00** | **₹85** |
| **Total Estimated Cost** | — | **Commercial State Portal Total** | **$142.50 / mo** | **~₹12,041 / mo** |

---

## 3. Assumptions & Financial Model Constraints

1. **Leaf Analysis Memory Architecture:** Transient farmer leaf analysis images (`/leaf-analysis`) are parsed in volatile RAM and not persisted to disk. Disk storage only increases when field samples are submitted via `/farmer/collect-sample` (~50 KB/sample).
2. **Bandwidth:** Next.js static bundles and PWA assets consume ~3 MB on initial download and are cached by browsers thereafter. A 100 GB monthly bandwidth allowance easily supports 30,000+ monthly farmer visits.
3. **Currency Volatility:** Prices in INR are approximations based on $1 = ₹84.50 and €1 = ₹91.50. Credit card foreign currency conversion markup (~2-3.5%) may apply.
4. **Zero Paid Deployment Rule:** No credit cards or accounts have been charged during this evaluation. Deploying either Tier A, B, or C will require the user's explicit authorization.
