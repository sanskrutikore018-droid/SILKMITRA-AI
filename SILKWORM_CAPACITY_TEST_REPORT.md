# SILKWORM CAPACITY TEST REPORT

## 1. Automated Backend Pytest Results

Executed `C:\Program Files\Python314\python.exe -m pytest backend/tests -v` across the full backend suite:
- **Result:** **49 passed, 0 failed** (in `17.23s`).
- Covered test modules:
  - [`test_rearing_capacity.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/tests/test_rearing_capacity.py): Verified Cases **Test A–F**, HTTP endpoint parity across `/api/v1/rearing-capacity`, `/api/v1/yield-prediction`, and `/api/v1/recommendations`, breed-independence (`52272` across breeds), schema boundary rejection, and legacy farmer history preservation.
  - [`test_yield_prediction.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/tests/test_yield_prediction.py): Verified valid `/api/v1/yield-prediction` responses, rejection of missing rearing space, and HTTP `422` for negative leaf quantity.
  - [`test_recommendations.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/tests/test_recommendations.py): Verified leaf-limited, space-limited, missing-leaf error handling, and thermal advisory behavior without overriding formula counts.
  - Existing regression suites: `test_assistant_and_decision.py`, `test_climate.py`, `test_data_collection.py`, `test_health.py`, `test_image_upload.py`, `test_knowledge_and_history.py`, and `test_rate_limiting.py` all passed.

---

## 2. User-Defined Formula Verification Matrix (Tests A–F)

| Case | Mulberry Leaf (kg) | Shed Area (sq ft) | Leaf-Supported Capacity | Space-Supported Capacity | Expected Worms | Backend API Result | Playwright Live UI Result | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Test A** | 1,100 | 400 | 50,000 | 50,000 | **50,000** | `50000` | `50,000 SILKWORMS` | **PASS** |
| **Test B** | 2,200 | 400 | 100,000 | 50,000 | **50,000** | `50000` | `50,000 SILKWORMS` | **PASS** |
| **Test C** | 1,100 | 800 | 50,000 | 100,000 | **50,000** | `50000` | `50,000 SILKWORMS` | **PASS** |
| **Test D** | 550 | 400 | 25,000 | 50,000 | **25,000** | `25000` | `25,000 SILKWORMS` | **PASS** |
| **Test E** | 1,150 | 450 | 52,272 | 56,250 | **52,272** | `52272` | `52,272 SILKWORMS` | **PASS** |
| **Test F** | 20,000 | 400 | 909,090 | 50,000 | **50,000** | `50000` | `50,000 SILKWORMS` | **PASS** |

---

## 3. Full-Stack Playwright End-to-End Verification

Executed [`verify_user_formula_e2e.mjs`](file:///C:/Users/Sanskruti%20kore/.gemini/antigravity/brain/c7c8a75f-2a53-42fb-a6ed-dfe92bf2c657/scratch/verify_user_formula_e2e.mjs) against live Next.js (`http://localhost:3000`) and FastAPI (`http://127.0.0.1:8001`):
- **HTTP Endpoint Parity:** Confirmed `/api/v1/rearing-capacity` and `/api/v1/recommendations` match across Tests A–F with `recommended_capacity_dfls === null`.
- **UI Rendering & Formula Parity (`/yield-prediction`):** Verified Tests A–F in browser; confirmed `MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)` displays and `TECHNICAL DFL REFERENCE` / `kg / DFL` norms are absent.
- **Breed Independence:** Tested `Bivoltine (FC1 x FC2)` at `1150 kg` / `450 sq ft` -> `52,272 SILKWORMS` (matching `Crossbreed (PM x CSR2)`).
- **4-Language Parity & UI Switching:** Checked Node translation audit (`en`, `hi`, `kn`, `mr` all `595` keys, `0` missing, `0` extra) and verified live UI switching across `हिंदी`, `ಕನ್ನಡ`, `मराठी`, and `English` on `/yield-prediction`.
- **Invalid Input & Stale Clearing:** Entered `0` kg mulberry leaf on `/yield-prediction` -> alert rendered and stale `recommended-silkworms-value` cleared from DOM.
- **Secondary Routes (`/recommendations` & `/`):**
  - `/recommendations` with `1150 kg`, `450 sq ft` -> `52,272 SILKWORMS` (`MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)` shown, no `TECHNICAL DFL REFERENCE`).
  - Home `/` with Test F (`20000 kg`, `400 sq ft`) -> `50,000 SILKWORMS`.
- **Responsive Layout & Runtime Cleanliness:** Zero horizontal overflow at `1280×800` desktop and `375×812` mobile viewports; zero console errors and zero `>= 400` API errors during valid flows.
