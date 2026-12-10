# SILKMITRA AI — API & INTEGRATION AUDIT REPORT

**Frontend Base URL:** `http://localhost:3000` (configured `NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8001`)  
**Backend Base URL:** `http://127.0.0.1:8001`  
**Central Client:** [`src/lib/api.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/api.js)

---

## 1. Frontend-to-Backend Endpoint Mapping

| Frontend Function (`src/lib/api.js`) | Method & Path | Request Payload / Query | Backend Handler (`main.py`) | Status |
| :--- | :--- | :--- | :--- | :---: |
| `checkBackendHealth` | `GET /health` | None (3s timeout) | `health_check()` | **Verified** |
| `uploadAndAnalyzeLeaf` | `POST /api/v1/leaf-analysis` | `multipart/form-data` (`file`) | `analyze_leaf()` | **Verified** |
| `fetchClimateData` | `GET /api/v1/climate` | `?location=` or `?lat=&lon=` | `get_climate()` | **Verified** |
| `fetchRearingCapacity` | `POST /api/v1/rearing-capacity` | `RearingCapacityRequest` JSON | `predict_capacity()` | **Verified** |
| `fetchYieldPrediction` *(alias)* | `POST /api/v1/rearing-capacity` | `RearingCapacityRequest` JSON | `predict_capacity()` / `predict_yield()` | **Verified** |
| `fetchRecommendations` | `POST /api/v1/recommendations` | `RecommendationRequest` JSON | `get_recommendation()` | **Verified** |
| `fetchIntegratedDecision` | `POST /api/v1/decision-support` | `DecisionEngineRequest` JSON | `generate_integrated_decision()` | **Verified** |
| `recordFarmerHistory` | `POST /api/v1/farmer/history` | `FormData` (`session_type`, JSON strings) | `record_farmer_session()` | **Verified** |
| `fetchFarmerHistory` | `GET /api/v1/farmer/history` | `?limit=&session_type=` | `get_farmer_history()` | **Verified** |
| `compareFarmerSessions` | `GET /api/v1/farmer/history/compare` | `?session_1=&session_2=` | `compare_farmer_sessions()` | **Verified** |
| `askAssistant` | `POST /api/v1/assistant/chat` | `{message, language, farm_context}` | `chat_with_assistant()` | **Verified** |
| `fetchKnowledgeTopics` | `GET /api/v1/knowledge` | `?category=&search=` | `get_knowledge_topics()` | **Verified** |
| `submitFieldSample` | `POST /api/v1/farmer/collect-sample` | `FormData` | `collect_sample()` | **Verified** |

*(Also exposed on backend: `GET /`, `GET /ready`, `GET /docs`, `POST /api/v1/disease-detection` alias, `GET /api/v1/farmer/samples`, `POST /api/v1/expert/verify-sample`, `GET /api/v1/knowledge/{topic_id}`.)*

---

## 2. Client Resilience & Integration Controls Verified
- **Single-Flight Request Deduplication:** `executeApiJson` deduplicates identical concurrent non-aborted in-flight requests (`inflightRequests` Map).
- **429 Cooldown Respect:** Respects server `Retry-After` headers and `retry_after_seconds` per rate-limit scope without automatic retry storms.
- **Timeout & Abort Handling:** `fetchWithTimeout` uses `AbortController` (`8s–15s` per operation) with clean external `AbortSignal` cleanup.
- **Homepage Duplicate Call Eliminated:** Previously `page.js` fired both `/rearing-capacity` and `/recommendations` per prediction click. Now 1 prediction click sends strictly **1** `POST /api/v1/rearing-capacity` request.
- **Formula Contract Consistency:** `/api/v1/rearing-capacity`, `/api/v1/yield-prediction`, and `/api/v1/recommendations` all expose identical `recommended_silkworm_count`, `leaf_limited_capacity`, `space_limited_capacity`, `limiting_factor`, `calculation_explanation`, `is_scientifically_validated: false`, and `is_ml_trained: false`.
