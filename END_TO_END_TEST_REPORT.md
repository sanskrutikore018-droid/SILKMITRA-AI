# SILKMITRA AI — END-TO-END TEST REPORT

**Test Date:** 2026-12-10  
**Tested Environment:** Production Next.js (`npm run build && npm run start` on `http://localhost:3000`) + FastAPI Uvicorn (`http://127.0.0.1:8001`)  
**Browser Engine:** Clean extension-free Chromium/Edge via Playwright (`--disable-extensions`)

---

## 1. Suite 1: Complete Production Farmer Workflow (`verify_production_e2e.mjs` — **PASSED in 17s**)

| Step | Scenario Verified | Observed Result |
| :---: | :--- | :--- |
| **1** | Backend endpoints (`GET /health`, `/ready`, `/docs`, `/api/v1/knowledge`, `/api/v1/farmer/history`) | All returned **HTTP `200`**. |
| **2** | Direct API leaf upload (`POST /api/v1/leaf-analysis` with `SMPL_03ebfe9e15.jpg`) & invalid upload (`bad.txt`) | Valid image -> **HTTP `200`** (`SVM: Uncertain / Inconclusive`, `2` YOLO ROI boxes); invalid `.txt` -> rejected **HTTP `400`**. |
| **3** | Switch UI language to Hindi (`हिंदी`) on homepage `/` | `document.documentElement.lang === "hi"`; Navbar, Hero, and labels switched to Hindi. |
| **4** | Client invalid/oversized upload (`bad_upload.txt` & `5.4 MB` dummy JPEG) | Blocked cleanly on client (`role="alert"` error displayed in Hindi; zero wasted backend POSTs). |
| **5** | Upload real mulberry photo & run Leaf Analysis on `/` | Rendered YOLOv8n ROI boxes & 48-D SVM diagnostics (`HTTP 200`). |
| **6** | Switch Climate district selector to `Mysuru` | Sent `?location=Mysuru` (`HTTP 200`) and rendered updated `ClimateCard`. |
| **7** | Rapid double-click Rearing Capacity prediction (`1150 kg`, `450 sq ft`) | Fired strictly **1** `POST /api/v1/rearing-capacity` request, rendered **1** `52,272` result card, and synced **Hindi** `FarmerDashboard` executive summary & action plan cleanly. |
| **8** | Interactive AI Assistant (`सर/पत्ते पीले...` in Hindi) | `POST /api/v1/assistant/chat` returned **HTTP `200`** Hindi guidance with CSB citation. |
| **9** | History & Compare Tab | Loaded persisted SQLite sessions (`GET /api/v1/farmer/history`) and executed side-by-side comparison. |
| **10** | Secondary Routes (`/about`, `/how-it-works`) & Console/Hydration | Both HTTP **`200`**; **`0` `fdprocessedid`**, **`0` hydration errors**, **`0` console/page errors**, **`0` unexpected API errors**. |

---

## 2. Suite 2: Formula, Multi-Page, 4-Language & Responsive Matrix (`verify_final_acceptance.mjs` — **PASSED in 21s**)
- **Formula Verification Cases A–F (`/yield-prediction`):**
  - `1100 kg / 400 sq ft` -> **`50,000`**
  - `2200 kg / 400 sq ft` -> **`50,000`**
  - `1100 kg / 800 sq ft` -> **`50,000`**
  - `550 kg / 400 sq ft` -> **`25,000`**
  - `1150 kg / 450 sq ft` -> **`52,272`**
  - `20000 kg / 400 sq ft` (with `0°C` client check -> `25°C`) -> **`50,000`**
- **`/leaf-analysis` & `/recommendations`:** File Remove + same-file re-selection, invalid `.txt` replacement check, live SVM + YOLO inference, and single unified capacity output verified.
- **4-Language UI Switch:** Verified `हिंदी` -> `ಕನ್ನಡ` -> `मराठी` -> `English`.
- **Responsive Overflow Check:** Verified **`0` horizontal overflow** at `375px`, `390px`, `768px`, `1024px`, `1280px`, and `1440px` across `/`, `/yield-prediction`, `/recommendations`, `/leaf-analysis`, and `/climate-analysis`.
