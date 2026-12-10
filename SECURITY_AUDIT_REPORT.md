# SILKMITRA AI — SECURITY AUDIT REPORT

**Audit Date:** 2026-12-10  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Framework Stack:** Next.js `16.4.6` (`react@19.3.1`), FastAPI + Pydantic v2 + Pillow + SQLite WAL

---

## 1. Security Controls Verified

| Control Domain | Verified Implementation | Status |
| :--- | :--- | :---: |
| **Secrets & Git Hygiene** | `git ls-files` verified **0** `.env` / secret files committed (only `.env.example`, `.env.production.example`, `backend/.env.example`, `backend/.env.production.example` tracked). `.gitignore` excludes `.env`, `.env.local`, `.env.*.local`, `backend/.env`, `*.env`. | **PASSED** |
| **Next.js Security Headers** | `next.config.mjs` sets `poweredByHeader: false`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`. | **PASSED** |
| **Backend HTTP Security Headers** | `main.py` middleware injects `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`, `Referrer-Policy`, and HSTS when `APP_ENV == "production"`. | **PASSED** |
| **CORS Restrictions** | Environment-aware allowlist (`main.py`): production restricts origins to `settings.cors_origins`, credentials allowed with explicit `["GET", "POST", "OPTIONS"]` methods; dev restricts regex to localhost / RFC1918 LAN / preview domains. | **PASSED** |
| **File Upload Validation & Privacy** | Frontend enforces 5 MB + JPEG/PNG/WebP check before upload (`validateLeafImageFile`). Backend (`image_service.py`) enforces 15 MB limit (`HTTP 413`), non-empty (`HTTP 400`), `Image.verify()`, format check (`HTTP 415`), minimum dimensions `30×30` (`HTTP 400`). `data_collection_service.py` strips EXIF GPS/camera metadata by pasting RGB pixels onto a fresh `Image`. | **PASSED** |
| **Error Exposure & Stack Traces** | Global `@app.exception_handler(HTTPException)` and `@app.exception_handler(Exception)` log server-side and return generic `{detail, error: true}` JSON without tracebacks. | **PASSED** |
| **Endpoint Rate Limiting** | Scoped sliding-window rate limiter prevents API abuse while isolating background dashboard sync (`120 rpm`) from user queries. | **PASSED** |
| **Expert Verification Auth** | `/api/v1/expert/verify-sample` requires `X-Expert-Token` matching `settings.expert_secret_key` when `APP_ENV == "production"` (`HTTP 401` otherwise). | **PASSED** |

---

## 2. Production Security Prerequisites Before Public Go-Live
1. Set `APP_ENV=production` and `ENABLE_DOCS=false` on the production FastAPI host.
2. Replace default `EXPERT_SECRET_KEY` (`silkmitra_expert_dev_key`) with a high-entropy secret token in production environment variables.
3. Configure `CORS_ORIGINS` strictly to your HTTPS origin (`https://your-domain.com`) and terminate TLS via Nginx/cloud reverse proxy (removing plain HTTP localhost exposure).
4. Schedule automated backups for `backend/app/data/silkmitra.db` (`backend/app/scripts/backup_restore.py`).
