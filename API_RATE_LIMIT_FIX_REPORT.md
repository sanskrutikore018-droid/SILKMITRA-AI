# SILKMITRA AI — API Rate Limit Fix Report

**Objective:** Permanently resolve `HTTP 429` false blocks on legitimate farmer usage while keeping strong per-IP abuse protection active.

---

## 1. Files Modified

1. [backend/app/config.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/config.py)
2. [backend/app/main.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/main.py)
3. [backend/tests/test_rate_limiting.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/tests/test_rate_limiting.py)
4. [src/lib/api.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/api.js)
5. [src/app/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js)
6. [src/components/FarmerDashboard.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js)
7. [src/app/yield-prediction/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js)
8. [src/app/recommendations/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js)
9. [src/components/SericultureAssistant.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/SericultureAssistant.js)
10. [src/lib/localizeBackend.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/localizeBackend.js)

---

## 2. Configured Backend Rate Limits (Scoped Sliding 60s Window Per IP)

Rate limiting remains **fully enabled** on every API endpoint. Buckets are isolated by endpoint category so background UI synchronization never starves prediction, recommendation, or assistant endpoints:

| Scope Key | Matched Endpoints | Configured Limit (per minute / IP) | Env Override Variable |
| :--- | :--- | :---: | :--- |
| `rearing_capacity` | `/api/v1/rearing-capacity`, `/api/v1/yield-prediction` | `60` | `RATE_LIMIT_REARING_CAPACITY_RPM` |
| `recommendations` | `/api/v1/recommendations` | `60` | `RATE_LIMIT_RECOMMENDATIONS_RPM` |
| `assistant` | `/api/v1/assistant/chat` | `45` | `RATE_LIMIT_ASSISTANT_RPM` |
| `leaf_analysis` | `/api/v1/leaf-analysis` | `40` | `RATE_LIMIT_LEAF_ANALYSIS_RPM` |
| `climate` | `/api/v1/climate` | `90` | `RATE_LIMIT_CLIMATE_RPM` |
| `dashboard_sync` | `/api/v1/decision-support`, `/api/v1/farmer/history*`, `/api/v1/knowledge*` | `120` | `RATE_LIMIT_DASHBOARD_SYNC_RPM` |
| `default` | Any other non-exempt endpoint | `60` | `RATE_LIMIT_PER_MINUTE` |

- Exempt routes: `OPTIONS` CORS preflight, `/health`, `/ready`, `/docs`, `/redoc`, `/openapi.json`, `/`.
- Rate headers returned on every response (`expose_headers` enabled in CORS): `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Scope`, and dynamic `Retry-After` (in seconds until oldest active window slot expires) + JSON `retry_after_seconds` on HTTP `429`.

---

## 3. Frontend Protections Implemented

1. **In-flight single-flight deduplication** (`inflightRequests`) preventing duplicate simultaneous identical GET/POST requests during React Strict Mode dev mounts.
2. **Synchronous `useRef` submission guards** on `page.js`, `yield-prediction/page.js`, `recommendations/page.js`, and `SericultureAssistant.js` blocking double-clicks cleanly alongside `disabled` button states.
3. **`Promise.all` concurrent prediction + recommendation fetch** on `page.js` eliminating sequential state updates and cutting `POST /api/v1/decision-support` calls in half per click.
4. **Debounced (`150ms`) + `AbortController` + signature-deduplicated `FarmerDashboard`** synthesis and history logging.
5. **Client-side `Retry-After` cooldown map** (`rateLimitCooldowns`) respecting HTTP `429` reset windows instead of re-sending blocked requests, with localized HI/KN/MR rate-limit messaging in `localizeBackend.js`.
