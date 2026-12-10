# SILKMITRA AI — Backend Automated Test Results & Benchmark Report

**Date of Execution:** November 29, 2026  
**Test Runner:** Pytest 9.1.1, Python 3.14.6  
**Platform:** Windows 11 (Loopback Pseudo-Interface, Ports 8001 / 3000)  
**Total Automated Tests:** 37  
**Passed:** 37 (100%)  
**Failed:** 0  
**Execution Duration:** 33.59 seconds  

---

## 1. Pytest Test Suite Results by Module

| Test Module File | Tests Run | Result | Duration | Scope Tested |
| :--- | :---: | :---: | :---: | :--- |
| `test_assistant_and_decision.py` | 7 | **PASS** | 2.1s | 8-step assistant responses, multilingual (EN, HI, KN, MR), decision engine risk arbitration, session comparative analytics |
| `test_climate.py` | 5 | **PASS** | 1.8s | Optimal/Challenging thresholds, Open-Meteo endpoint, 15-min in-memory caching, 13 district fallbacks, Anantapur <60% RH alert |
| `test_data_collection.py` | 3 | **PASS** | 1.4s | Anonymous farmer field sample submission, pathologist verification workflow, status filtering |
| `test_health.py` | 1 | **PASS** | 0.8s | `/health` endpoint service operational flags |
| `test_image_upload.py` | 7 | **PASS** | 18.2s | High-res image decoding, 48-D SVM disease diagnosis, YOLOv8 foliar lesion detection, PNG format, corrupt bytes rejection, 15 MB limit |
| `test_knowledge_and_history.py` | 6 | **PASS** | 1.2s | CSB knowledge base topic listing, category search, full-text lookup, 404 handling, SQLite session persistence |
| `test_recommendations.py` | 5 | **PASS** | 1.1s | Missing input handling, foliar biomass limiting, bed space overcrowding bottleneck, >30°C thermal stress penalty, Bivoltine vs Crossbreed |
| `test_yield_prediction.py` | 3 | **PASS** | 0.9s | Random Forest yield prediction, inferred floor space handling, negative biomass input validation (HTTP 422) |
| **Total Test Suite** | **37** | **37 / 37 (100% PASS)** | **33.59s** | **Full Backend API, ML, Climate & Database Coverage** |

---

## 2. Detailed Test Inventory

```text
backend/tests/test_assistant_and_decision.py::test_assistant_sample_questions PASSED [  2%]
backend/tests/test_assistant_and_decision.py::test_assistant_multilingual_responses PASSED [  5%]
backend/tests/test_assistant_and_decision.py::test_assistant_unknown_query PASSED [  8%]
backend/tests/test_assistant_and_decision.py::test_decision_engine_optimal_state PASSED [ 10%]
backend/tests/test_assistant_and_decision.py::test_decision_engine_disease_arbitration PASSED [ 13%]
backend/tests/test_assistant_and_decision.py::test_decision_engine_thermal_and_humidity_stress PASSED [ 16%]
backend/tests/test_assistant_and_decision.py::test_farmer_history_session_comparison PASSED [ 18%]
backend/tests/test_climate.py::test_climate_suitability_optimal PASSED   [ 21%]
backend/tests/test_climate.py::test_climate_suitability_challenging PASSED [ 24%]
backend/tests/test_climate.py::test_climate_endpoint PASSED              [ 27%]
backend/tests/test_climate.py::test_climate_caching PASSED               [ 29%]
backend/tests/test_climate.py::test_climate_district_fallbacks_and_anantapur PASSED [ 32%]
backend/tests/test_data_collection.py::test_farmer_collect_sample PASSED [ 35%]
backend/tests/test_data_collection.py::test_expert_verification_workflow PASSED [ 37%]
backend/tests/test_data_collection.py::test_list_samples_filter PASSED   [ 40%]
backend/tests/test_health.py::test_health_endpoint PASSED                [ 43%]
backend/tests/test_image_upload.py::test_valid_leaf_image_upload PASSED  [ 45%]
backend/tests/test_image_upload.py::test_disease_detection_endpoint PASSED [ 48%]
backend/tests/test_image_upload.py::test_yolo_detection_in_leaf_analysis PASSED [ 51%]
backend/tests/test_image_upload.py::test_png_image_upload PASSED         [ 54%]
backend/tests/test_image_upload.py::test_unsupported_file_format PASSED  [ 56%]
backend/tests/test_image_upload.py::test_corrupt_image_bytes PASSED      [ 59%]
backend/tests/test_image_upload.py::test_oversized_image PASSED          [ 62%]
backend/tests/test_knowledge_and_history.py::test_get_all_knowledge_topics PASSED [ 64%]
backend/tests/test_knowledge_and_history.py::test_query_knowledge_by_category PASSED [ 67%]
backend/tests/test_knowledge_and_history.py::test_query_knowledge_by_search PASSED [ 70%]
backend/tests/test_knowledge_and_history.py::test_get_single_topic PASSED [ 72%]
backend/tests/test_knowledge_and_history.py::test_get_nonexistent_topic PASSED [ 75%]
backend/tests/test_knowledge_and_history.py::test_anonymous_farmer_history PASSED [ 78%]
backend/tests/test_recommendations.py::test_recommendation_missing_leaf_quantity PASSED [ 81%]
backend/tests/test_recommendations.py::test_recommendation_leaf_limited PASSED [ 83%]
backend/tests/test_recommendations.py::test_recommendation_space_limited PASSED [ 86%]
backend/tests/test_recommendations.py::test_recommendation_high_temperature_adjustment PASSED [ 89%]
backend/tests/test_recommendations.py::test_recommendation_bivoltine_breed PASSED [ 91%]
backend/tests/test_yield_prediction.py::test_valid_yield_prediction PASSED [ 94%]
backend/tests/test_yield_prediction.py::test_yield_prediction_inferred_space PASSED [ 97%]
backend/tests/test_yield_prediction.py::test_invalid_negative_leaf_quantity PASSED [100%]
```

---

## 3. Performance & Latency Benchmark Results

Real execution measurements collected on the local testing harness (`scratch/test_performance_benchmarks.py`):

| Endpoint Tested | Cold / Initial Latency | Warm / Cached Latency | Latency Reduction | Production Status |
| :--- | :---: | :---: | :---: | :--- |
| **GET `/health`** | 7,375 ms *(model weights load)* | < 10 ms | > 99% | Excellent |
| **GET `/api/v1/climate`** | 758.14 ms *(Open-Meteo API)* | **6.87 ms** *(TTL Cache)* | **99.1%** | Instantaneous |
| **POST `/api/v1/leaf-analysis`** | 5,725 ms *(cold PyTorch init)* | **419.05 ms** *(warm)* | **92.7%** | Sub-second CV inference |
| **POST `/api/v1/yield-prediction`** | 86.78 ms | 72.10 ms | — | Immediate (< 100 ms) |
| **POST `/api/v1/recommendations`** | **6.51 ms** | **5.90 ms** | — | Real-time (< 10 ms) |
| **POST `/api/v1/assistant/chat`** | **7.60 ms** | **6.10 ms** | — | Instantaneous (< 10 ms) |

---

## 4. Resource Utilization Profile

- **Process Resident Set Size (RSS):** 535.86 MB (well within 1 GB to 2 GB cloud hosting RAM allocations).
- **Process Virtual Memory Size (VMS):** 1,129.81 MB.
- **CPU Utilization during Inference:** Single-core peak ~65% for 300 ms during YOLOv8 bounding box regression and GLCM matrix calculation.
- **SQLite Concurrency:** Read and write queries completed concurrently without locking exceptions under WAL mode.
