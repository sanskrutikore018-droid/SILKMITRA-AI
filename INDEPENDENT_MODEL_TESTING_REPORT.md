# Phase 7: Independent Model Testing Report

**Verification Standard:** Strictly held-out, zero-leakage evaluation sets with reproducible scripts checked into `backend/app/ml/`.

---

## 1. Stage 2 Classifier: 48-D RBF SVM (`Baseline_SVM_RBF_C1_TrainVal`)

- **Independent Test Set:** `163` leak-free held-out BSDB Mulberry images (`Healthy: 64`, `Leaf Rust: 74`, `Leaf Spot: 25`), `0` SHA-256 or `dhash <= 6` overlap with `Train+Val (911)`.
- **Accuracy:** **`0.9816`** (`160 / 163`) | **Macro Precision:** `0.9698` | **Macro Recall:** `0.9777` | **Macro F1:** **`0.9736`**.
- **Per-Class F1:** `Healthy = 1.0000` (`64/64`), `Leaf Rust = 0.9796` (`72/74`), `Leaf Spot = 0.9412` (`24/25`).
- **Calibration Metrics:** `OvR ROC-AUC = 0.9958`, `Log Loss = 0.1011`, `Multiclass Brier = 0.0478`, `ECE (10-bin) = 0.0391`.
- **Full-Dataset 5-Fold `StratifiedGroupKFold` (`N=1,074`, `1,068` clusters):** Accuracy **`0.9553 ± 0.0075`**, Macro F1 **`0.9445 ± 0.0093`**, Brier **`0.0727 ± 0.0098`**.
- **Confidence Abstention (`τ = 0.60`):** `97.55%` accepted (`159/163`), selective accuracy **`98.11%`**, `1` error caught via abstention.

---

## 2. Stage 1 Detector: YOLOv8n (`yolo_foliar_disease.pt`)

- **In-Domain PlantDoc Benchmark (`n=284`, `599` boxes, `imgsz=320`):** Precision `0.2668`, Recall `0.2386`, `mAP50 = 0.1123`, `mAP50-95 = 0.0696` (`43.84 ms` inference on CPU).
- **Cross-Domain Held-Out Mulberry Test (`n=163`, `conf >= 0.15`):**
  - Trigger rate on `Healthy`: **`39.06%`** (`25/64` false-positive ROI proposals).
  - Trigger rate on `Leaf Rust`: **`51.35%`** (`38/74`).
  - Trigger rate on `Leaf Spot`: **`84.00%`** (`21/25`).
- **Safety Gate Verified:** Following `yolo_detector.py` sanitization, general plant labels (`Squash Powdery mildew leaf`, `Apple Scab Leaf`, `Tomato ...`) are strictly suppressed behind `"Candidate Foliar ROI"`.

---

## 3. Cocoon Yield Regression Benchmark (`sample_yield_data.csv`, `n=80` Synthetic)

- **Real-World Validation Status:** **`0` verified real-farm rows (`valid_for_real_training = False`)**.
- **Controlled Split (`Train=64`, `Test=16`) & 5-Fold CV:**
  - Best Test RMSE / R²: `ExtraTrees_n200` (Test MAE `2.1320 kg`, RMSE `2.6434`, R² `0.9938`; CV5 MAE `3.8211 kg`).
  - Best Consistent Generalizer: `Ridge_alpha1` (Test MAE `2.0860 kg`, R² `0.9903`, CV5 MAE `2.8020 kg`) and `SVR_RBF_C50` (CV5 MAE **`2.1609 kg`**, CV5 R² **`0.9907`**).
  - Archived `RandomForest_d6_n100`: Test MAE `5.8223 kg`, RMSE `6.6305`, R² `0.9609`, CV5 MAE `7.2551 kg`, CV5 R² `0.9134`.
  - **Outcome:** Regression remains archived/inactive pending genuine farmer harvest records.
