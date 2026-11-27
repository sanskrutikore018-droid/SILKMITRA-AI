# SILKMITRA AI — CURRENT STATUS & TECHNICAL AUDIT
## Baseline Audit, Capability Classification & Implementation Roadmap

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Tagline:** Your Intelligent Companion for Sericulture  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Active Git Branch:** `yolo-development` (Commit `24c988f`)  
**Audit Timestamp:** November 27, 2026  
**Auditor Roles:** Senior AI/ML Engineer, Computer Vision Researcher, Agricultural Technology Specialist, FastAPI Backend Developer, Next.js Frontend Architect  

---

## 1. Executive Overview

SILKMITRA AI is an integrated agricultural decision-support platform designed to assist Indian sericulture rearers, chawki centers, and extension officers. This audit assesses every component across frontend user experience, backend APIs, machine learning pipelines, datasets, sericultural agronomic logic, and security.

### Core Architecture Status:
* **Frontend Framework:** Next.js 16.4.6 (App Router), React 19.3.1, Tailwind CSS 3.4.17.
* **Backend Framework:** FastAPI 0.115.11 running under Uvicorn 0.34.0 (Port 8001).
* **Computer Vision & ML:** 
  - 48-D Handcrafted Feature Extractor (HSV/LAB, GLCM, Hu Moments, Reflectance) + SVM Classifier (`disease_svm_model.joblib`).
  - Ultralytics YOLOv8n object detector (`yolo_foliar_disease.pt`) for candidate lesion proposal.
  - Random Forest Regressor (`yield_model.joblib`) for cocoon yield estimation.
* **External APIs:** Open-Meteo REST Weather API (live, non-credentialed).
* **Automated Unit Tests:** 21 passed of 21 tests in `backend/tests/`.
* **Prerendered Routes:** 10 static routes generated cleanly via `next build`.

---

## 2. Comprehensive Feature Inventory & Classification

Every system capability is classified under one of the five required states:
1. **Fully implemented** (Functionally complete, verified, robust)
2. **Implemented but requires improvement** (Working in code, but needs refinement, explainability, or UX tuning)
3. **Experimental** (Prototype stage, heuristic, or trained on non-target/synthetic data)
4. **Not implemented** (Planned capability not yet present in codebase)
5. **Requires real-world validation** (Mathematically sound, but unverified on real farm production cohorts)

| Feature / Subsystem | Current Implementation | Audit Classification | Detailed Technical Findings & Required Action |
|---|---|:---:|---|
| **Next.js 16 / React 19 Shell** | App Router, SSR, 10 static prerendered routes | **Fully implemented** | Clean production build. Zero SSR hydration leaks. |
| **Mobile-First Responsive UI** | Responsive grid, touch targets, hamburger drawer | **Implemented but requires improvement** | Camera upload active; improve touch accessibility on secondary screens. |
| **Multilingual Switcher** | 276 keys across EN, HI, KN, MR (100% parity) | **Fully implemented** | Fully wired across all primary and secondary routes. |
| **Direct Camera Gating** | HTML5 `capture="environment"` in `ImageUpload.js` | **Fully implemented** | Activates rear camera directly on Android/iOS smartphones. |
| **Image Upload Security** | 5 MB upload ceiling, in-memory PIL validation | **Fully implemented** | Rejects oversized (413) and non-image/corrupt (400) payloads safely. |
| **48-D Foliar Feature Extractor** | HSV/LAB moments, GLCM $d=1, 2$, Hu moments, ExG/ExR | **Fully implemented** | Preprocessing is 100% identical in training and inference. |
| **SVM Foliar Pathology Model** | `disease_svm_model.joblib` (RBF kernel, 48-D) | **Fully implemented** | 97.21% test accuracy on held-out BSDB Rajshahi dataset (Healthy, Rust, Spot). |
| **Uncertainty & Rejection Gate** | Model confidence thresholding | **Implemented but requires improvement** | Needs explicit cutoff to reject out-of-domain or ambiguous leaves. |
| **Tukra Symptom Separation** | Handled in data collection schemas | **Implemented but requires improvement** | Must explicitly differentiate mealybug insect damage from fungal disease. |
| **Powdery Mildew Detection** | Absent from dataset | **Not implemented** | No training imagery currently exists in local dataset; must not claim detection. |
| **YOLOv8 Foliar Detector** | `yolo_foliar_disease.pt` (3.2M params) | **Experimental** | Trained 3 epochs on non-mulberry crops ($mAP_{50} = 11.23\%$). Functions as ROI visualizer only. |
| **Open-Meteo Weather Client** | Geocodes sericulture districts and fetches live temp/RH | **Fully implemented** | Reliable live weather integration with fallback handling. |
| **Outdoor vs Microclimate Warning**| Evaluates ambient temp/humidity against CSB rules | **Implemented but requires improvement** | Must clearly distinguish outdoor weather station readings from rearing room beds. |
| **Rearing Capacity ("How Many Silkworms?")** | $11.5\text{ kg leaf/DFL}$, $4.5\text{ sq ft/DFL}$, $450\text{ larvae/DFL}$ | **Requires real-world validation** | CSB formulas verified; needs dynamic breed multipliers and instar differentials. |
| **Explainability ("Why This Recommendation?")** | Step-by-step mathematical reasoning steps | **Fully implemented** | Highlights leaf vs space limiting constraints with plain-language steps. |
| **Random Forest Yield Model** | `yield_model.joblib` trained on 80 synthetic records | **Experimental** | Actual held-out MAE is 5.82 kg. Must be clearly disclaimed as synthetic. |
| **Verified Sericulture Knowledge Base** | Dispersed agronomic constants | **Implemented but requires improvement** | Needs structured source register and contextual retrieval with citations. |
| **Farmer Data Collection API** | `POST /api/v1/farmer/collect-sample` with EXIF stripping | **Fully implemented** | Strips GPS, stores district-level privacy records in `manifest.json`. |
| **Expert Pathologist Review API** | `GET /api/v1/expert/samples`, `POST /api/v1/expert/verify` | **Fully implemented** | Supports two-tier pathologist certification and note attachment. |
| **Farmer History Tracking** | Structured manifest backend | **Implemented but requires improvement** | Needs lightweight client-side local session view for farmers to review past rearings. |

