# SILKMITRA AI — References, Citations & License Attribution

## 1. Scientific & Sericulture Domain References

1. **Central Silk Board (CSB) & Central Sericultural Research and Training Institute (CSRTI), Mysuru**
   - *CSRTI Mysuru Package of Practices for Mulberry Cultivation & Silkworm Rearing* (Chawki 26–28°C / 80–85% RH; Late-Age 23–26°C / 70–75% RH; Bed Disinfection using 2.5% Bleaching Powder in 0.3% Slaked Lime; Vijetha/Ankush bed disinfectants @ 3–4 g/sq ft).
   - *Foliar Diseases of Mulberry and their Management* (CSB Pamphlet No. 42 / CSRTI-M Technical Bulletin):
     - **0.1–0.2% Carbendazim (Bavistin 50% WP):** 5–7 days safe waiting period before feeding.
     - **0.2% Mancozeb (Dithane M-45 75% WP):** 10 days safe waiting period before feeding.
     - **0.1% Carbendazim + 0.01% Plantomycin:** 15 days safe waiting period before feeding.
2. **Rajan, R. K., & Himantharaj, M. T. (2005).** *Silkworm Rearing Technology*. Central Silk Board / CSRTI Mysuru (Shoot-harvest gross biomass reference vs plucked-leaf 100-DFL norms).
3. **Mulberry Leaf Dataset & Associated Literature:**
   - Md. Nahiduzzaman (`nahiduzzaman13`), *Mulberry Leaf Dataset*, Bangladesh Sericulture Development Board (BSDB), Rajshahi, Bangladesh (Mirganj, Bagha, Vodra). Kaggle CC0-1.0.
   - Nahiduzzaman et al., *"Deep learning based approach for detection of mulberry leaf diseases"*, *Frontiers in Plant Science* (2023), DOI: `10.3389/fpls.2023.1175515`.
   - *"Mulberry Leaf Disease Recognition and Classification Using Deep CNN"*, *IEEE Access* (2024), DOI: `10.1109/ACCESS.2024.3407153`.
4. **Plant Foliar Lesion Localization Context:**
   - PlantDoc-derived multi-crop foliar disease benchmark (`1,896` images across 17 general crop classes) used strictly as Stage-1 spatial candidate ROI proposer (`yolo_foliar_disease.pt`).

## 2. External Meteorological Service

- **Open-Meteo Weather Forecast API** (`https://api.open-meteo.com/v1/forecast`): Keyless real-time meteorological telemetry (`temperature_2m`, `relative_humidity_2m`, `weather_code`, `wind_speed_10m`, `precipitation`), supplemented by verified regional offline hub normals for 13 Indian sericulture districts.

## 3. Open-Source License Selection & Third-Party Audit

SILKMITRA AI is released under **GNU Affero General Public License v3.0 (`AGPL-3.0`)** in [`LICENSE`](../LICENSE) because its object-detection pipeline (`backend/app/ml/yolo_detector.py`) integrates **Ultralytics YOLOv8** (`ultralytics>=8.1.0`, licensed under AGPL-3.0).

| Component / Dependency | Upstream License | Compatibility with `AGPL-3.0` |
|---|---|---|
| **Ultralytics (`yolov8n`)** | `AGPL-3.0` | Exact match (requires AGPL-3.0 compatibility when redistributed or served over network without enterprise license) |
| **Next.js, React, FastAPI, Pydantic, HTTPX, Requests, Pytest, Pillow** | `MIT` / `HPND` / `Apache-2.0` | Compatible (permissive) |
| **PyTorch, TorchVision, NumPy, Pandas, Scikit-learn, SciKit-Image, Joblib** | `BSD-3-Clause` | Compatible (permissive) |
| **OpenCV (`cv2`)** | `Apache-2.0` | Compatible (permissive) |
| **Kaggle Mulberry Leaf Dataset** | `CC0-1.0` Public Domain | Compatible (public domain; image weights trained cleanly from CC0 source; full raw 10.65 GB ZIP excluded via `.gitignore` due to size constraints) |

*(Note: If Ultralytics YOLOv8 were decoupled or replaced with a permissively licensed detector in a future release, the remaining SILKMITRA AI application code could alternatively be dual-licensed or released under MIT/ISC.)*
