# Phase 2: SVM Experiment Results (`mulberry_scientific_splits.csv`)

**Script:** `backend/app/ml/experiments_svm.py` | **Output JSON:** `backend/app/ml/svm_experiment_results.json`

---

## 1. 5-Fold `StratifiedGroupKFold` CV (`Train=748`) + Validation (`Val=163`) Benchmark

| Model Candidate | CV5 Acc (Mean ± Std) | CV5 Macro F1 (Mean ± Std) | Train Acc | Val Acc | Val Macro F1 | Val ROC-AUC | Val Brier | Val ECE |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **SVM_RBF_Baseline_C1** | 0.9224 ± 0.0206 | 0.9049 ± 0.0249 | 0.9840 | **0.9632** | **0.9584** | 0.9964 | 0.0640 | 0.0427 |
| **LogisticRegression_C1** | 0.9197 ± 0.0403 | 0.9039 ± 0.0406 | 0.9572 | **0.9632** | **0.9584** | 0.9918 | 0.0719 | **0.0213** |
| **SVM_RBF_C5_balanced** | 0.9291 ± 0.0228 | 0.9124 ± 0.0259 | 1.0000 | **0.9632** | 0.9538 | 0.9977 | 0.0598 | 0.0434 |
| **SVM_RBF_C5_gamma002** | 0.9291 ± 0.0199 | 0.9116 ± 0.0233 | 1.0000 | **0.9632** | 0.9538 | 0.9978 | 0.0597 | 0.0448 |
| **SVM_RBF_C2_balanced** | 0.9224 ± 0.0220 | 0.9012 ± 0.0258 | 0.9960 | 0.9571 | 0.9499 | 0.9972 | **0.0579** | 0.0492 |
| **SVM_Linear_C1** | 0.9157 ± 0.0367 | 0.8972 ± 0.0349 | 0.9746 | 0.9571 | 0.9499 | 0.9928 | 0.0794 | 0.0372 |
| **SVM_RBF_C10_balanced** | 0.9304 ± 0.0185 | 0.9149 ± 0.0196 | 1.0000 | 0.9571 | 0.9490 | 0.9968 | 0.0650 | 0.0311 |
| **SVM_RBF_C5_unweighted** | **0.9331 ± 0.0166** | **0.9191 ± 0.0158** | 1.0000 | 0.9571 | 0.9490 | **0.9980** | 0.0580 | 0.0390 |
| **RandomForest_200** | 0.9157 ± 0.0146 | 0.8974 ± 0.0114 | 1.0000 | 0.9509 | 0.9458 | 0.9938 | 0.1111 | 0.1169 |
| **MLP_64_32** | 0.9090 ± 0.0228 | 0.8860 ± 0.0277 | 0.9479 | 0.9509 | 0.9441 | 0.9864 | 0.0929 | 0.0477 |
| **GradientBoosting_150** | 0.9064 ± 0.0242 | 0.8826 ± 0.0237 | 1.0000 | 0.9387 | 0.9254 | 0.9928 | 0.0963 | 0.0406 |
| **ExtraTrees_200** | 0.9077 ± 0.0151 | 0.8805 ± 0.0179 | 1.0000 | 0.9325 | 0.9140 | 0.9963 | 0.1091 | 0.1133 |
| **SVM_Poly_d2_C5** | 0.8635 ± 0.0401 | 0.8408 ± 0.0403 | 0.9746 | 0.9018 | 0.8929 | 0.9733 | 0.1599 | 0.0604 |

---

## 2. Final Evaluation on Independent Leak-Free Test Set (`Test=163`, Trained on `Train+Val=911`)

| Model | Test Acc | Macro Prec | Macro Rec | Macro F1 | Healthy F1 | Leaf Rust F1 | Leaf Spot F1 | Log Loss | Brier | ECE (10-bin) | CPU (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Baseline_SVM_RBF_C1_TrainVal (Platt)** | **0.9816** | **0.9698** | **0.9777** | **0.9736** | **1.0000** | **0.9796** | **0.9412** | **0.1011** | **0.0478** | **0.0391** | 0.983 |
| **SVM_RBF_C1_Calibrated_Sigmoid_CV5** | **0.9816** | **0.9698** | **0.9777** | **0.9736** | **1.0000** | **0.9796** | **0.9412** | 0.1893 | 0.0728 | 0.1275 | 15.910 |
| **SVM_RBF_C1_Calibrated_Isotonic_CV5** | 0.9693 | 0.9586 | 0.9598 | 0.9591 | 0.9846 | 0.9726 | 0.9200 | 0.1528 | 0.0694 | 0.0741 | 17.553 |
| **ExtraTrees_200_TrainVal** | 0.9264 | 0.9351 | 0.8813 | 0.9022 | 0.9524 | 0.9359 | 0.8182 | 0.2482 | 0.1209 | 0.1136 | 86.123 |
| **MLP_64_32_TrainVal** | 0.9202 | 0.9160 | 0.8687 | 0.8870 | 0.9531 | 0.9351 | 0.7727 | 0.2992 | 0.1585 | 0.0858 | **0.925** |

### Confusion Matrix (`Baseline_SVM_RBF_C1_TrainVal`, `Test=163`, rows=true, cols=pred `[Healthy, Leaf Rust, Leaf Spot]`)
```
[[64,  0,  0],
 [ 0, 72,  2],
 [ 0,  1, 24]]
```
*(Full-dataset 5-fold `StratifiedGroupKFold` across all 1,074 unique images: Accuracy **`0.9553 ± 0.0075`**, Macro F1 **`0.9445 ± 0.0093`**, Brier **`0.0727 ± 0.0098`**.)*

---

## 3. Confidence Abstention Threshold Sweep (`Test=163`)

| Confidence Threshold (`τ`) | Accepted (%) | Accepted Count | Abstained Count | Selective Accuracy | Errors Abstained | Correct Abstained |
|---:|---:|---:|---:|---:|---:|---:|
| `0.50` | 99.39% | 162 | 1 | 0.9815 | 1 | 0 |
| `0.55` | 98.16% | 160 | 3 | 0.9812 | 1 | 2 |
| **`0.60` (Production Default)** | **97.55%** | **159** | **4** | **0.9811** | **1** | **3** |
| `0.65` | 97.55% | 159 | 4 | 0.9811 | 1 | 3 |
| `0.70` | 97.55% | 159 | 4 | 0.9811 | 1 | 3 |
| `0.75` | 93.25% | 152 | 11 | 0.9868 | 2 | 9 |
