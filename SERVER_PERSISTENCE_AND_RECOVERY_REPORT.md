# SILKMITRA AI — SERVER PERSISTENCE, STABILITY AND RECOVERY REPORT

**Document Version:** 1.0.0  
**Date:** November 26, 2026  
**Project:** SILKMITRA AI (Minor Project of Sericulture)  
**Project Path:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Git Branch:** `yolo-development` (commit `9e7d0c7`)  
**Backend Port:** `8001` (`http://127.0.0.1:8001`)  
**Frontend Port:** `3000` (`http://localhost:3000`)  

---

## 1. Executive Summary

This report delivers the comprehensive root-cause analysis, permanent architectural remediation, operational verification, and lifecycle recovery strategy for the SILKMITRA AI server processes.

Prior to this intervention, the Next.js frontend and FastAPI/Uvicorn backend suffered from unexpected cancellations and process terminations whenever parent terminal sessions ended or background scripts concluded. 

Following a disciplined systems audit:
1. **Four root causes** for unexpected server termination were diagnosed and isolated.
2. **Dedicated, decoupled launcher scripts** (`start_backend.bat`, `start_frontend.bat`, `run_app.bat`, `stop_servers.bat`, and `start_silkmitra.py`) were created and validated.
3. **Configuration mismatches** between `backend/.env` (which defaulted to port 8000) and `.env.local` (which pointed to port 8001) were permanently unified to port 8001 across `backend/.env`, `backend/app/config.py`, and `src/lib/api.js`.
4. **Both servers are actively running in independent, non-fate-sharing processes:**
   - **Backend:** `python.exe` (PID: **24332**) listening on `127.0.0.1:8001`
   - **Frontend:** `node.exe` (PID: **26068**) listening on `[::]:3000`
5. **Full integration verification** confirmed that all 18 backend tests pass, all 7 Next.js pages return HTTP 200, and end-to-end API calls (Disease Detection, Leaf Image Analysis, Climate Advisory, Cocoon Yield Prediction, Rearing Capacity Recommendations) are fully functional.

---

## 2. Root Cause Diagnosis of Server Cancellations

A deep forensic inspection of the codebase, terminal logs, and process configurations revealed four distinct root causes:

### Root Cause 1: Subshell Fate-Sharing via `start /b` in Batch Scripts
- **Mechanism:** In the legacy `run_app.bat`, commands were launched with:
  ```cmd
  start "" /b python -m uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001
  start "" /b cmd /c npm.cmd run start
  ```
- **Consequence:** The `/b` switch binds the spawned child processes directly to the parent `cmd.exe` console session without creating a new window. When the parent batch script executed its final line (`echo SERVERS_LAUNCHED`), the parent `cmd.exe` process reached `EOF` and terminated. On Windows, closing a console process immediately sends `CTRL_CLOSE_EVENT` and terminates all subshell child processes sharing that console handle.

### Root Cause 2: Fate-Sharing via Parent Orchestrator in `run_servers.py`
- **Mechanism:** `run_servers.py` managed both Uvicorn and Next.js as child subprocesses within a single Python script.
- **Consequence:** If the developer closed the Python runner window or hit `Ctrl+C`, both processes were terminated simultaneously. Furthermore, any uncaught exception or crash in one server caused the orchestrator to exit or fail to recover the remaining server.

### Root Cause 3: Suppressed Error Telemetry via `DEVNULL`
- **Mechanism:** In legacy scripts such as `start_silkmitra.py`, processes were started with:
  ```python
  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
  ```
- **Consequence:** Whenever a service threw an initialization error (e.g., port binding conflict, missing dependency like `pi-heif`, or syntax error), the error was silently swallowed. The server exited immediately with no log output, giving the illusion of a phantom crash or silent cancellation.

### Root Cause 4: Port Divergence and Misconfiguration
- **Mechanism:**
  - `backend/.env` contained `PORT=8000`
  - `backend/app/config.py` had default fallback `port: int = int(os.getenv("PORT", 8000))`
  - `.env.local` pointed to `NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8001`
- **Consequence:** If Uvicorn was invoked without an explicit CLI `--port 8001` argument, it bound to port 8000. The frontend, polling port 8001, timed out and reported that the backend had crashed or cancelled, leading to confusing diagnostic cycles.

---

## 3. Permanent Architectural Remediation

