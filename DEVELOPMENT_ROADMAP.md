# SILKMITRA AI — Master Development Roadmap (Phases 1 to 7)

**Document Version:** 1.0.0  
**Effective Date:** November 24, 2026  
**Auditor & Project Lead:** Senior Engineering Lead & Systems Architect  
**Current Overall Completion:** **60.5%**  
**Remaining Engineering Effort:** **205 Hours (~6 to 8 Weeks)**

---

## 1. Roadmap Architecture & Execution Strategy

The SILKMITRA AI development roadmap is structured into **7 distinct, sequential, and risk-mitigated phases**. This structure ensures that existing, verified features (Climate API, Scikit-Learn Yield Model, CSB Agronomics, and Multilingual synchronization) remain stable while newly engineered deep learning and persistence systems are layered seamlessly into the codebase.

```
+---------------------------------------------------------------------------------------+
| PHASE 1: AI/ML PATHOGEN DETECTION PIPELINE (YOLOv8 + SVM)                            |
| Target: Dataset, YOLOv8 Training, Feature Extraction, SVM Classifier, Severity DSI    |
+---------------------------------------------------------------------------------------+
                                           |
                                           v
+---------------------------------------------------------------------------------------+
| PHASE 2: PERSISTENCE & DATA ARCHITECTURE (DATABASE & SCHEMAS)                         |
| Target: PostgreSQL/SQLite, SQLAlchemy 2.0 ORM, Alembic Migrations, Scan History Logs   |
+---------------------------------------------------------------------------------------+
                                           |
                                           v
+---------------------------------------------------------------------------------------+
| PHASE 3: FARMER AUTHENTICATION & SESSION MANAGEMENT                                  |
| Target: Mobile OTP Authentication, JWT Security, Farmer Profiles, Multilingual Auth   |
+---------------------------------------------------------------------------------------+
                                           |
                                           v
+---------------------------------------------------------------------------------------+
| PHASE 4: FRONTEND VISUALIZATION & DIAGNOSTICS ENHANCEMENT                             |
| Target: Bounding Box Canvas, Severity Heatmaps, Batch Dashboard, Next.js Upgrade     |
+---------------------------------------------------------------------------------------+
                                           |
                                           v
+---------------------------------------------------------------------------------------+
| PHASE 5: RURAL ACCESSIBILITY & MULTILINGUAL VOICE                                     |
| Target: Progressive Web App (PWA) Offline Caching, Web Speech API Voice Reader        |
+---------------------------------------------------------------------------------------+
                                           |
                                           v
+---------------------------------------------------------------------------------------+
| PHASE 6: FIELD VALIDATION & CENTRAL SILK BOARD AGRONOMIC CALIBRATION                  |
| Target: Farmer Pilot Testing, Mandi Pricing Sync, Real Field Yield Error Calibration |
+---------------------------------------------------------------------------------------+
                                           |
                                           v
+---------------------------------------------------------------------------------------+
| PHASE 7: PRODUCTION CLOUD DEPLOYMENT & CI/CD PIPELINE                                 |
| Target: Docker Multi-Stage Containerization, GitHub Actions CI/CD, Domain Deployment  |
+---------------------------------------------------------------------------------------+
```

---

## 2. Phase-by-Phase Technical Breakdown

### Phase 1: AI/ML Pathogen Detection Pipeline (Weeks 1 to 2)
* **Objective:** Replace physical color reflectance heuristics with a production-grade clinical leaf pathology pipeline.
* **Key Deliverables:**
  1. Acquire and annotate 2,500+ mulberry leaf disease images (CSRTI Mysore & Ramanagara field surveys).
  2. Train YOLOv8 nano/small object detection model for lesion localization.
  3. Implement GLCM texture and color moment feature extractor.
  4. Train multi-class SVM classifier (Leaf Spot, Powdery Mildew, Rust, Tukra).
  5. Deploy `pathogen_service.py` in FastAPI with Disease Severity Index (DSI) calculation.
* **Effort:** 88 Hours | **Dependencies:** None | **Priority:** **P0**

### Phase 2: Persistence & Data Architecture (Weeks 3 to 4)
* **Objective:** Enable stateful data persistence for rearers, batches, scan histories, and climate records.
* **Key Deliverables:**
  1. Configure SQLAlchemy 2.0 connection pool with SQLite (development) and PostgreSQL (production).
  2. Define ORM models: `Farmer`, `RearingBatch`, `LeafScanHistory`, `ClimateLog`.
  3. Setup Alembic database migration scripts.
  4. Implement Repository pattern for clean database decoupling in FastAPI.
* **Effort:** 24 Hours | **Dependencies:** None | **Priority:** **P1**

