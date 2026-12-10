# SILKMITRA AI — Production Security Checklist

**System:** SILKMITRA AI  
**Document Version:** 2.0 (Security Verified)  
**Security Lead:** Senior Cybersecurity & Cloud Defense Architect  
**Review Date:** November 2026  

---

## 1. Security Architecture & Threat Model Overview

SILKMITRA AI handles agricultural telemetry, foliar imagery, and farmer operational data. The threat model focuses on:
- **Preventing Denial of Service (DoS):** Heavy computer vision and deep learning inference (OpenCV, YOLOv8) are CPU-intensive. Image upload sizes and decompression bombs must be bounded.
- **Data Integrity & Confidentiality:** Farmer rearing sessions and field records must be safely persisted without SQL injection, unauthorized tampering, or data loss.
- **Agronomic Safety & Liability:** Recommendations must not issue hazardous pesticide chemical dosages or unsafe silkworm feeding instructions.
- **Access Control:** Public self-service features remain open, while administrative curation endpoints require cryptographic token validation.

---

## 2. Pre-Deployment Security Audit Checklist

| Item | Security Domain | Requirement | Verification Method | Status |
| :--- | :--- | :--- | :--- | :--- |
| **SEC-01** | **Git Hygiene** | No API keys, passwords, or tokens committed in source control. | Audited `.env.example`, `config.py`, and repo git history. Zero secrets found. | **VERIFIED PASS** |
| **SEC-02** | **CORS Policy** | Disallow wildcard `*` origins; restrict to trusted domains and Vercel preview regex. | Tested in `backend/app/main.py`. Localhost and `*.vercel.app` allowed; arbitrary origins blocked. | **VERIFIED PASS** |
| **SEC-03** | **Admin Auth** | `/api/v1/expert/verify-sample` requires valid `X-Expert-Token` header. | Unauthenticated request rejected with HTTP 401 Unauthorized. | **VERIFIED PASS** |
| **SEC-04** | **Payload Limiting**| Reject uploads exceeding 10 MB to prevent memory exhaustion DoS. | Enforced in Nginx reverse proxy (`client_max_body_size 10M`) and FastAPI buffer validation. | **VERIFIED PASS** |
| **SEC-05** | **Image Bomb Guard**| Guard against decompression bombs and corrupted image streams. | OpenCV/Pillow validates image headers before full rasterization in RAM; corrupted bytes return 400. | **VERIFIED PASS** |
| **SEC-06** | **SQL Injection** | Zero dynamic string formatting or interpolation in SQL statements. | `backend/app/db.py` uses 100% parameterized queries (`?` placeholders). | **VERIFIED PASS** |
| **SEC-07** | **Database Concurrency** | SQLite WAL mode enabled to prevent database locking during concurrent writes. | `PRAGMA journal_mode=WAL` and `busy_timeout=5000` configured on boot. | **VERIFIED PASS** |
| **SEC-08** | **Agronomic Safety** | Zero unverified chemical dosages; mandatory SEO consultation warnings. | Decision engine output scrubbed; explicitly includes advisory disclaimers. | **VERIFIED PASS** |
| **SEC-09** | **Error Sanitization** | Production error responses must not leak stack traces or internal server paths. | FastAPI global exception handlers mask internal traces when `ENVIRONMENT=production`. | **VERIFIED PASS** |
| **SEC-10** | **SSL / TLS Policy** | TLS 1.2 & 1.3 enforced; automatic HTTP to HTTPS 301 redirection. | Configured in Nginx reverse proxy / Vercel Edge configuration. | **VERIFIED PASS** |

---

## 3. Deep-Dive Security Verification Procedures

### 3.1 Verification of Admin Endpoint Protection (SEC-03)
Execute the following curl test against the running backend:
```bash
# Test 1: Unauthenticated request (Expected: 401 Unauthorized)
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://127.0.0.1:8001/api/v1/expert/verify-sample \
  -H "Content-Type: application/json" \
  -d '{"sample_id": "test", "verified_label": "Healthy", "expert_id": "auditor"}'
# Output: 401

# Test 2: Invalid Token request (Expected: 401 Unauthorized)
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://127.0.0.1:8001/api/v1/expert/verify-sample \
  -H "Content-Type: application/json" \
  -H "X-Expert-Token: wrong-token" \
  -d '{"sample_id": "test", "verified_label": "Healthy", "expert_id": "auditor"}'
# Output: 401
```

### 3.2 Verification of Image Upload Sanitization (SEC-04 & SEC-05)
- All uploaded files are received as `UploadFile` streams.
- The backend checks MIME type against allowed types: `image/jpeg`, `image/png`, `image/webp`.
- The bytes are decoded in-memory via `np.frombuffer()` and `cv2.imdecode()`.
- If decoding returns `None` (corrupted stream or non-image payload), the request is aborted immediately with `HTTP 400 Bad Request: Invalid or unreadable image file`.
- **Zero uninspected files are ever saved directly to disk executable paths.**

### 3.3 Agricultural Advisory Safety Verification (SEC-08)
- In compliance with Central Silk Board (CSB) and Central Sericultural Research and Training Institute (CSRTI) safety guidelines:
  1. SILKMITRA AI **does not** prescribe chemical pesticide dosages or chemical treatment schedules.
  2. All disease recommendations state:
     > *"Before applying any chemical formulation or fungicidal spray, consult your local Sericulture Extension Officer (SEO) to confirm the authorized waiting period before feeding leaves to silkworms."*
  3. Yield estimates are explicitly labeled as **CSB benchmark-informed approximations** and vary by local microclimate, mulberry leaf moisture, and rearing bed hygiene.

---

## 4. Production Security Headers Reference (Nginx)

When deploying with Nginx, enforce the following headers in your `server` block:

```nginx
# Prevent MIME type sniffing
add_header X-Content-Type-Options "nosniff" always;

# Prevent clickjacking in iframes
add_header X-Frame-Options "SAMEORIGIN" always;

# Enable browser cross-site scripting filter
add_header X-XSS-Protection "1; mode=block" always;

# Control referrer information passed in requests
add_header Referrer-Policy "strict-origin-when-cross-origin" always;

# Enforce HTTPS Strict Transport Security (HSTS)
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;

# Restrict permissions policy
add_header Permissions-Policy "camera=(self), geolocation=(self), microphone=()" always;
```

---

## 5. Security Incident Response Protocol

1. **Suspected Token Compromise:**
   Immediately rotate `EXPERT_TOKEN` in the production environment settings and restart the backend worker processes (`systemctl restart silkmitra-backend`).
2. **Denial of Service / CPU Spikes:**
   Inspect Nginx access logs (`/var/log/nginx/access.log`). Enforce IP rate limiting with `limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;`.
3. **Database Corruption / Accidental Deletion:**
   Restore the latest automated daily backup from `backend/app/data/backups/silkmitra_*.db`. SQLite WAL mode prevents corruption during sudden server crashes.
