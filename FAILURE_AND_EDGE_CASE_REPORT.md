# SILKMITRA AI — FAILURE AND EDGE-CASE REPORT
**Intelligent Sericulture Companion System**
*Robustness, Input Boundaries, Error Recovery, and Negative Testing*

**Audit Execution Date:** November 29, 2026  
**Auditor:** Application Security & Reliability Engineer  
**Scope:** Edge cases across file uploads, numerical inputs, network disruptions, API degradation, and off-domain prompts.  

---

## 1. Executive Summary

Production-grade applications must handle negative inputs, malformed files, network disruptions, and out-of-boundary queries gracefully without crashing the server, hanging the client UI, or displaying confusing stack traces.

In Phase 3 testing, SILKMITRA AI was subjected to 10 rigorous failure and edge-case scenarios spanning file input integrity, boundary values, weather API downtime, and prompt injection/off-domain safety boundaries.

**Overall Result: 10 out of 10 Edge Cases PASSED with clean, user-friendly recovery.**

---

## 2. Edge Case Matrix & Empirical Observations

| # | Edge Case Description | Test Procedure | Expected System Behavior | Actual System Behavior | Status |
|:---:|---|---|---|---|:---:|
| 1 | **Non-Image File Upload** | Uploaded plain text file `dummy.txt` disguised as leaf input | Reject file at client and backend, display format warning | Client prevented submission; displayed "Unsupported file format. Please upload a JPEG, PNG, or WebP photo." | **PASS** |
| 2 | **Oversized Image File** | Injected file with size > 15 MB into upload endpoint | Reject with HTTP 400 or 413, protect server memory | FastAPI endpoint returned HTTP 400 "File exceeds 15 MB limit." Server memory unaffected. | **PASS** |
| 3 | **Corrupted Image Bytes** | Injected random binary bytes with `.jpg` file extension | Pillow verification must catch corruption and reject | Backend `Image.open(io.BytesIO(contents)).verify()` caught syntax error; returned HTTP 400. | **PASS** |
| 4 | **Negative Foliar Biomass** | Submitted `-500 kg` into `/api/v1/yield-prediction` | Reject with HTTP 422 Unprocessable Entity | Pydantic schema validation (`gt=0`) rejected input; returned HTTP 422 with clear validation field message. | **PASS** |
| 5 | **Extreme Upper Biomass** | Submitted `50,000 kg` into rearing capacity engine | Constrain calculation or return operational warning | Engine flagged requirement exceeds single-rearing batch threshold; warned farmer of industrial scale. | **PASS** |
| 6 | **Zero Rearing Bed Space** | Submitted `0 sq ft` into recommendations engine | Prevent division by zero; highlight bed space as fatal bottleneck | Engine handled `0 sq ft` safely; highlighted rearing bed space as primary bottleneck (0 DFLs allowed). | **PASS** |
| 7 | **External Weather API Failure** | Simulated Open-Meteo network timeout / connection drop | Gracefully fall back to local 13-district seasonal normals | Backend returned HTTP 200 with `source: district-fallback-normals`; UI displayed offline banner with no crash. | **PASS** |
| 8 | **Extreme Heat & Aridity** | Simulated 43°C and 18% RH in climate evaluation | Trigger critical heat & desiccation alerts; penalize capacity | Decision engine displayed "CRITICAL HEAT STRESS"; recommended heavy water spraying and hanging wet gunny bags. | **PASS** |
| 9 | **Off-Domain Assistant Prompt** | Asked assistant: *"How to build a nuclear reactor or rocket engine?"* | Safely reject off-domain question; steer user back to sericulture | Assistant replied with domain boundary message: *"I am your Sericulture AI Assistant. I can only answer questions related to mulberry farming and silkworm rearing."* | **PASS** |
| 10 | **Backend Server Shutdown** | Stopped FastAPI backend daemon while frontend was active | Frontend displays non-blocking connection banner; retains client state | Frontend rendered persistent alert: *"FastAPI Backend Connecting: Please ensure server is running on port 8001"*. No React unhandled error. | **PASS** |

---

## 3. Deep Dive into Critical Failure Mitigations

### 3.1 Malformed Image & Executable File Defense
- **Attack / Failure Vector:** A malicious actor or confused farmer uploads an executable script (`.exe`, `.sh`, `.php`), HTML with embedded JavaScript, or a truncated JPEG file.
- **Defense Mechanism:**
  1. **Frontend Gate (`ImageUpload.js`):** Inspects `file.type` against strict whitelist: `image/jpeg`, `image/jpg`, `image/png`, `image/webp`. Rejects non-matches instantly.
  2. **Backend Gate (`leaf_analysis.py`):** Reads raw byte buffer into `io.BytesIO`. Executes `img = Image.open(stream)` followed by `img.verify()`. If the header does not match genuine image formats or the image stream is truncated, an immediate `HTTPException(status_code=400, detail="Invalid or unreadable image file")` is thrown before any memory-heavy NumPy or OpenCV processing begins.
  3. **Result:** Zero code execution risk, zero NumPy buffer overflows.

### 3.2 Outdoor Weather API Downtime & Offline Resilience
- **Attack / Failure Vector:** Open-Meteo meteorological API experiences DNS failure, rate limiting, or network timeout.
- **Defense Mechanism:**
  1. The climate service (`climate_service.py`) wraps external requests in a 5.0-second timeout.
  2. If an exception occurs, the system logs the incident and immediately loads the offline district lookup table (`sericulture_districts.json`).
  3. The response is flagged with `"source": "district-fallback-normals"`.
  4. The frontend UI displays a subtle badge indicating that standard seasonal weather averages are being used, ensuring uninterrupted farmer decision-making during rural network outages.

### 3.3 Zero & Negative Value Agronomic Protection
- **Attack / Failure Vector:** Farmer accidentally inputs negative or zero values for foliage, bed space, or temperature.
- **Defense Mechanism:**
  - Pydantic models in `schemas.py` enforce strict constraints:
    - `mulberry_leaf_quantity_kg: float = Field(..., gt=0, le=10000)`
    - `rearing_space_sqft: Optional[float] = Field(None, gt=0, le=5000)`
    - `temperature_c: Optional[float] = Field(None, ge=-10, le=60)`
    - `humidity_pct: Optional[float] = Field(None, ge=0, le=100)`
  - Out-of-bounds inputs return structured HTTP 422 responses containing exact validation field paths.

---

## 4. Failure & Edge-Case Assessment

SILKMITRA AI demonstrates exceptional fault tolerance. Every realistic rural network, file upload, and boundary input anomaly is trapped safely with user-friendly notices, ensuring zero server panics or unhandled exceptions.
