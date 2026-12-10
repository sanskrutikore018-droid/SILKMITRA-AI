# SILKMITRA AI — YOLOV8N MODEL VALIDATION REPORT

**Model Artifact:** [`backend/app/ml/yolo_foliar_disease.pt`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yolo_foliar_disease.pt)  
**Training Script & Meta:** [`train_yolo_disease_model.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/train_yolo_disease_model.py), [`yolo_foliar_disease_meta.json`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yolo_foliar_disease_meta.json)

---

## 1. Dataset & Annotation Verification

- **Source Dataset:** `plant-disease-clean-v1` (Hugging Face / `CC BY 4.0`).
- **Verified Splits:** `train: 1,328`, `valid: 284`, `test: 284` (`1,896` total images; `4,242` bounding boxes).
- **Integrity Audit:** `0` corrupt images, `0` missing `.txt` label files, `0` invalid `[0, 1]` bounding boxes, `0` exact `SHA-256` split overlap across `train`, `valid`, and `test`.
- **Taxonomic Scope Check:** **`17` non-mulberry plant classes** (Apple, Bell Pepper, Corn, Potato, Squash, Tomato, Grape). **`0` mulberry leaves or mulberry disease annotations exist.**

---

## 2. Independent Held-Out Test Metrics (`N=284` Non-Mulberry Images)

Training executed `3` CPU epochs at `320×320`, `batch_size=16`, AdamW (`lr0=0.001`), duration `602.4s`:

| Metric | Measured Score | Percentage | Assessment |
| :--- | :---: | :---: | :--- |
| **Precision (Box)** | **`0.2668`** | `26.68%` | Low detection precision |
| **Recall (Box)** | **`0.2386`** | `23.86%` | Misses ~76% of ground-truth lesions |
| **mAP@50 (Box)** | **`0.1123`** | `11.23%` | Severely under-trained / low localization accuracy |
| **mAP@50-95 (Box)** | **`0.0696`** | `6.96%` | Loose spatial box alignment |

---

## 3. Pipeline Integration & Scientific Verdict

- **Backend Integration (`leaf_analysis.py` + `yolo_detector.py`):** Runs `detect_foliar_regions(img, conf_threshold=0.20)` as Stage 1 ROI localization, forwarding detected crops cleanly to the mulberry 48-D SVM (`extract_and_classify_candidate_regions`).
- **UI Honesty Compliance:** Frontend (`YoloVisualization.js`) explicitly labels Stage 1 boxes `"Experimental Computer Vision Localization"` and clarifies that clinical diagnosis comes solely from Stage 2 48-D SVM (`classification` vs `proposal`).
- **Scientific Verdict:** **NOT Validated for Mulberry Disease Detection.** Requires annotated field mulberry lesion datasets (`Cerotelium fici`, `Cercospora moricola`, `Phyllactinia corylea`, Tukra), GPU training for adequate epochs (`>=50–100`), full `640×640` resolution, and per-class AP validation on an independent Indian mulberry test set.
