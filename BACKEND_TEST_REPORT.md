# SILKMITRA AI — BACKEND TEST REPORT

**Test Date:** 2026-12-10  
**Runtime:** Python `3.14.6`, FastAPI, Uvicorn ASGI (`http://127.0.0.1:8001`)  
**Suite:** `C:\Program Files\Python314\python.exe -m pytest backend/tests -v`

---

## 1. Python Compilation & Automated Suite Summary

- **Python Bytecode Compilation (`python -m compileall -q backend/app`):** **`exit code 0`** (0 syntax/import errors).
- **Pytest Full Execution:** **`49 passed, 0 failed, 0 skipped in 27.76s`** (`exit code 0`, `319` library deprecation warnings — notably FastAPI `@app.on_event` & NumPy 2.5 `joblib` array shape notice; zero Pillow `getdata` warnings).

### Breakdown by Test File (`10` Modules)
| Test Module | Scope Covered | Result |
| :--- | :--- | :---: |
| `test_health.py` | `/health` system readiness & service metadata | **PASSED** (`1/1`) |
| `test_image_upload.py` | Valid JPEG/PNG uploads, YOLOv8n ROI + 48-D SVM inference, `/disease-detection` alias, unsupported `.txt`, corrupt bytes, oversized image | **PASSED** (`7/7`) |
| `test_climate.py` | Optimal/challenging suitability logic, `/api/v1/climate`, TTL caching, CSB district fallback (`Anantapur`) | **PASSED** (`5/5`) |
| `test_rearing_capacity.py` | User-defined formula Cases A–F (`50000`, `25000`, `52272`), `/rearing-capacity` / `/yield-prediction` / `/recommendations` parity, breed independence, invalid inputs, top-level flags (`is_ml_trained=False`, `is_scientifically_validated=False`) | **PASSED** (`10/10`) |
| `test_recommendations.py` | Missing leaf input handling, leaf-limited/space-limited bottlenecks, climate advisory | **PASSED** (`4/4`) |
| `test_yield_prediction.py` | Valid backward-compatible route, missing space rejection, negative input HTTP 422 rejection | **PASSED** (`3/3`) |
| `test_assistant_and_decision.py` | Multilingual assistant responses (`en`/`hi`/`kn`/`mr`), unknown fallback, optimal/disease/stress decision arbitration, session comparison | **PASSED** (`7/7`) |
| `test_knowledge_and_history.py` | Knowledge topics search/category/404, SQLite farmer history save & fetch | **PASSED** (`6/6`) |
| `test_data_collection.py` | Farmer sample ingestion with EXIF stripping, status filtering, expert verification workflow | **PASSED** (`3/3`) |
| `test_rate_limiting.py` | Endpoint bucket isolation, sliding window headers (`X-RateLimit-*`, `Retry-After`, HTTP `429`) | **PASSED** (`3/3`) |

---

## 2. Live Uvicorn Runtime Verification
- **`GET /health`**, **`GET /ready`**, **`GET /docs`**, **`GET /api/v1/knowledge`**, **`GET /api/v1/farmer/history?limit=5`**: all HTTP **`200`**.
- **Direct `POST /api/v1/leaf-analysis` (`SMPL_03ebfe9e15.jpg`):** HTTP **`200`** (`Uncertain / Inconclusive`, `2` YOLO candidate ROI boxes).
- **Direct invalid upload (`bad.txt`):** Rejected cleanly with HTTP **`400`**.
- **Backend Server Logs (`task-10547`):** Clean `200 OK` responses across all tested APIs; **0** unhandled Python exceptions or `500` errors.
