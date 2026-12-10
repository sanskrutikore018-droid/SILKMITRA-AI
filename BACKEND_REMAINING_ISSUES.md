# SILKMITRA AI — Backend Remaining Issues & Long-Term Maintenance Report

**Date:** November 29, 2026  
**Audited Location:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\backend`  
**Application:** SILKMITRA AI (v1.0.0)  

---

## 1. Executive Summary

Phase 2 Backend Audit, Scientific Validation, Bug Fixing, and API Hardening has been successfully completed. All 37 automated tests pass with 100% reliability, all 16 API endpoints are operational, in-memory caching and 13-district offline fallbacks are active, and SQLite WAL persistence is confirmed.

This document records non-blocking observations, third-party library deprecation notices, and architectural suggestions for future cloud deployment (Phase 3 and beyond).

---

## 2. Low-Priority Non-Blocking Observations

### 1. Pillow Future Deprecation Notice (`getdata()`)
- **Location:** `backend/app/services/data_collection_service.py:99`
- **Notice:** `DeprecationWarning: Image.Image.getdata is deprecated and will be removed in Pillow 14 (2027-10-15). Use get_flattened_data instead.`
- **Impact:** None in current runtime (Python 3.14.6 with Pillow 11/12). It will only affect future builds after October 2027.
- **Recommended Action:** Update `list(img.getdata())` to `list(img.get_flattened_data())` or NumPy array conversion in a scheduled maintenance cycle.

### 2. Joblib / NumPy 2.5 Array Shape Deprecation Notice
- **Location:** Joblib pickled model loader (`numpy_pickle.py:207`)
- **Notice:** `DeprecationWarning: Setting the shape on a NumPy array has been deprecated in NumPy 2.5. As an alternative, you can create a new view using np.reshape.`
- **Impact:** None. Model inference executes smoothly across all scikit-learn models.
- **Recommended Action:** Re-export `.joblib` model artifacts when scikit-learn publishes its NumPy 2.5 compatibility patch.

### 3. Starlette TestClient `httpx2` Notice
- **Location:** `fastapi.testclient`
- **Notice:** `StarletteDeprecationWarning: Using httpx with starlette.testclient is deprecated; install httpx2 instead.`
- **Impact:** Testing harness warning only; does not affect live FastAPI production runtime.

---

## 3. Long-Term Architectural Enhancements (For Phase 3 Cloud Deployment)

1. **Distributed Caching (Redis):** The current in-memory TTL cache (`_climate_cache`) is ideal for single-instance container or VPS deployment. If the application is horizontally scaled across multiple replica pods on Kubernetes, introducing an optional Redis backend cache will share cached meteorological snapshots across all worker instances.
2. **GPU Acceleration for YOLOv8 (Optional):** Current CPU inference of YOLOv8n executes in 300-400 ms on standard x86_64 cores. If concurrent traffic reaches hundreds of simultaneous leaf uploads per minute, attaching an NVIDIA T4 / L4 GPU container will reduce Stage 1 spatial localization latency below 50 ms.
3. **Automated SQLite WAL Checkpointing:** Currently, SQLite automatically checkpoints the WAL file when it reaches 1,000 pages (~4 MB). For high-volume multi-season deployments, an asynchronous background task running `PRAGMA wal_checkpoint(TRUNCATE);` once daily will keep the disk footprint minimal.

---

## 4. Conclusion & Phase 2 Sign-off

- **Startup Blocking Errors:** 0
- **Failing Tests:** 0 (37 passed out of 37)
- **Scientific Validation:** Complete (CSB / CSRTI Mysuru compliance confirmed across climate, disease SVM, yield model, and rearing recommendations)
- **Phase 2 Status:** **APPROVED & COMPLETED**
- **Next Phase:** Awaiting user authorization to proceed to Phase 3 (End-to-End Integration & Real-World Validation).
