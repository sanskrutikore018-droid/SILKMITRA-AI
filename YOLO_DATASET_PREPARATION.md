# SILKMITRA AI — YOLO Dataset Preparation & Annotation Specification (Step 1)

**Document Version:** 1.0.0  
**Audit Date:** November 24, 2026  
**Auditor:** Senior AI/ML Engineer & Computer Vision Researcher  
**Target Model:** YOLOv8n / YOLOv8s (Ultralytics Architecture)  
**Task:** Foliar Lesion Object Detection & Spatial Localization

---

## 1. Executive Summary & Objective

In the planned SILKMITRA AI machine learning architecture, **YOLO (You Only Look Once)** serves as **Stage 1: Lesion Spatial Localization**.

When a farmer captures an image of a mulberry leaf using a smartphone camera, the leaf often contains multiple distinct disease lesions (e.g. dozens of scattered brown Cercospora spots, isolated white powdery patches, or curled apical leaf margins). 

Directly classifying the entire uncropped image with an SVM or deep classifier introduces severe background noise and false positives. YOLO's precise responsibility is to:
1. Detect each individual disease-affected region of interest (ROI) on the leaf blade.
2. Predict tight bounding box coordinates `[xmin, ymin, xmax, ymax]` around every lesion.
3. Classify the candidate lesion proposal with a preliminary confidence score.
4. Pass cropped lesion sub-images to Stage 2 (SVM Feature Extraction) for fine-grained clinical diagnosis and Disease Severity Index (DSI) calculation.

---

## 2. Recommended YOLO Dataset Folder Structure

To adhere to the standard Ultralytics YOLOv8 training convention and prevent data leakage, the dataset must be structured as follows:

```
dataset/
├── images/
│   ├── train/               # 70% of total images (e.g. ~1,750 images)
│   ├── val/                 # 20% of total images (e.g. ~500 images)
│   └── test/                # 10% of total images (e.g. ~250 images)
├── labels/
│   ├── train/               # Corresponding YOLO .txt annotation files for train
│   ├── val/                 # Corresponding YOLO .txt annotation files for val
│   └── test/                # Corresponding YOLO .txt annotation files for test
└── data.yaml                # YOLO dataset configuration and class mapping file
```

### Purpose of Every Directory and File:
* `images/train/`: Holds raw photographic images utilized during gradient descent backpropagation to optimize model weights.
* `images/val/`: Holds validation images evaluated after every training epoch to monitor validation loss, calculate mAP50 / mAP50-95, and trigger early stopping without biasing training weights.
* `images/test/`: Held-out images never exposed to training or hyperparameter tuning. Used exclusively for final benchmarking and generating confusion matrices.
* `labels/train/`, `labels/val/`, `labels/test/`: Contains one plain text file (`.txt`) per corresponding image file. Must share the exact identical base filename (e.g. `leaf_spot_0142.jpg` $\leftrightarrow$ `leaf_spot_0142.txt`).
* `data.yaml`: The master configuration file parsed by the YOLO training engine.

---

## 3. YOLO Annotation Format & Class Mapping

Every line in a YOLO label `.txt` file represents a single localized lesion or healthy leaf bounding box and follows the normalized 5-column format:

$$\langle\text{class\_id}\rangle\quad\langle x_{\text{center}}\rangle\quad\langle y_{\text{center}}\rangle\quad\langle\text{width}\rangle\quad\langle\text{height}\rangle$$

Where all coordinates are normalized floats in the range $[0.0, 1.0]$ relative to the full image width ($W$) and height ($H$):
* $x_{\text{center}} = \frac{x_{\text{min}} + x_{\text{max}}}{2 \cdot W}$
* $y_{\text{center}} = \frac{y_{\text{min}} + y_{\text{max}}}{2 \cdot H}$
* $\text{width} = \frac{x_{\text{max}} - x_{\text{min}}}{W}$
* $\text{height} = \frac{y_{\text{max}} - y_{\text{min}}}{H}$