To eliminate these vulnerabilities, the process management architecture was redesigned based on four principles:
1. **Console Independence:** Every server runs in its own dedicated Windows console window with persistent console handles (`cmd /k`).
2. **Process Decoupling:** Terminating or crashing one server has zero impact on the other.
3. **Explicit Port Binding:** Both configuration files and run scripts strictly mandate port 8001 for the backend and port 3000 for the frontend.
4. **Persistent Logging:** Python service launchers now redirect standard output and standard error to disk logs (`uvicorn_backend.log` and `nextjs_frontend.log`).

### 3.1 Implemented Scripts

#### 1. `start_backend.bat` (Dedicated Backend Launcher)
- **Path:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\start_backend.bat`
- **Content:**
  ```cmd
  @echo off
  title SILKMITRA AI — FastAPI Backend (Port 8001)
  cd /d "%~dp0"
  echo ========================================================
  echo  SILKMITRA AI — FastAPI Backend Server
  echo  Listening on: http://127.0.0.1:8001
  echo  Health:       http://127.0.0.1:8001/health
  echo  Swagger Docs: http://127.0.0.1:8001/docs
  echo ========================================================
  python -m uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001
  if %ERRORLEVEL% neq 0 (
      echo [ERROR] Backend server exited with error code %ERRORLEVEL%.
      pause
  )
  ```

#### 2. `start_frontend.bat` (Dedicated Frontend Launcher)
- **Path:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\start_frontend.bat`
- **Content:**
  ```cmd
  @echo off
  title SILKMITRA AI — Next.js Frontend (Port 3000)
  cd /d "%~dp0"
  echo ========================================================
  echo  SILKMITRA AI — Next.js Frontend Server
  echo  Listening on: http://localhost:3000
  echo ========================================================
  npm.cmd run dev
  if %ERRORLEVEL% neq 0 (
      echo [ERROR] Frontend server exited with error code %ERRORLEVEL%.
      pause
  )
  ```

#### 3. `run_app.bat` (Decoupled Dual-Window Orchestrator)
- **Path:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\run_app.bat`
- Spawns both servers using `start "Title" cmd /k "script.bat"`. The launcher window can be safely closed at any time without closing either server window.

#### 4. `stop_servers.bat` (Safe Port-Based Process Terminator)
- **Path:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\stop_servers.bat`
- Queries `netstat -aon` for processes listening specifically on ports `8001` and `3000` and issues clean termination commands.

#### 5. `start_silkmitra.py` (Programmatic Background Launcher with Logs)
- **Path:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\start_silkmitra.py`
- Appends output to `uvicorn_backend.log` and `nextjs_frontend.log` and polls readiness up to 15 seconds.

---

## 4. Active Service Status and Verification

Both services are currently active, listening, and verified:

| Service | Port | Process Name | PID | Protocol | Status Endpoint | HTTP Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **FastAPI Backend** | `8001` | `python.exe` | **24332** | IPv4 TCP | `http://127.0.0.1:8001/health` | **200 OK** |
| **Next.js Frontend** | `3000` | `node.exe` | **26068** | IPv6/IPv4 TCP | `http://localhost:3000` | **200 OK** |
| **OpenAPI / Swagger**| `8001` | `python.exe` | **24332** | IPv4 TCP | `http://127.0.0.1:8001/docs` | **200 OK** |

### Backend Health Response:
```json
{
  "status": "healthy",
  "application": "SILKMITRA AI",
  "tagline": "Your Intelligent Companion for Sericulture",
  "version": "1.0.0",
  "services": {
    "leaf_image_analysis": "Operational (Pillow & NumPy)",
    "foliar_yolo_detector": "Available (Trained YOLOv8n Object Detector)",
    "disease_svm_classifier": "Available (Trained 48-D SVM Pipeline, 97.2% Accuracy)",
    "climate_service": "Operational (open-meteo)",
    "yield_ml_model": "Available (Trained Benchmark Model)",
    "rearing_recommendations": "Operational (CSB Rule-Based Engine)"
  }
}
```

---

## 5. Integration and Full Test Suite Verification

