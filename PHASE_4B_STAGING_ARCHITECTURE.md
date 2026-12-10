# SILKMITRA AI — Phase 4B Staging Architecture Report

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Evaluation Date:** November 30, 2026  
**Auditor:** Senior Cloud Architect & DevOps Specialist  
**Target Environment:** Private Cloud Virtual Private Server (VPS) Staging

---

## 1. Cloud Hosting Platform Evaluation

To host SILKMITRA AI in a private, secure, and cost-effective cloud staging environment, four leading cloud hosting alternatives were rigorously analyzed against the application's actual memory footprint (measured at **~795 MB baseline, ~890 MB peak** during ML inference).

### 1.1 Cloud Provider Comparison Matrix

| Provider / Tier | Specifications (vCPU / RAM / Disk) | Monthly Cost (USD / EUR) | Monthly Cost (INR @ ₹89.5/€, ₹84/$) | Memory Headroom (vs ~890 MB Peak) | Technical Suitability & Risk Analysis |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hetzner Cloud CX22** *(Recommended)* | **2 vCPUs, 4 GB RAM, 40 GB NVMe SSD, 20 TB Traffic** | **€4.49 / month** (excl. VAT ~ €5.34) | **~₹520 – ₹585 / mo** | **+3,200 MB (78% Free)** | **Optimal.** Ample headroom for simultaneous Next.js, FastAPI, YOLO, SVM, and PyTorch CPU. Dedicated IPv4 + IPv6, EU privacy laws, hourly billing. |
| **Render.com (Starter Tier)** | 0.5 vCPU, 512 MB RAM | $7.00 / month | ~₹590 / mo | **-378 MB (DEFICIT)** | **Fatal.** Backend memory exceeds 512 MB immediately during model load. Service will crash repeatedly with `Out of Memory (OOMKilled)`. |
| **Render.com (Standard Tier)** | 1 vCPU, 2 GB RAM (Backend $25) + Frontend ($7) | $32.00 / month | ~₹2,690 / mo | +1,158 MB (56% Free) | **Overpriced.** Sufficient memory, but costs more than 5x Hetzner with zero root OS access or custom Nginx tuning. |
| **Railway.app (Pro Tier)** | 2 vCPUs, 8 GB RAM (Usage-based RAM/vCPU pricing) | ~$12.00 – $18.00 / mo | ~₹1,000 – ₹1,500 / mo | +3,100 MB | **Acceptable but Variable.** Usage-based billing can fluctuate significantly with background ML warm-up runs. |
| **AWS Lightsail (2 GB Tier)** | 1 vCPU, 2 GB RAM, 60 GB SSD, 3 TB Traffic | $10.00 / month | ~₹840 / mo | +1,158 MB (56% Free) | **Viable.** AWS ecosystem integration, predictable pricing, but provides only 1 vCPU and half the RAM of Hetzner for a higher price. |

---

## 2. Definitive Sizing Justification

The **Hetzner Cloud CX22** instance represents the clear technical and economic optimum for SILKMITRA AI:

1. **Memory Headroom & Stability:** SILKMITRA AI's total active stack requires **~795 MB RAM baseline** and **~890 MB during concurrent ML forward passes**. On a 4 GB RAM instance, the application operates comfortably utilizing only **~22% of total system memory**, leaving **~3,200 MB free** for system page caches, Linux OS buffers, and burst concurrency.
2. **Predictable Low Cost:** At **~₹520 – ₹585 per month**, Hetzner provides unmatched value for sericulture research and private testing, avoiding costly cloud vendor lock-in.
3. **Dedicated Root Control:** Full root access enables dedicated Nginx reverse proxy configuration, strict UFW firewall policies, and custom cron-driven SQLite online backup routines.

---

## 3. Staging Network & Deployment Topology

The diagram below illustrates the end-to-end network topology and request flow in the staging architecture:

```mermaid
flowchart TD
    subgraph Public_Internet["Public Internet"]
        Farmer["Farmer Browser / Mobile Client"]
    end

    subgraph Hetzner_Firewall["Hetzner Cloud Network Boundary"]
        UFW["Ubuntu UFW Firewall<br/>(Ports 22, 80, 443 Allowed)"]
    end

    subgraph Host_OS["Hetzner CX22 Host (Ubuntu 22.04 LTS)"]
        Nginx["Nginx Reverse Proxy & Ingress<br/>- Let's Encrypt TLS (HTTPS)<br/>- Centralized Rate Limiter (60r/m)<br/>- Security Headers (nosniff, DENY)<br/>- Gzip Compression"]
        
        subgraph Docker_Bridge["Docker Custom Bridge Network: silkmitra-staging-net"]
            subgraph Frontend_Container["Container: silkmitra-staging-frontend"]
                NextJS["Next.js 16 Production Server<br/>(Node 22-alpine, Non-root)<br/>Internal Port: 3000"]
            end
            
            subgraph Backend_Container["Container: silkmitra-staging-backend"]
                FastAPI["FastAPI / Uvicorn Server<br/>(Python 3.11-slim, Non-root)<br/>Internal Port: 8001"]
                
                subgraph ML_Inference["In-Memory ML Runtime"]
                    YOLO["YOLOv8 Lesion Proposal<br/>(PyTorch CPU)"]
                    SVM["SVM RBF Classifier<br/>(48-D Agronomic Features)"]
                    Reg["Yield Linear Regressor"]
                end
            end
        end

        subgraph Persistent_Storage["Docker Named Volume: silkmitra_staging_db_data"]
            DB[("SQLite 3 Database<br/>silkmitra.db (WAL Mode)")]
            Backups[("Daily Gzip Backups<br/>(7-day rotation)")]
        end
    end

    Farmer -->|HTTPS :443| UFW
    UFW --> Nginx
    Nginx -->|Proxy Pass /| NextJS
    Nginx -->|Proxy Pass /api/v1 & /health| FastAPI
    FastAPI --> ML_Inference
    FastAPI -->|Read / Write (WAL)| DB
    DB -.->|Nightly Online Snapshot| Backups
```

---

## 4. Staging Request Lifecycle

1. **Ingress & Encryption:** The farmer's browser connects over HTTPS (port 443) with TLS 1.3 certificates provisioned by Certbot / Let's Encrypt.
2. **Reverse Proxy & Defense:** Nginx intercepts the request, validates rate limits (`limit_req_zone $binary_remote_addr zone=staging_limit:10m rate=60r/m`), injects HTTP security headers, and routes traffic:
   - Web UI routes (`/`, `/diagnose`, `/guide`, etc.) $\rightarrow$ Next.js 16 container (`localhost:3000`).
   - API routes (`/api/v1/*`, `/health`, `/ready`) $\rightarrow$ FastAPI backend container (`localhost:8001`).
3. **Backend Processing & Caching:**
   - Weather queries route to Open-Meteo with an in-memory 15-minute TTL cache.
   - Foliar pathology uploads are validated via Pillow magic bytes, EXIF data is stripped, candidate lesions are isolated via YOLOv8, and fine-grained classification is executed by the 48-D SVM.
   - Diagnostic sessions are committed to the SQLite WAL database on the persistent volume.
4. **Zero Exposure:** Direct container ports (3000, 8001) and the SQLite database file are never exposed directly to the public internet; all traffic must traverse Nginx.

---

## 5. Staging Architecture Conclusion

The proposed Hetzner CX22 architecture offers complete isolation, robust memory headroom, native hardware efficiency, and maximum reliability at minimal cost, creating an ideal staging foundation.
