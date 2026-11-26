# SILKMITRA AI — Frontend Remaining Work & Technical Specification

**Document Version:** 1.0.0  
**Audit Date:** November 24, 2026  
**Auditor:** Senior Frontend Architect & UI/UX Systems Specialist  
**Framework:** Next.js 14.2.15 (React 18.3.1), Tailwind CSS 3.4.1, Framer Motion 11.11.9  
**Current Module Completion:** **75%**

---

## 1. Executive Summary

The SILKMITRA AI frontend currently provides a high-aesthetic, cinematic opening page inspired by editorial storytelling, paired with responsive subpages for Leaf Analysis, Climate Monitoring, Yield Prediction, Rearing Recommendations, About, and How It Works. All 4 languages (**English, Hindi, Kannada, Marathi**) are fully synchronized using React Context with local storage persistence.

The remaining **25% of frontend development** focuses on:
1. Transforming physical leaf image diagnostics into an **interactive visual bounding box and lesion inspection tool**.
2. Adding a **historical rearing batch manager and dashboard** so farmers can log silkworm batches from egg hatching to cocoon harvest.
3. Enabling **Progressive Web App (PWA) offline caching** and **multilingual audio voice-over** for rural sericulturists with limited literacy and internet connectivity.
4. Upgrading Next.js to patch known upstream framework advisories.

---

## 2. Inventory of Implemented vs. Incomplete Frontend Features

| Frontend Feature / Page | Current Status | Implemented Elements | Incomplete / Required Elements |
| :--- | :---: | :--- | :--- |
| **Hero & Landing Page** (`/`) | **100% Done** | Full-screen visual composition, editorial typography, quick-analysis panels, multilingual navigation. | None. Design is locked and operational. |
| **Multilingual Switching** | **100% Done** | `LanguageContext` persists in `localStorage`; live translation of all headings, buttons, and dynamic API strings. | Audio speech synthesis for voice readouts. |
| **Climate Page** (`/climate-analysis`) | **90% Done** | Live Open-Meteo weather card, GPS geolocation, district selector, temperature/humidity sericulture status. | 7-day micro-climate rearing forecast timeline chart. |
| **Yield Prediction** (`/yield-prediction`) | **90% Done** | Input forms for DFLs, mulberry variety, silkworm breed, season, soil type; live Scikit-Learn prediction. | Historic yield comparison chart and regional benchmark visualizer. |
| **Rearing Advisory** (`/recommendations`) | **90% Done** | DFL batch calculations, egg count, leaf requirement, tray area, bottleneck alerts. | Interactive 5-instar timeline tracker with feeding schedule reminders. |
| **Leaf Analysis UI** (`/leaf-analysis`) | **60% Done** | Drag-and-drop file upload, image preview, ExG index, green coverage bar, RGB/HSV channels, dominant colors. | **Interactive Bounding Box Lesion Canvas**, disease severity heatmap overlay, treatment chemical dosage modal. |
| **Farmer Batch Dashboard** (`/dashboard`) | **0% Missing** | Not implemented. | Batch creation wizard, rearing log, molting tracker, cocoon harvest yield logger, PDF export. |
| **PWA & Offline Support** | **0% Missing** | Standard responsive web application. | `manifest.json`, Service Worker caching (`workbox`), offline diagnostic mode. |
| **Audio Voiceover Assistant** | **0% Missing** | Visual text in 4 languages. | Web Speech API / TTS integration for Hindi, Kannada, and Marathi readouts. |

---

## 3. Detailed Technical Specifications for Incomplete Features

### Feature 1: Bounding Box & Lesion Canvas Viewer (P0 — Critical)
* **Target File:** `src/components/LesionCanvas.js` (New Component) & integration into `src/app/leaf-analysis/page.js`.
* **Objective:** When the backend YOLO/SVM pathogen detection service returns detected lesion coordinates (`[ymin, xmin, ymax, xmax]`, class label, confidence score), render an interactive HTML5 canvas overlay on top of the uploaded mulberry leaf image.
* **Requirements:**
  * Render colored bounding boxes:
    * Red: *Cercospora Leaf Spot*
    * Orange: *Leaf Rust*
    * White/Yellow: *Powdery Mildew*
    * Purple: *Tukra (Mealybug infestation)*
  * Interactive tooltip on box hover showing disease name in active language, lesion area percentage, and confidence score ($>85\%$).
  * Zoom and pan capabilities for microscopic inspection of leaf veins.