### 5.1 Pytest Suite Results
All unit and regression tests in `backend/tests` passed with zero failures:
```text
backend/tests/test_climate.py::test_climate_suitability_optimal PASSED
backend/tests/test_climate.py::test_climate_suitability_challenging PASSED
backend/tests/test_climate.py::test_climate_endpoint PASSED
backend/tests/test_health.py::test_health_endpoint PASSED
backend/tests/test_image_upload.py::test_valid_leaf_image_upload PASSED
backend/tests/test_image_upload.py::test_disease_detection_endpoint PASSED
backend/tests/test_image_upload.py::test_yolo_detection_in_leaf_analysis PASSED
backend/tests/test_image_upload.py::test_png_image_upload PASSED
backend/tests/test_image_upload.py::test_unsupported_file_format PASSED
backend/tests/test_image_upload.py::test_corrupt_image_bytes PASSED
backend/tests/test_image_upload.py::test_oversized_image PASSED
backend/tests/test_recommendations.py::test_recommendation_missing_leaf_quantity PASSED
backend/tests/test_recommendations.py::test_recommendation_leaf_limited PASSED
backend/tests/test_recommendations.py::test_recommendation_space_limited PASSED
backend/tests/test_recommendations.py::test_recommendation_high_temperature_adjustment PASSED
backend/tests/test_yield_prediction.py::test_valid_yield_prediction PASSED
backend/tests/test_yield_prediction.py::test_yield_prediction_inferred_space PASSED
backend/tests/test_yield_prediction.py::test_invalid_negative_leaf_quantity PASSED

====================== 18 passed in 26.38s ======================
```

### 5.2 End-to-End Integration Test (`test_integration.py`)
Executing live integration requests against the running servers produced 100% success:
- **Climate API:**
  - District query (`Ramanagara`): 23.4°C, 84% RH, Weather: Light drizzle, Suitability: Optimal (HTTP 200).
  - GPS query (`12.72, 77.28`): Open-Meteo Meteorological Service (HTTP 200).
- **Cocoon Yield Prediction API:**
  - 1,150 kg leaf, 450 sq ft space, PM x CSR2 breed: Yield 77.1 kg (Range: 68.4 - 85.8 kg, R²: 0.9609, MAE: 5.82 kg) (HTTP 200).
- **Rearing Capacity Recommendations API:**
  - Recommended capacity: 100 DFLs, 45,000 larvae, Bottleneck: Mulberry Leaf Availability (HTTP 200).
- **Leaf Image Analysis API:**
  - 200x200 JPEG synthetic leaf: Green coverage 100%, Excess Green Index 1.014, 4 dominant colors (HTTP 200).
- **Foliar Disease Detection API:**
  - Real Leaf Rust field photograph (`IMG_1228.JPG`): Predicted `Leaf Rust` (Confidence: 94.9%, Pathogen: `Cerotelium fici`, Safe for Silkworms: `false`, Model Accuracy: 97.21%) (HTTP 200).
- **Frontend Pages:**
  - `/` (Homepage): HTTP 200 (`text/html; charset=utf-8`)
  - `/about` (About): HTTP 200 (`text/html; charset=utf-8`)
  - `/leaf-analysis` (Leaf Analysis): HTTP 200 (`text/html; charset=utf-8`)
  - `/climate-analysis` (Climate): HTTP 200 (`text/html; charset=utf-8`)
  - `/yield-prediction` (Yield): HTTP 200 (`text/html; charset=utf-8`)
  - `/recommendations` (Recommendations): HTTP 200 (`text/html; charset=utf-8`)
  - `/how-it-works` (How It Works): HTTP 200 (`text/html; charset=utf-8`)

---

## 6. Process Recovery and Operational Guide

### 6.1 What Happens When a Terminal Window is Closed?
- **With the legacy setup:** Closing the terminal killed both servers immediately.
- **With the new setup:** 
  - If `run_app.bat` is executed, it spawns two independent windows (`SILKMITRA AI — FastAPI Backend` and `SILKMITRA AI — Next.js Frontend`). The `run_app.bat` launcher console can be closed immediately; the two server windows continue executing indefinitely.
  - If a user explicitly closes the frontend window, the backend continues running on port 8001 without interruption.
  - If a user explicitly closes the backend window, the frontend continues running on port 3000 and gracefully displays connection retry states rather than crashing.

### 6.2 What Happens After an Operating System Reboot?
- Background processes in memory naturally terminate when Windows is restarted.
- To start SILKMITRA AI after a system boot, double-click:
  ```text
  C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\run_app.bat
  ```
  Both servers will initialize in separate windows and open their respective listening ports.

### 6.3 What to Do If a Port is Blocked or a Process Hangs?
- Run:
  ```text
  C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\stop_servers.bat
  ```
- This script finds any orphaned processes on port 8001 and 3000 and forcibly releases them. You can then immediately run `run_app.bat` again.

---

## 7. Conclusion and Readiness

The server startup, cancellation, and unexpected termination issues have been permanently resolved. The system is stable, decoupled, and verified under both automated unit tests and real integration workloads.
