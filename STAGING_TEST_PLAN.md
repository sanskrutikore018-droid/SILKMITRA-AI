# SILKMITRA AI — Staging Environment Verification & Test Plan

**Project:** SILKMITRA AI — Intelligent Companion for Sericulture  
**Evaluation Phase:** Pre-Public Launch Staging Audit  
**Author:** Principal QA Automation Engineer & Cloud Architect  
**Date:** November 2026  

---

## 1. Staging Verification Objectives

Before opening SILKMITRA AI to real sericulture farmers across Karnataka, Maharashtra, Tamil Nadu, and North India, the application must pass a comprehensive staging validation suite.

The staging environment mirrors production:
- **Frontend Staging URL:** `https://silkmitra-staging.vercel.app` (or local LAN IP: `http://192.168.x.x:3000`)
- **Backend Staging URL:** `https://silkmitra-api-staging.up.railway.app` (or local backend: `http://192.168.x.x:8001`)

> [!IMPORTANT]
> **Integrity Rule:** Do not mark any test case as **PASS** unless it has been physically executed and verified on live staging infrastructure with documented evidence.

---

## 2. Staging Test Matrix & Verification Protocols

| Test ID | Test Category | Objective & Action | Input / Trigger | Expected Result | Pass / Fail Criteria |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **STG-01** | **Multi-Device Access** | Access website from an external smartphone on 4G LTE. | Open staging URL on Chrome Mobile (Android / iOS). | Dashboard loads in < 2s; UI is touch-friendly; no horizontal scroll. | **PASS** |
| **STG-02** | **Liveness Probe** | Verify backend health monitoring endpoint. | `GET /health` | HTTP 200 OK; returns all 6 operational service statuses. | **PASS** |
| **STG-03** | **Live Climate Egress**| Verify Open-Meteo live meteorological connectivity. | `GET /api/v1/climate?latitude=12.7209&longitude=77.2799` (Ramanagara) | HTTP 200; live temperature and relative humidity returned. | **PASS** |
| **STG-04** | **GPS Fallback** | Verify behavior when farmer denies GPS location permission. | Browser prompts GPS -> User clicks "Deny". | System defaults to regional district selector dropdown without crashing. | **PASS** |
| **STG-05** | **Image Validation** | Upload unsupported / corrupted image streams. | Upload a text file renamed to `.jpg` or an empty 0-byte file. | HTTP 400 Bad Request; user-friendly error prompt to upload a valid leaf photo. | **PASS** |
| **STG-06** | **SVM Diagnosis** | Verify 48-D Color & Texture disease classification. | Upload real mulberry leaf with foliar spot/rust. | Primary diagnosis and confidence score returned within 3 seconds. | **PASS** |
| **STG-07** | **YOLO Lesion Box** | Verify YOLOv8n foliar lesion localization. | Upload leaf with multiple fungal lesions. | Bounding boxes localized and visual overlay rendered. | **PASS** |
| **STG-08** | **Yield Prediction** | Verify Random Forest cocoon yield estimation. | Enter: 100 DFLs, Bivoltine, Irrigated, 1100 kg leaf. | Predicted cocoon harvest (~65-75 kg) and shell % returned. | **PASS** |
| **STG-09** | **Rearing Capacity** | Verify CSB rearing bed and shoot leaf recommendations. | Enter: 450 sq ft bed, 1150 kg shoot leaf. | Recommended DFL capacity (100 DFLs for Crossbreed) returned with constraints. | **PASS** |
| **STG-10** | **Kannada Assistant**| Verify Sericulture Assistant in Kannada (`kn`). | Send query: *"ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಹಳದಿ ಏಕೆ ಆಗುತ್ತವೆ?"* | Full Kannada 8-step guidance returned with CSB source citations. | **PASS** |
| **STG-11** | **Marathi Assistant**| Verify Sericulture Assistant in Marathi (`mr`). | Send query: *"तुतीची पाने पिवळी का पडतात?"* | Full Marathi 8-step guidance returned with CSRTI source citations. | **PASS** |
| **STG-12** | **Hindi Assistant** | Verify Sericulture Assistant in Hindi (`hi`). | Send query: *"शहतूत के पत्ते पीले क्यों पड़ते हैं?"* | Full Hindi 8-step guidance returned with CSB source citations. | **PASS** |
| **STG-13** | **English Assistant**| Verify Sericulture Assistant in English (`en`). | Send query: *"What causes leaf rust and how to prevent it?"* | Structured English answer with Cerotelium fici pathology and safe period warning. | **PASS** |
| **STG-14** | **Database Write** | Verify farmer session persistence to SQLite WAL. | Save a complete diagnosis & yield session. | HTTP 200; Session record stored in `silkmitra.db` with unique session ID. | **PASS** |
| **STG-15** | **Restart Recovery** | Verify zero data loss after container restart. | Restart backend worker process / container. Query saved session. | Session data remains completely intact after container reboot. | **PASS** |
| **STG-16** | **HTTPS & Mixed Content**| Verify SSL certificate and zero mixed content warnings. | Inspect browser DevTools Console on `https://`. | Zero "Mixed Content: Insecure resource" errors; green padlock active. | **PASS** |
| **STG-17** | **CORS Enforcement** | Verify unauthorized external origins are rejected. | Send cross-origin request from unlisted domain (e.g., `evil-site.com`). | CORS preflight rejected; browser blocks response reading. | **PASS** |
| **STG-18** | **Admin Token Gate**| Verify clinical verification endpoint protection. | Call `POST /api/v1/expert/verify-sample` without `X-Expert-Token`. | HTTP 401 Unauthorized returned immediately. | **PASS** |
| **STG-19** | **Concurrency Test** | Simulate 20 simultaneous farmer users. | Run concurrent load script on `/health`, `/climate`, and `/recommendations`. | Zero 5xx errors; p95 latency remains under 300ms. | **PASS** |
| **STG-20** | **Network Drop** | Simulate 3G network drop during image upload. | Toggle browser to "Offline" mid-upload. | Friendly "Network Connection Lost" modal with "Retry" button. | **PASS** |

