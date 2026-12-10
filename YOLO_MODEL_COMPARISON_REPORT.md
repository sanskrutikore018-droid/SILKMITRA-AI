# Phase 3: YOLO Cross-Domain & Model Comparison Report

**Evaluation Data:** Held-out Kaggle Mulberry Test Split (`n=163`: `64 Healthy`, `74 Leaf Rust`, `25 Leaf Spot`) vs General Plant Disease Test Split (`n=284`).

---

## 1. Cross-Domain Trigger Behaviour on Verified Mulberry Leaves (`n=163`)

Testing `yolo_foliar_disease.pt` (`imgsz=320`) directly on real mulberry leaf photographs demonstrated why general crop detectors must **never** act as standalone mulberry disease classifiers:

| True Mulberry Class | Sample Count | Trigger Rate (`conf >= 0.15`, Active Default) | Trigger Rate (`conf >= 0.25`) | Interpretation |
|---|---:|---:|---:|---|
| **Healthy** | 64 | **39.06%** (`25/64`) | 26.56% (`17/64`) | High false-positive region proposals on normal leaf texture/light reflections |
| **Leaf Rust** | 74 | 51.35% (`38/74`) | 37.84% (`28/74`) | Misses 48.65% of rusted foliage if used standalone |
| **Leaf Spot** | 25 | 84.00% (`21/25`) | 64.00% (`16/25`) | Sensitive to discrete dark necrosis, but lacks species-specific labels |

### Misleading General-Crop Class Emissions Observed (`conf >= 0.15`)
Prior to Stage-1 label sanitization, `yolo_foliar_disease.pt` emitted **`118` general non-mulberry boxes** across the `163` mulberry test leaves:
- `"Squash Powdery mildew leaf"`: `86` detections (driven by low class precision `0.0861` in PlantDoc training)
- `"Tomato leaf bacterial spot"`: `8` detections
- `"Apple Scab Leaf"`: `7` detections
- `"Tomato leaf late blight"`: `6` detections
- `"Corn leaf blight"`: `4` | `"Tomato mold leaf"`: `4` | `"Tomato Early blight leaf"`: `1` | `"Tomato Septoria leaf spot"`: `1` | `"Corn rust leaf"`: `1`

---

## 2. Pipeline Architecture Comparison: Standalone YOLO vs Two-Stage (YOLO ROI + 48-D SVM)

| Metric / Property | Standalone YOLOv8n (`yolo_foliar_disease.pt`) | Active SVM 48-D Classifier (`Baseline_SVM_RBF_C1`) | Two-Stage Integration (`yolo_detector.py` + `disease_model_loader.py`) |
|---|---|---|---|
| **Trained on Authentic Mulberry?** | **No** (17 PlantDoc crop classes) | **Yes** (`1,074` unique BSDB Kaggle Mulberry images) | **Yes** (Stage 2 clinical judgment exclusively SVM) |
| **Healthy False Alarm Rate** | **39.06%** at `conf >= 0.15` | **0.00%** (`64/64` on held-out test set) | Controlled by SVM Stage 2 holistic classification |
| **Mulberry Disease Accuracy** | Cannot classify mulberry classes (`0` mulberry IDs) | **98.16%** on leak-free test (`0.9553 ± 0.0075` 5-fold group CV) | Diagnostic outcome strictly from Stage 2 SVM |
| **Model Size / Latency** | `6.17 MB` / `~145.6 ms` (with PIL) | `0.16 MB` / `~0.98 ms` (+ ~15ms feature extraction) | Combined ~`165 ms` CPU |
| **UI Role** | *Spatial Candidate ROI Localization Only* | *Primary Clinical Mulberry Pathology* | Clean separation enforced |