### Class ID Mapping:
| Class ID | Class Name | Agronomic Definition & Visual Characteristics |
| :---: | :--- | :--- |
| `0` | `healthy_leaf` | Asymptomatic leaf tissue; uniform green chlorophyll coloration; intact veins. |
| `1` | `cercospora_leaf_spot` | Circular or irregular necrotic lesions with grayish centers and yellow halos. |
| `2` | `powdery_mildew` | White, diffuse, flour-like patches of fungal mycelium on abaxial/adaxial surfaces. |
| `3` | `leaf_rust` | Pinhead-sized reddish-brown to brownish-black pustules (uredinia). |
| `4` | `tukra_disease` | Apical curling, petiole flattening, thickened and dark green malformed foliage. |

### Example Label File (`labels/train/leaf_spot_0042.txt`):
```text
1 0.452344 0.381250 0.084375 0.092187
1 0.621094 0.540625 0.112500 0.106250
1 0.289062 0.714062 0.076562 0.081250
```
*(Represents 3 distinct Cercospora leaf spots identified on a single leaf).*

---

## 4. Master `data.yaml` Specification

When the dataset is assembled in future development, `data.yaml` must contain:

```yaml
# SILKMITRA AI — Mulberry Foliar Disease Detection Dataset
path: ../dataset  # Dataset root directory
train: images/train
val: images/val
test: images/test

# Number of classes
nc: 5

# Class names dictionary
names:
  0: healthy_leaf
  1: cercospora_leaf_spot
  2: powdery_mildew
  3: leaf_rust
  4: tukra_disease
```

---

## 5. Preprocessing & Quality Requirements for YOLO

Before annotations are created, incoming raw images must undergo standardized preprocessing:
1. **Resolution Normalization:** Input dimensions must be resized to $640 \times 640$ pixels using **aspect-ratio preserving letterboxing** (padding with neutral gray `(114, 114, 114)` rather than stretching/distorting leaf contours).
2. **EXIF Orientation Auto-Correction:** Smartphone cameras often embed orientation metadata that rotates images in standard viewers but not in OpenCV. All raw images must have EXIF orientation baked into the raster pixels using `ImageOps.exif_transpose()`.
3. **Color Space Consistency:** Standardize all images to 3-channel 8-bit RGB (discarding alpha channels in PNGs and converting any CMYK/grayscale inputs).
4. **Lesion Size Filtering:** Any lesion smaller than $8 \times 8$ pixels at $640 \times 640$ resolution ($< 0.0125$ normalized width/height) should be excluded from bounding-box annotation to prevent fitting to sensor noise or dirt specks.

---

## 6. Data Augmentation Strategy (To be applied in Training, NOT raw dataset)

To ensure the YOLO model generalizes across varying rural Indian rearing conditions (direct sunlight, shade under trees, halogen lamps in sheds), the following online augmentations are planned for the training pipeline:
* **Mosaic Augmentation (p = 1.0):** Combines 4 training images into one frame, forcing the model to detect lesions across different scales and multi-leaf overlaps.
* **Affine Transforms:** Random horizontal flip ($p = 0.5$), rotation ($\pm 15^\circ$), translation ($\pm 10\%$), scale scaling ($0.8 - 1.2$).
* **Color Space Jitter:** Random HSV shift:
  * Hue: $\pm 0.015$ (slight variation in green chlorophyll tone)
  * Saturation: $\pm 0.4$ (accounting for wet vs dry leaves)
  * Value / Brightness: $\pm 0.3$ (accounting for overcast vs sunny lighting)
* **No Vertical Flips for Tukra:** Tukra curling has gravity-oriented apical morphology; vertical flips should be restrained to prevent unrealistic symptom patterns.

---

## 7. Strict Step 1 Boundaries

* **No fake or synthetic annotations have been generated.**
* **No YOLO models are trained or imported in this step.**
* This document serves as the formal engineering blueprint to be executed once authenticated field datasets are acquired.