---

## 3. Discrepancies, Obsolete Artifacts & Technical Debt

1. **YOLO Target Class Misalignment:** The YOLO model weights (`yolo_foliar_disease.pt`) detect general crop classes (tomato, potato, apple). While useful for bounding-box UI demonstrations, it must not be represented as an autonomous mulberry disease classifier.
2. **Yield Estimation Dataset Ceiling:** The 80-record synthetic CSV (`sample_yield_data.csv`) is biologically plausible but lacks farm-level heterogeneity (soil nutrients, irrigation frequency, farmer rearing skill, cocoon shell percentage).
3. **Absence of Powdery Mildew and Tukra Training Data:** The primary dataset (BSDB Rajshahi) contains only Healthy, Rust, and Spot. The system must explicitly reject or flag symptoms outside these 3 classes rather than forcing a false classification.

---

## 4. Master Implementation Roadmap & Priority Matrix

| Phase | Milestone / Task | Priority | Estimated Effort | Target Deliverable |
|---|---|:---:|:---:|---|
| **Phase 1** | Project Audit & Current Status Report | **P0 (Critical)** | Completed | `SILKMITRA_CURRENT_STATUS.md` |
| **Phase 2** | Public Research Dataset Investigation & Provenance | **P0 (Critical)** | High | `DATASET_SOURCES_AND_LICENSES.md`, updated `DATASET_AUDIT_REPORT.md` |
| **Phase 3** | Proper Dataset Management System & Manifest Hierarchy | **P1 (High)** | Medium | `data/raw`, `data/processed`, metadata register |
| **Phase 4** | Foliar Vision Uncertainty Rejection & Tukra Separation | **P0 (Critical)** | High | Uncertainty gate ($P < 0.60$), Tukra pest advisory, `MODEL_COMPARISON_REPORT.md` |
| **Phase 5** | Climate Intelligence & Rearing Room Disclaimer | **P1 (High)** | Low | Outdoor vs rearing room microclimate disclaimer |
| **Phase 6** | Upgraded Rearing Capacity Engine & Knowledge Integration | **P0 (Critical)** | Medium | Breed-specific feed factors, Chawki vs Late-age breakdown |
| **Phase 7** | Cocoon Yield Model Refinement & Synthetic Disclaimers | **P1 (High)** | Low | Prominent experimental disclaimers, multi-factor schema |
| **Phase 8** | Verified Sericulture Knowledge Base & Source Register | **P0 (Critical)** | High | `SERICULTURE_KNOWLEDGE_SOURCES.md`, CSB/CSRTI citations |
| **Phase 9** | Farmer History & Privacy-Preserving Client Tracker | **P2 (Medium)** | Medium | Local storage history component & API integration |
| **Phase 10**| Testing, Verification, Builds & Final Documentation Suite | **P0 (Critical)** | High | 9 formal documents, 100% passing tests |
