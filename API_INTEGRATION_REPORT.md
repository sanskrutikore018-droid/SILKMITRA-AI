# SILKMITRA AI — API INTEGRATION REPORT

**Report Date:** 2026-12-10  
**Frontend Base URL:** `http://localhost:3000` (`NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8001` via `.env.local`)  
**Backend Base URL:** `http://127.0.0.1:8001` (`OpenAPI 3.1.0` at `/docs` & `/redoc`)

---

## 1. Frontend-to-Backend Contract Matrix (`src/lib/api.js` <-> `backend/app/main.py`)

| Client Method | Endpoint & HTTP Method | Schema / Input Contract | Backend Handler & Status |
| :--- | :--- | :--- | :--- |
| `checkBackendHealth` | `GET /health` | None (`3s` timeout; dev multi-port probe disabled in `production` / HTTPS) | `health_check()` -> **HTTP `200`** |
| *(Backend Probe)* | `GET /ready` | Verifies SQLite `SELECT 1` + SVM & YOLOv8n loaded | `readiness_check()` -> **HTTP `200`** |
| `uploadAndAnalyzeLeaf` | `POST /api/v1/leaf-analysis` | `multipart/form-data` (`file`: JPEG/PNG/WebP; `5 MB` UI cap, `15 MB` server cap) | `analyze_leaf()` -> **HTTP `200`** (invalid `.txt`: **`400`**) |
| `fetchClimateData` | `GET /api/v1/climate` | `?location=` or `?lat=&lon=` | `get_climate()` -> **HTTP `200`** |
| `fetchRearingCapacity` / `fetchYieldPrediction` | `POST /api/v1/rearing-capacity` (`POST /api/v1/yield-prediction`) | `RearingCapacityRequest` (`mulberry_leaf_quantity_kg`, `rearing_space_sqft`, `silkworm_breed`, optional climate/freshness) | `predict_capacity()` -> **HTTP `200`** (`recommended_silkworm_count`, `leaf_limited_capacity`, `space_limited_capacity`, `limiting_factor`, `is_scientifically_validated: false`, `is_ml_trained: false`) |
| `fetchRecommendations` | `POST /api/v1/recommendations` | `RecommendationRequest` | `get_recommendation()` -> **HTTP `200`** (delegates strictly to centralized worm formula) |
| `fetchIntegratedDecision` | `POST /api/v1/decision-support` | `DecisionEngineRequest` (`leaf_analysis`, `climate_data`, `rearing_capacity`, `yield_prediction`, `farm_params`) | `generate_integrated_decision()` -> **HTTP `200`** |
| `askAssistant` | `POST /api/v1/assistant/chat` | `AssistantChatRequest` (`message`, `language`, `farm_context`) | `chat_with_assistant()` -> **HTTP `200`** |
| `fetchKnowledgeTopics` | `GET /api/v1/knowledge` | `?category=&search=` | `get_knowledge_topics()` -> **HTTP `200`** |
| `recordFarmerHistory` / `fetchFarmerHistory` | `POST`/`GET /api/v1/farmer/history` | `FormData` / `?limit=&session_type=` | `record_farmer_session()` / `get_farmer_history()` -> **HTTP `200`** |
| `compareFarmerSessions` | `GET /api/v1/farmer/history/compare` | `?session_1=&session_2=` | `compare_farmer_sessions()` -> **HTTP `200`** (or `404`) |
| `submitFieldSample` | `POST /api/v1/farmer/collect-sample` | `multipart/form-data` (photo + metadata; EXIF stripped server-side) | `collect_sample()` -> **HTTP `200`** |

---

## 2. Resilience, Rate Limiting & Error Contracts
- **Client Single-Flight Deduplication:** `executeApiJson` deduplicates identical concurrent non-aborted in-flight requests (`inflightRequests`). Verified via Playwright double-click (`1` capacity POST fired).
- **Scoped Server Rate Limiter (`main.py`):** Per `(client_ip, scope)` sliding-window buckets (`rearing_capacity: 60 rpm`, `recommendations: 60 rpm`, `assistant: 45 rpm`, `leaf_analysis: 40 rpm`, `climate: 90 rpm`, `dashboard_sync: 120 rpm`, `default: 60 rpm`); returns `Retry-After` and `X-RateLimit-*` headers and `HTTP 429` without automatic client retry loops.
- **Structured Exceptions:** Global FastAPI exception handlers return `{detail, error: true}` JSON without exposing stack traces.