### Phase 3: Farmer Authentication & User Management (Week 4)
* **Objective:** Provide frictionless, passwordless authentication designed specifically for rural sericulturists.
* **Key Deliverables:**
  1. Implement mobile number OTP generation and validation endpoint.
  2. Issue secure JWT access and refresh tokens.
  3. Farmer profile management with preferred language, district, and rearing capacity.
  4. Secure all private batch management endpoints with HTTP Bearer dependencies.
* **Effort:** 16 Hours | **Dependencies:** Phase 2 | **Priority:** **P1**

### Phase 4: Frontend Visualization & Diagnostics Enhancement (Weeks 5 to 6)
* **Objective:** Connect frontend UI with the newly developed pathogen inference and batch persistence APIs.
* **Key Deliverables:**
  1. Upgrade Next.js to `>=14.2.21` or `15.x` to resolve framework security advisories.
  2. Develop `LesionCanvas.js` component to render interactive YOLO bounding boxes and tooltips.
  3. Build Farmer Batch Dashboard (`/dashboard`) with active batch cards, instar stage trackers, and feeding alerts.
  4. Integrate chemical and organic fungicide treatment recommendation modals.
* **Effort:** 35 Hours | **Dependencies:** Phase 1, Phase 2, Phase 3 | **Priority:** **P0**

### Phase 5: Rural Accessibility & Multilingual Voice (Weeks 6 to 7)
* **Objective:** Make SILKMITRA AI completely accessible in remote rearing sheds with zero internet and for farmers with limited literacy.
* **Key Deliverables:**
  1. Configure Progressive Web App (PWA) with `manifest.json` and service worker caching.
  2. Cache core rearing calculations, symptom identification guides, and translation dictionaries for 100% offline usage.
  3. Integrate Web Speech API audio reader (`AudioReaderButton.js`) in Hindi, Kannada, and Marathi.
* **Effort:** 18 Hours | **Dependencies:** Phase 4 | **Priority:** **P1**

### Phase 6: Field Validation & Agronomic Calibration (Weeks 7 to 8)
* **Objective:** Validate AI model outputs against real-world sericulture farming outcomes in Karnataka and Maharashtra.
* **Key Deliverables:**
  1. Run 30-day field validation pilot with 20 active sericulture farmers in Ramanagara and Kolar.
  2. Compare Random Forest yield predictions against actual harvested cocoon weights; calibrate model weights.
  3. Test pathogen detection accuracy against on-site sericulture extension officers' clinical evaluations.
  4. Integrate live cocoon auction prices from major government Silk Mandis (Ramanagara Silk Market).
* **Effort:** 16 Hours | **Dependencies:** Phase 4 | **Priority:** **P1**

### Phase 7: Production Cloud Deployment & CI/CD (Weeks 8 to 9)
* **Objective:** Transition SILKMITRA AI from local development servers to high-availability, auto-scaling cloud infrastructure.
* **Key Deliverables:**
  1. Author production multi-stage `Dockerfile` for Next.js frontend and FastAPI backend.
  2. Setup `docker-compose.yml` orchestrating Frontend, Backend, PostgreSQL, and Redis.
  3. Configure GitHub Actions CI/CD pipeline running Pytest, Next.js build checks, and automated staging deployment.
  4. Configure SSL/TLS certificates, domain DNS, and Cloudflare CDN caching.
* **Effort:** 8 Hours | **Dependencies:** All previous phases | **Priority:** **P2**

---

## 3. Critical Path & Risk Management

| Risk Description | Severity | Likelihood | Mitigation Strategy |
| :--- | :---: | :---: | :--- |
| **Lack of Sufficient Annotated Mulberry Disease Images** | High | Medium | Partner with CSRTI Mysore research libraries; augment training set using synthetic diffusion models and standard rotation/crop/color jitter transforms. |
| **Heavy Deep Learning Model Latency on Low-End Devices** | High | Low | Export YOLOv8 to INT8 quantized ONNX runtime; run heavy inference on backend cloud server rather than farmer's mobile browser. |
| **Spotty Rural Internet Connectivity in Rearing Sheds** | Medium | High | Implement PWA service workers and local caching so core agronomic formulas and DFL calculators run client-side without network calls. |
| **Low Literacy Among Rural Sericulturists** | High | High | Deliver information visually through colored indicators and provide one-click audio readouts in native dialects (Kannada, Marathi, Hindi). |

---

## 4. Immediate Next Step (Recommendation for Next Turn)

The immediate recommended engineering step is to initiate **Phase 1 (AI/ML Pathogen Pipeline)**:
1. Create `backend/app/ml/train_yolo.py` and `backend/app/ml/train_svm.py` scaffolding.
2. Structure the data directories (`backend/data/raw/`, `backend/data/processed/`, `backend/data/annotations/`).
3. Create `backend/app/services/pathogen_service.py` to establish the contract between FastAPI and the future deep learning inference engine.