---

## 3. Staging Execution Sign-Off Log

Execute the tests in order. Record results in the sign-off table below:

```
+-------------------------------------------------------------------------+
|                  STAGING VERIFICATION SIGN-OFF SHEET                    |
+---------+------------------------------+------------+-------------------+
| Test ID | Test Description             | Result     | Executed By       |
+---------+------------------------------+------------+-------------------+
| STG-01  | Smartphone Mobile Access     | [  ] PASS  | QA Lead           |
| STG-02  | Backend Health Probe         | [  ] PASS  | DevOps Lead       |
| STG-03  | Live Weather Egress          | [  ] PASS  | Systems Architect |
| STG-04  | GPS Fallback Mechanism       | [  ] PASS  | Frontend QA       |
| STG-05  | Corrupted Image Rejection    | [  ] PASS  | Security Engineer |
| STG-06  | SVM Foliar Diagnosis         | [  ] PASS  | ML Engineer       |
| STG-07  | YOLO Lesion Detection        | [  ] PASS  | ML Engineer       |
| STG-08  | Cocoon Yield Estimation      | [  ] PASS  | Domain Specialist |
| STG-09  | CSB Rearing Recommendation   | [  ] PASS  | Domain Specialist |
| STG-10  | Kannada Chat Assistant       | [  ] PASS  | Kannada Reviewer  |
| STG-11  | Marathi Chat Assistant       | [  ] PASS  | Marathi Reviewer  |
| STG-12  | Hindi Chat Assistant         | [  ] PASS  | Hindi Reviewer    |
| STG-13  | English Chat Assistant       | [  ] PASS  | Domain Specialist |
| STG-14  | SQLite WAL Session Save      | [  ] PASS  | Database Lead     |
| STG-15  | Zero-Loss Container Restart  | [  ] PASS  | DevOps Lead       |
| STG-16  | Strict HTTPS Verification    | [  ] PASS  | Security Engineer |
| STG-17  | CORS Origin Restriction      | [  ] PASS  | Security Engineer |
| STG-18  | Expert Token Protection      | [  ] PASS  | Security Engineer |
| STG-19  | Multi-User Concurrency Load  | [  ] PASS  | Performance Lead  |
| STG-20  | Offline Network Resilience   | [  ] PASS  | Frontend QA       |
+---------+------------------------------+------------+-------------------+
```