### Feature 2: Historical Rearing Batch Tracker & Dashboard (P1 — High)
* **Target Files:** `src/app/dashboard/page.js` & `src/components/BatchTracker.js`.
* **Objective:** Provide rearers with a persistent management dashboard to track their active crop.
* **Requirements:**
  * Active Batch Card: DFL count, brushing date, current instar stage (1st Instar through 5th Instar / Spinning).
  * Daily Leaf Consumption Tracker: Visual progress bar comparing planned vs. actual leaf feeding.
  * Environmental Alert Pill: Real-time warning if current rearing room temperature or humidity deviates from the safe range for the active instar.
  * Harvest Summary & Profitability Calculator: Cocoon weight (kg) harvested, local Mandi rate per kg (e.g. Ramanagara Market), net revenue calculation.

### Feature 3: Progressive Web App (PWA) Offline Rearing Guide (P1 — High)
* **Target Files:** `public/manifest.json`, `public/sw.js`, `next.config.js`.
* **Objective:** Enable the web app to be installed on Android/iOS smartphones and function offline in remote rural rearing sheds.
* **Requirements:**
  * Service worker caching for all core UI assets, translation dictionaries, and CSB rearing benchmark tables.
  * Offline fallback: If internet is lost, farmers can still calculate DFL feed requirements, tray spacing, and view disease symptom identification guides.
  * Install banner ("Add SILKMITRA AI to Home Screen").

### Feature 4: Multilingual Voice-Over / Speech Synthesis (P2 — Medium)
* **Target File:** `src/components/AudioReaderButton.js`.
* **Objective:** Sericulture rearers frequently operate in high-humidity rearing sheds with mulberry juice on their hands, and many have limited literacy. An audio button allows hands-free listening.
* **Requirements:**
  * Web Speech API (`window.speechSynthesis`) integration.
  * Voice synthesis support for:
    * `hi-IN` (Hindi)
    * `kn-IN` (Kannada)
    * `mr-IN` (Marathi)
    * `en-IN` (Indian English)
  * One-click speaker button on diagnosis results and climate warnings to read out critical advice aloud.

### Feature 5: Framework Security Upgrade (P0 — Security Advisory)
* **Target File:** `package.json`.
* **Objective:** Upgrade Next.js from `14.2.15` to patched release `>=14.2.21` or `15.x` to resolve upstream advisory.
* **Command:** `npm install next@latest react@latest react-dom@latest`.

---

## 4. Priority, File Paths & Effort Estimates

| Task ID | Feature Description | Target Files | Priority | Est. Hours |
| :---: | :--- | :--- | :---: | :---: |
| **FE-01** | Interactive Bounding Box Canvas for Leaf Lesions | `src/components/LesionCanvas.js`<br>`src/app/leaf-analysis/page.js` | **P0** | 12 hrs |
| **FE-02** | Next.js Security Package Upgrade & Compatibility Test | `package.json`<br>`next.config.js` | **P0** | 3 hrs |
| **FE-03** | Historical Batch Management Dashboard | `src/app/dashboard/page.js`<br>`src/components/BatchCard.js` | **P1** | 16 hrs |
| **FE-04** | PWA Manifest, Service Worker & Offline Fallback | `public/manifest.json`<br>`public/sw.js` | **P1** | 8 hrs |
| **FE-05** | Multilingual Audio Readout (Web Speech API) | `src/components/AudioReaderButton.js` | **P2** | 6 hrs |
| **FE-06** | 7-Day Micro-Climate Forecast Chart Component | `src/components/ClimateForecastChart.js` | **P2** | 8 hrs |
| **TOTAL** | | | | **53 hrs** |

