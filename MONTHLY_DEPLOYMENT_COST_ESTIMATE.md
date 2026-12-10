# SILKMITRA AI — MONTHLY DEPLOYMENT COST ESTIMATE (2026)
**Intelligent Sericulture Companion System**
*Comprehensive Total Cost of Ownership (TCO) Analysis in Indian Rupees (INR)*

**Calculation Date:** November 29, 2026  
**Auditor:** Financial Cloud Architect & DevOps Planner  
**Forex Reference:** €1.00 = ₹94.50 INR | $1.00 USD = ₹89.20 INR  

---

## 1. Executive Summary

This report outlines the realistic monthly operating expenses (OpEx) for hosting SILKMITRA AI for real rural sericulture communities. Three operational tiers are modeled:
1. **Tier 1: Minimal Self-Hosted VPS (Hetzner CX22)** — *Most Cost-Effective, High Performance*
2. **Tier 2: Managed PaaS Setup (Render Standard + Next.js)** — *Zero Server Admin, Fully Managed*
3. **Tier 3: Scaled Enterprise Setup (Hetzner CX32 + S3 Backups + CDN)** — *Regional Sericulture Hub*

---

## 2. Cost Breakdown by Deployment Tier

### Tier 1: Recommended Self-Hosted VPS (Hetzner CX22)
*Best for college showcase, state department pilot, or farmer co-operative.*

| Item / Resource | Provider & Spec | Base Price (EUR/USD) | Monthly Cost (INR) |
|---|---|:---:|:---:|
| **Server Compute (VM)** | Hetzner CX22 (2 vCPUs, 4 GB RAM, 40 GB NVMe) | €3.79 / mo | ₹358 |
| **Primary IPv4 Address** | Dedicated public IPv4 address | €1.70 / mo | ₹161 |
| **Data Transfer / Traffic** | 20 TB monthly traffic included | €0.00 | ₹0 |
| **SSL / TLS Certificate** | Let's Encrypt Wildcard SSL (Auto-renewing) | Free / Open Source | ₹0 |
| **Domain Name Registration** | `.in` or `.com` domain (amortized: ₹850/yr) | ~₹70 / mo | ₹70 |
| **Weather Telemetry API** | Open-Meteo Non-Commercial Telemetry | Free / Zero Credential | ₹0 |
| **Automated Backups** | Local NVMe + GitHub private repo sync | Free / Scripted | ₹0 |
| **TOTAL TIER 1 MONTHLY COST** | — | **€5.49 + Domain** | **~₹589 / month** |

---

### Tier 2: Fully Managed PaaS (Render Standard Stack)
*Best for zero server management where developers only manage Git commits.*

| Item / Resource | Provider & Spec | Base Price (USD) | Monthly Cost (INR) |
|---|---|:---:|:---:|
| **Backend Web Service** | Render Standard (1 vCPU, 2 GB RAM, Always On) | $25.00 / mo | ₹2,230 |
| **Frontend Web Service** | Render Static Site or Starter Web Service | $7.00 / mo | ₹624 |
| **Persistent Disk** | Render Persistent Volume (10 GB for SQLite) | $2.50 / mo | ₹223 |
| **Domain Registration** | `.com` or `.in` domain | ~₹70 / mo | ₹70 |
| **SSL Certificate** | Render Automated SSL | Free | ₹0 |
| **TOTAL TIER 2 MONTHLY COST** | — | **$34.50 + Domain** | **~₹3,147 / month** |

---

### Tier 3: High-Availability Production Hub (Hetzner CX32 + Cloudflare CDN)
*Best for high-concurrency state-wide deployment across multiple sericulture districts.*

| Item / Resource | Provider & Spec | Base Price (EUR/USD) | Monthly Cost (INR) |
|---|---|:---:|:---:|
| **Server Compute (VM)** | Hetzner CX32 (4 vCPUs, 8 GB RAM, 80 GB NVMe) | €6.80 / mo | ₹643 |
| **Primary IPv4 Address** | Dedicated public IPv4 address | €1.70 / mo | ₹161 |
| **Automated Server Snapshots**| 20% of server compute (daily server image) | €1.36 / mo | ₹129 |
| **Offsite S3 Storage** | Backblaze B2 / Wasabi (100 GB archival backups)| $0.60 / mo | ₹54 |
| **Edge CDN & WAF** | Cloudflare Free Tier (DDoS defense, caching) | Free | ₹0 |
| **Domain Registration** | `.org` / `.in` domain | ~₹70 / mo | ₹70 |
| **TOTAL TIER 3 MONTHLY COST** | — | **€9.86 + $0.60** | **~₹1,057 / month** |

---

## 3. Annualized Budget Summary

| Deployment Tier | Monthly Cost (INR) | Annual Operating Cost (INR) |
|---|:---:|:---:|
| **Tier 1 (Hetzner CX22 VPS)** | **~₹590 / month** | **~₹7,080 / year** |
| **Tier 2 (Render Managed PaaS)** | **~₹3,150 / month** | **~₹37,800 / year** |
| **Tier 3 (Hetzner CX32 + Offsite S3)** | **~₹1,060 / month** | **~₹12,720 / year** |

---

## 4. Financial Recommendation

Deploying on **Hetzner CX22 (Tier 1)** costs only **~₹589 per month (less than ₹20 per day)**. This represents the most financially sensible, high-performance architecture for sericulture students, researchers, and government agricultural extension projects.
