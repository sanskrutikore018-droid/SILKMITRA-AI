# Phase 3: YOLO Dataset Validation Report

**Evaluated Local Dataset:** `SILKMITRA_DATA/02_extracted_datasets/yolo_plant_disease/dataset`  
**External Search Evaluated:** Zenodo Open API, GitHub API (`pinkey-kavar-bika/mulberry-leaf-disease-detection-yolov11`), Mendeley Data API, Figshare API, and empty local `SILKMITRA_DATA/02_extracted_datasets/roboflow_mulberry`.

---

## 1. Local YOLO Dataset Audit (`yolo_plant_disease/dataset`)

| Property | Observed Finding | Scientific Impact |
|---|---|---|
| **Total Images** | **1,896** (`1,328 train`, `284 val`, `284 test`) | Valid split alignment (0 corrupt, 0 cross-split SHA duplicates) |
| **Total Bounding Boxes** | 4,242 | Clean YOLO TXT coordinates |
| **Classes Present** | **17 non-mulberry plant classes** (Apple, Bell pepper, Corn, Potato, Squash, Tomato, Grape) | **CRITICAL DOMAIN GAP:** Contains **`0` mulberry disease classes** |

---

## 2. Public Mulberry Lesion Object-Detection Search Audit

Programmatic search of open repositories revealed:
1. **Zenodo Records (`7495752`, `7912030`, `7193953`):** Returned `200 OK`, containing **PDF manuscripts only** (`IJISRT22DEC540.pdf`, `IJISRT23APR1763.pdf`, `38(204-208).pdf`), with zero downloadable YOLO image/annotation archives.
2. **GitHub (`pinkey-kavar-bika/mulberry-leaf-disease-detection-yolov11`):** Contains `yolo11n-cls.pt` (image-level classification weights), **not** lesion bounding-box training datasets.
3. **Mendeley Data API:** Returned `HTTP 401 oauth/NOT_AUTHORIZED` for unauthenticated automated requests (login/browser export required; no silent auth bypass performed).
4. **Local `roboflow_mulberry/`:** Empty (`0` files).

---

## 3. Conclusion

No verified, open-license **mulberry lesion bounding-box dataset** (`Leaf Rust`, `Leaf Spot`, `Powdery Mildew`, `Tukra`) is currently available locally without manual annotated data collection or authenticated dataset procurement. In accordance with scientific integrity rules, synthetic bounding boxes were **not** generated from leaf-level labels.
