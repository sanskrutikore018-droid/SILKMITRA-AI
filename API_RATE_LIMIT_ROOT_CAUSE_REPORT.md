# SILKMITRA AI — API Rate Limit Root Cause Report

**Error Observed:** `"Too many requests. Please wait before submitting more queries."` (`HTTP 429 Too Many Requests`)  
**Reported Call Site:** `fetchRecommendations` ([api.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/api.js)) called from `handlePredictYieldOnly` ([page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js))  
**Logged Backend Warning (`task-9581.log` lines 352–355):**  
`WARNING silkmitra-backend: Rate limit exceeded (60 rpm) for IP: 127.0.0.1 on path: /api/v1/recommendations`

---

## 1. Root Cause Summary (Dual-Layer Cause)

The HTTP `429` error resulted from the interaction of **two verified architectural issues**:

### A. Single Shared Global Per-IP Rate-Limit Bucket (`backend/app/main.py`)
- Previously, `InMemoryRateLimiter` enforced **one shared sliding window of `60` requests per minute per IP (`127.0.0.1`) across every non-exempt API endpoint combined** (`rearing-capacity`, `recommendations`, `decision-support`, `farmer/history`, `climate`, `leaf-analysis`, `assistant/chat`, `knowledge`).
- Because multiple browser tabs and all background/UI sync calls (`decision-support`, `farmer/history`, `climate`) shared the same `127.0.0.1` `60 rpm` pool, rapid page navigation + repeated prediction runs hit request #61 inside 60 seconds and rejected legitimate calls to `/api/v1/recommendations` and `/api/v1/decision-support`.

### B. Frontend Request Amplification & Unbatched Cascading Effects
- **Sequential State Updates Triggering Duplicate Dashboard Sync ([page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js) + [FarmerDashboard.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js)):**
  - `handlePredictYieldOnly()` previously `await`ed `fetchRearingCapacity()`, updated `setYieldResult()`, and *then* `await`ed `fetchRecommendations()`, updating `setRecommendationResult()`.
  - Each state setter fired `FarmerDashboard`'s `useEffect([leafResult, climateResult, recommendationResult, yieldResult])` independently, sending **two** `POST /api/v1/decision-support` calls + `POST /api/v1/farmer/history` for a single click (**5–6 backend requests per user click**, verified directly in `task-9581.log` lines 295–350).
- **React 19 Strict Mode Unaborted Double-Mount (`reactStrictMode: true` in `next.config.mjs`):**
  - Mount `useEffect` hooks in `FarmerDashboard.js`, `page.js`, `yield-prediction/page.js`, and `recommendations/page.js` fired network requests without `AbortController` cleanup or single-flight request deduplication, doubling mount traffic during development.
- **Missing Synchronous Re-Entrancy Lock & `429` Cooldown Handling:**
  - Rapid clicks before React re-rendered `disabled` could invoke overlapping `handlePredictYieldOnly` / `handleFetchRecommendations` / `handlePredict` calls, and `api.js` neither read `Retry-After` headers nor cooled down an already rate-limited scope.
