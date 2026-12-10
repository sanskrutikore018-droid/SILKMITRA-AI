# Phase 3: YOLO Training & Evaluation Experiments

**Experiment Script:** `backend/app/ml/experiments_yolo.py`  
**Results JSON:** `backend/app/ml/yolo_experiment_results.json`  
**Model Artifact Evaluated:** `backend/app/ml/yolo_foliar_disease.pt` (YOLOv8n, `6.17 MB`, `3,141,891` parameters, `8.7 GFLOPs` at `320x320`, 3 CPU epochs on `yolo_plant_disease/dataset`).

---

## 1. Decision Against Retraining YOLO Without Mulberry Bounding Boxes

Because **0 verified mulberry bounding-box annotations** exist locally, retraining YOLO11n or YOLOv8n on non-mulberry PlantDoc crops or pseudo-labeled boxes would not create a valid mulberry lesion detector. Instead, we executed two reproducible benchmarks on `yolo_foliar_disease.pt`:
1. Full **in-domain test evaluation** (`n=284`, `599` instances across 17 general crop classes).
2. **Independent cross-domain evaluation** on our held-out **Kaggle Mulberry Test Set** (`n=163`).

---

## 2. In-Domain General Plant Disease Test Results (`n=284`, `imgsz=320`)

- **Overall Precision:** `0.2668`
- **Overall Recall:** `0.2386`
- **Overall mAP50:** `0.1123`
- **Overall mAP50-95:** `0.0696`
- **Per-Image Speed (`imgsz=320` CPU):** `1.06 ms` preprocess + `43.84 ms` inference + `4.91 ms` postprocess (`49.81 ms/img` pipeline; `178.80 ms` standalone `PIL.Image` dummy call).

### Per-Class AP Breakdown (All 17 Classes Measured)

| ID | General Plant Class | Precision | Recall | AP50 | AP50-95 |
|---:|---|---:|---:|---:|---:|
| 0 | Apple Scab Leaf | 0.0916 | 0.1739 | 0.0599 | 0.0410 |
| 1 | Apple rust leaf | 1.0000 | 0.0000 | 0.0217 | 0.0115 |
| 2 | Bell_pepper leaf spot | 1.0000 | 0.0000 | 0.0370 | 0.0251 |
| 3 | Corn Gray leaf spot | 0.1326 | 0.6667 | 0.1838 | 0.1171 |
| 4 | Corn leaf blight | 0.2290 | 0.7389 | **0.3275** | **0.2085** |
| 5 | Corn rust leaf | 0.1753 | 0.7972 | 0.2483 | 0.2038 |
| 6 | Potato leaf early blight | 0.1114 | 0.0667 | 0.0346 | 0.0228 |
| 7 | Potato leaf late blight | 0.2536 | 0.0312 | 0.0651 | 0.0408 |
| 8 | Squash Powdery mildew leaf | 0.0861 | 0.7667 | 0.3044 | 0.1690 |
| 9 | Tomato Early blight leaf | 0.0000 | 0.0000 | 0.0234 | 0.0139 |
| 10 | Tomato Septoria leaf spot | 0.0000 | 0.0000 | 0.0852 | 0.0389 |
| 11 | Tomato leaf bacterial spot | 0.1336 | 0.2571 | 0.1466 | 0.1101 |
| 12 | Tomato leaf late blight | 0.0773 | 0.2143 | 0.0674 | 0.0449 |
| 13 | Tomato leaf mosaic virus | 1.0000 | 0.0000 | 0.0284 | 0.0110 |
| 14 | Tomato leaf yellow virus | 0.1563 | 0.3000 | 0.1447 | 0.0522 |
| 15 | Tomato mold leaf | 0.0460 | 0.0233 | 0.0169 | 0.0130 |
| 16 | grape leaf black rot | 0.0429 | 0.0195 | 0.1148 | 0.0602 |
