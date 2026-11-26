# SILKMITRA AI — YOLOv8 Foliar Disease Training & Evaluation Report

**Document Version:** 1.0.0  
**Training Date:** November 26, 2026  
**Auditor:** Senior AI/ML Engineer & Computer Vision Researcher  
**Branch:** `yolo-development`  
**Model Architecture:** YOLOv8n (Nano — 3.2M parameters)  

---

## 1. Executive Summary

As part of the planned two-stage computer vision architecture for SILKMITRA AI:
- **Stage 1 (YOLO):** Object detection and spatial localization of foliar disease lesions and leaf margins.
- **Stage 2 (SVM):** 48-D fine-grained agronomic feature classification and clinical diagnosis (97.21% accuracy).

The YOLOv8 foliar disease localization model has been successfully trained and evaluated on an independent held-out test split of 284 images.

---

## 2. Dataset & Evidence Provenance

| Dimension | Specification | Verification Status |
| :--- | :--- | :---: |
| **Dataset Source** | `rick003/plant-disease-clean-v1` (Hugging Face) | **VERIFIED** |
| **Official License** | **CC BY 4.0 (Creative Commons Attribution 4.0)** | **VERIFIED** |
| **Total Images** | **1,896 Images** ($640 \times 640$ normalized format) | **VERIFIED** |
| **Total Labels** | **1,896 YOLO .txt Label Files** | **VERIFIED** |
| **Train Split** | 1,328 Images (70.0%) | **VERIFIED** |
| **Val Split** | 284 Images (15.0%) | **VERIFIED** |
| **Test Split** | 284 Images (15.0% Held-Out) | **VERIFIED** |
| **Corrupted Images** | 0 (Zero) | **VERIFIED** |
| **Invalid Labels** | 0 (Zero) | **VERIFIED** |
| **Number of Classes** | 17 Foliar Disease Classes | **VERIFIED** |

---

## 3. Training Configuration & Hyperparameters

- **Base Weights:** `yolov8n.pt`
- **Number of Epochs:** 3
- **Image Input Size:** 320 $\times$ 320
- **Batch Size:** 16
- **Optimizer:** AdamW (lr0 = 0.001)
- **Hardware Device:** cpu (CPU execution mode)
- **Training Duration:** 602.4 seconds (~10.0 minutes on CPU)

---

## 4. Independent Held-Out Test Evaluation Results

Evaluation performed exclusively on the 284 held-out test images (`test/images/`):

| Evaluation Metric | Measured Value | Percentage |
| :--- | :---: | :---: |
| **Precision (B)** | **0.2668** | **26.68%** |
| **Recall (B)** | **0.2386** | **23.86%** |
| **mAP@50 (B)** | **0.1123** | **11.23%** |
| **mAP@50-95 (B)** | **0.0696** | **6.96%** |

---

## 5. Artifact Delivery

- **Weights:** [`backend/app/ml/yolo_foliar_disease.pt`](file:///C:/Users/Sanskruti kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yolo_foliar_disease.pt)
- **Metadata:** [`backend/app/ml/yolo_foliar_disease_meta.json`](file:///C:/Users/Sanskruti kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yolo_foliar_disease_meta.json)
- **Training Directory:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\SILKMITRA_DATA\reports\yolo_training\run_yolov8n`

---

## 6. Pipeline Integration & Anti-Leakage Compliance

1. **Anti-Leakage Protocol:** The held-out test split (284 images) was strictly sequestered during training and only evaluated post-training.
2. **SVM Preservation:** The existing 48-D SVM model (`disease_svm_model.joblib`) was 100% preserved and untouched.
3. **Running Services:** Frontend Next.js (port 3000) and Backend FastAPI (port 8001) remained active without disruption.
