# SILKMITRA AI — STAGING DEPLOYMENT TEST PLAN
**Intelligent Sericulture Companion System**
*Pre-Launch Verification Protocol for Staging & User Acceptance Testing (UAT)*

**Audit Date:** November 29, 2026  
**Auditor:** Quality Assurance Lead & Staging Validation Specialist  
**Target Environment:** Staging URL (`https://staging.silkmitra.com` / `https://api-staging.silkmitra.com`)  

---

## 1. Objective & Scope

Before routing live farmer or institutional traffic to SILKMITRA AI, the application must pass this rigorous Staging Test Plan. Staging replicates the exact production configuration (HTTPS, domain-based CORS, active rate limiting, SQLite WAL persistence, and Next.js static production build).

---

## 2. Staging Test Matrix

| Test Suite | Test Case Description | Method / Tool | Pass Criteria | Responsible Role |
|---|---|---|---|:---:|
| **1. DNS & TLS** | HTTPS Certificate Validity & HSTS | `curl -Iv`, SSLLabs | Grade A on SSLLabs; valid Let's Encrypt certificate | DevOps |
| **2. Health API** | Backend service health and model availability | `GET /health` | HTTP 200; all 5 services report "Operational" or "Available" | Backend QA |
| **3. CORS Strictness** | Unauthorized origin preflight rejection | `curl -H "Origin: http://evil.com" -I` | Access-Control-Allow-Origin header NOT returned | SecOps |
| **4. Rate Limiter** | Throttling burst abuse | Apache Benchmark (`ab -n 100 -c 10`) | HTTP 429 triggered with `Retry-After: 60` after 60 requests | SecOps |
| **5. Leaf Analysis** | Real field image upload & 2-stage inference | Automated Playwright browser | Stage 1 YOLO proposals + Stage 2 SVM diagnosis in < 2.0s | ML QA |
| **6. Microclimate** | Weather sync & low-humidity warnings | Select Anantapur district | 54% RH desiccation alert rendered with microclimate disclaimer | Agronomy QA |
| **7. Yield & Rearing** | CSB DFL capacity calculation | Input 1,150 kg foliage | 100 DFLs recommended, 4% chawki breakdown, limiting bottleneck | Agronomy QA |
| **8. Bilingual Assistant**| Sericulture Q&A in Kannada and Hindi | Submit queries via chat UI | Returns CSRTI-compliant guidance; redirects off-domain | Localization QA |
| **9. Database Persistence**| Session recording in SQLite | Complete analysis; reload history | Session appears in History tab; survives server restart | Database QA |
| **10. Mobile Responsiveness**| Layout reflow on physical mobile devices | Physical Android & iPhone testing | 0px horizontal overflow; camera capture working smoothly | Frontend QA |

---

## 3. Execution Checklist for Staging Launch

### Phase A: Infrastructure Verification (Pre-Traffic)
- [ ] Staging VM provisioned with 4 GB RAM and 2 vCPUs.
- [ ] Ports 80 and 443 active in cloud firewall; port 8001 blocked from public internet.
- [ ] Let's Encrypt SSL active on both `staging.silkmitra.com` and `api-staging.silkmitra.com`.
- [ ] Nginx reverse proxy properly routes traffic to ports 3000 and 8001.

### Phase B: Smoke Test (Automated Verification)
Execute the automated test harness against staging:
```powershell
python scratch/test_api_integration.py --base-url https://api-staging.silkmitra.com
node scratch/phase3_master_e2e_test.cjs --base-url https://staging.silkmitra.com
```

### Phase C: User Acceptance Testing (UAT)
- [ ] 3 practicing sericulture farmers or extension officers test image uploads in Kannada and Marathi.
- [ ] Verify that camera file capture on Android smartphones successfully attaches leaf photos.
- [ ] Confirm that low-humidity advice matches local CSRTI Mysore regional practices.

---

## 4. Rollback Plan

If staging testing encounters unexpected regression:
1. Revert to previous Git commit using `git checkout <previous_commit_tag>`.
2. Restore database from safety backup using `restore_database()`.
3. Restart systemd services: `sudo systemctl restart silkmitra-backend silkmitra-frontend`.
4. Staging rollback SLA: **under 3 minutes**.
