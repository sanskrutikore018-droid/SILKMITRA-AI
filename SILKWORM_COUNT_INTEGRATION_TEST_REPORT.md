# SILKMITRA AI — Silkworm Count Integration Test Report

**Live Servers Tested:**
- Frontend: `http://localhost:3000` (Next.js 16)
- Backend: `http://127.0.0.1:8001` (FastAPI)

---

## 1. Backend Verification (`pytest backend/tests -v`)

- **Run (`task-9800`):** **`47 / 47` passed** in `21.92s` (`0` failures, `0` skipped).
- Verified integer `recommended_silkworm_count`, `leaf_limited_capacity`, `space_limited_capacity`, `limiting_factor`, `breed_used`, and `calculation_explanation` across `/api/v1/rearing-capacity`, `/api/v1/yield-prediction`, and `/api/v1/recommendations`, plus `422` rejection for zero/negative/oversized/missing/unsupported-breed inputs and scoped rate limiting.

---

## 2. Live Frontend-to-Backend Playwright Verification (`verify_silkworm_count_e2e.mjs` / `task-9815`)

- **Run:** **`15 / 15` assertions passed**, `0` API `>=400` errors, `0` app console errors.
- **Verified Behaviors:**
  1. Screenshot inputs (`1150 kg`, `450 sq ft`, `Crossbreed (PM x CSR2)`) -> backend returned integer `recommended_silkworm_count: 45000` on both `/api/v1/rearing-capacity` and `/api/v1/recommendations`; UI prominently displayed `RECOMMENDED NUMBER OF SILKWORMS` -> **`45,000`** -> `SILKWORMS` on `#yield-prediction-result`, `#recommendations-result`, `#dashboard`, and `/recommendations` (no DFL main headline).
  2. Leaf-limited (`690 kg`, `600 sq ft`) -> **`27,000`** (`Mulberry Leaf Availability`).
  3. Space-limited (`2300 kg`, `225 sq ft`) -> **`22,500`** (`Rearing Bed Floor Space`).
  4. Breed change (`1150 kg`, `450 sq ft`, `Bivoltine (FC1 x FC2)`) -> **`38,333`**.
  5. Invalid input (`0 kg`) after valid result -> cleared stale `#yield-prediction-result` and `#recommendations-result` (`stale=0/0`) and displayed validation alert.
  6. Multilingual switching (`हिंदी`, `ಕನ್ನಡ`, `मराठी`, `English`) + mobile (`375×812`) zero horizontal overflow on `/`, `/yield-prediction`, and `/recommendations`.
