# SILKMITRA AI — Step 2C: Evidence Gap Register & Source Audit Log

**Document Version:** 2.0.0 (Audited & Corrected Evidence Version)  
**Audit Date:** November 25, 2026  
**Auditor:** Senior AI/ML Dataset Engineer & Computer Vision Research Auditor  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Purpose:** Formal, line-by-line register separating verified ground-truth evidence from unverified assumptions, metadata assertions, and remaining technical gaps.

---

## 1. Evidence Verification Status Registry

Every investigated source and technical assertion is classified into one of four immutable audit states:
* **VERIFIED:** Proven by direct primary-source inspection (official schema, peer-reviewed paper tables, API metadata).
* **PARTIALLY VERIFIED:** Confirmed in published literature or metadata, but raw digital files not yet opened or verified locally.
* **UNVERIFIED:** Claimed in community repositories or secondary citations without peer review or taxonomic confirmation.
* **NOT ACCESSIBLE:** Source exists, but automated/public download cannot be executed without authentication tokens, author approval, or interactive browser sessions.

---

## 2. Source-by-Source Evidence Gap Register

### Source 1: Kaggle Dataset `nahiduzzaman13/mulberry-leaf-dataset`
| Parameter / Field | Audit Status | Verified Ground-Truth Evidence & Findings |
| :--- | :---: | :--- |
| **Dataset Title** | **VERIFIED** | *"Mulberry Leaf Dataset"* |
| **Creator / Host** | **VERIFIED** | Md. Nahiduzzaman (`nahiduzzaman13`) on Kaggle |
| **License** | **VERIFIED** | **CC0: Public Domain** (Confirmed via Kaggle schema.org JSON-LD) |
| **Metadata-Reported Count** | **VERIFIED IN METADATA** | **1,091 images** (Confirmed via official dataset schema.org JSON-LD and web description).<br>**STRICT BOUNDARY:** This is the *platform metadata-reported count*, strictly separated from independently downloaded and verified disk counts. |
| **Image Resolution** | **VERIFIED IN METADATA** | **$4,000 \times 6,000$ pixels** (DSLR camera captures reported in description) |
| **Archive Size** | **VERIFIED IN METADATA** | **11,438,896,802 bytes (~11.44 GB / ~10.65 GiB)** |
| **Location of Capture** | **VERIFIED** | Mulberry gardens in Mirganj, Bagha, and Vodra, **Rajshahi, Bangladesh** |
| **Partner Authority** | **VERIFIED** | **Bangladesh Sericulture Development Board (BSDB)**, Rajshahi |
| **Documented Classes** | **VERIFIED IN METADATA** | 1. **Healthy leaves:** 440 images<br>2. **Leaf Rust:** 489 images<br>3. **Leaf Spot:** 162 images |
| **Associated Papers** | **VERIFIED** | 1. Nahiduzzaman et al. (2023), *Frontiers in Plant Science* 14:1175515 (DOI: `10.3389/fpls.2023.1175515`)<br>2. Abdus Salam et al. (2024), *IEEE Access* (DOI: `10.1109/ACCESS.2024.3407153`) |
| **Independent Local Disk Verification** | **NOT DOWNLOADED / NOT VERIFIED ON DISK** | The 11.44 GB archive was **not downloaded or extracted locally** due to missing Kaggle CLI credentials (`~/.kaggle/kaggle.json`). Individual image rasters, hashes, and exact archive file counts have **not been independently verified on local disk**. |
| **Bounding Box Labels** | **PARTIALLY VERIFIED**| Native Kaggle archive is structured for classification (image-level folders). Bounding boxes are not confirmed in native download. |
| **Powdery Mildew Presence**| **NOT AVAILABLE** | Absent from this dataset (0 images). |
| **Tukra Disease Presence** | **NOT AVAILABLE** | Absent from this dataset (0 images). |

---

### Source 2: Mendeley Data Dataset `10.17632/ds45yy9jrc.3` (Chompookham & Surinta)
| Parameter / Field | Audit Status | Verified Ground-Truth Evidence & Findings |
| :--- | :---: | :--- |
| **Dataset Title** | **VERIFIED** | *"Mulberry Leaf Dataset"* |
| **Creators / Origin** | **VERIFIED** | Thipwimon Chompookham, Emmanuel Okafor, Olarik Surinta (Mahasarakham University, Thailand) |
| **DOI / Version** | **VERIFIED** | `10.17632/ds45yy9jrc.3` (Version 3, published 2024-01-15) |
| **License** | **VERIFIED** | **CC BY 4.0** (Confirmed via JSON-LD metadata) |
| **Metadata-Reported Count** | **VERIFIED IN METADATA** | **5,262 images** (JPEG format, standardized $224 \times 224$ px reported in *Data in Brief*) |
| **Actual Classes** | **VERIFIED** | **10 Botanical Cultivars:** Chiang Mai 60 (386), Buriram 60 (500), Kamphaeng Saen 42 (640), Mixed Chiang Mai+Buriram (761), King Red (500), King White (350), Black Australia (637), Taiwan Maechor (500), Taiwan Strawberry (500), Black Austurkey (488). |
| **Dataset Purpose** | **VERIFIED** | Botanical cultivar classification under natural unconstrained outdoor lighting. |
| **Pathology Content** | **VERIFIED** | **Zero disease annotations.** Leaves were harvested for botanical variety studies. |
| **Local File Inspection** | **NOT DOWNLOADED** | Mendeley public files endpoint returns `{"code": 404, "status": "NOK"}` on unauthenticated programmatic requests. Full archive was not downloaded locally; metadata verified via API. |
| **Usability for ML** | **VERIFIED** | Group A Cultivar Morphology and Non-Diseased Foliage Background Reference only. |

---

### Source 3: MDPI Forests Paper 15(7):1188 (Zhang et al., 2024)
| Parameter / Field | Audit Status | Verified Ground-Truth Evidence & Findings |
| :--- | :---: | :--- |
| **Paper Title** | **VERIFIED** | *"Detection of Mulberry Leaf Diseases in Natural Environments Based on Improved YOLOv8"* |
| **DOI** | **VERIFIED** | `10.3390/f15071188` (*Forests* 2024, 15(7), 1188) |
| **Dataset Origin** | **VERIFIED** | Section 2.1 states images were sourced from Kaggle, captured via DSLR in mulberry gardens in **Rajshahi city, Bangladesh**. This confirms it derived from the Nahiduzzaman BSDB Rajshahi collection. |
| **Sample Counts Reported**| **VERIFIED IN PAPER** | 871 original DSLR images $\rightarrow$ 600 selected images $\rightarrow$ 3,000 augmented images. |
| **Disease Classes** | **VERIFIED** | Brown spot, Powdery mildew, Sooty leaf spot, Healthy leaves. |
| **Bounding Box Labels** | **VERIFIED IN PAPER**| Authors manually annotated images using LabelImg (`.txt` YOLO format; split 2,100 train / 600 val / 300 test). |
| **Public Download Status**| **NOT ACCESSIBLE OPENLY**| MDPI article Data Availability Statement confirms: *"Data are contained within the article."* No standalone public download repository URL is published. Raw images and `.txt` files require direct author contact. |

---

### Source 4: PLOS ONE Paper 19(2):e0298700 (Wen et al., 2024)
| Parameter / Field | Audit Status | Verified Ground-Truth Evidence & Findings |
| :--- | :---: | :--- |
| **Paper Title** | **VERIFIED** | *"Recognition of mulberry leaf diseases based on multi-scale residual network fusion SENet"* |
| **DOI** | **VERIFIED** | `10.1371/journal.pone.0298700` (*PLOS ONE*, Feb 2024) |
| **Data Availability Link**| **VERIFIED** | Formally links to `https://www.kaggle.com/datasets/nahiduzzaman13/mulberry-leaf-dataset`. |
| **Data Composition Identified in Paper** | **VERIFIED IN PAPER** | Section 3.1 confirms the dataset consists of:<br>1. Images primarily from Kaggle (`nahiduzzaman13`).<br>2. An unspecified number ("A few images were taken by us") collected at the Sericulture Technology Promotion Station of Guangxi, Nanning, China.<br>3. Augmented images generated via four operations to balance classes. |
| **Data Preprocessing & Expansion** | **VERIFIED IN PAPER** | Section 3.2 verbatim states: *"In order to balance the images in each category, the dataset was expanded for certain categories by brightness enhancement, contrast enhancement, level flipping and adding Gaussian noise. As shown in Table 1 , the proportion of training set, validation set and test set is 8:1:1."* |
| **Reported Table 1 Counts** | **VERIFIED IN PAPER TABLE** | **Table 1 represents post-expansion experimental split counts (8:1:1), NOT original photograph counts:**<br>- Healthy: 581 train, 73 val, 73 test (Sum: 727)<br>- Red Rust: 548 train, 68 val, 68 test (Sum: 684)<br>- Leaf Spot: 541 train, 67 val, 67 test (Sum: 675)<br>- Powdery Mildew: 460 train, 57 val, 57 test (Sum: 574)<br>**Total Partition Count:** **2,660 entries** (2,130 train / 265 val / 265 test). |
| **Original Photograph Count** | **UNREPORTED / UNKNOWN** | **The paper does NOT report the number of original un-augmented photographs** (neither the Kaggle baseline count nor the Guangxi station count).<br>**STRICT RULE:** We do NOT invent or estimate an original photograph count. |
| **Bounding Box Labels** | **VERIFIED ABSENT** | Task was whole-image classification (SENet/ResNet); zero bounding boxes exist. |

---

### Source 5: Roboflow Universe Project `projects-wvaxa/mulberry-leaf-4soxt`
| Parameter / Field | Audit Status | Verified Ground-Truth Evidence & Findings |
| :--- | :---: | :--- |
| **Project URL** | **VERIFIED** | `https://universe.roboflow.com/projects-wvaxa/mulberry-leaf-4soxt` |
| **Exact Image Count** | **VERIFIED** | **1,043 images** (Confirmed on official Roboflow Universe project overview). |
| **Target Classes** | **VERIFIED** | `Disease_Free_leaves`, `Leaf_Rust`, `Leaf_spot` |
| **Bounding Box Format** | **VERIFIED** | Exportable in YOLOv8 PyTorch format (`data.yaml`, `.txt` coordinates). |
| **License** | **VERIFIED** | **CC BY 4.0** |
| **Scientific Reliability** | **UNVERIFIED** | Community-uploaded project; annotations lack peer-reviewed sericultural pathology certification. Likely a YOLO-annotated derivative of the 1,091-image Rajshahi dataset. |
| **Local File Inspection** | **NOT DOWNLOADED** | Bounding box coordinates were not opened locally on disk. |

---

## 3. Retraction of Unsupported Assertions

1. **Retraction of "700 Images Scientifically Established Minimum":**
   * *Previous Claim:* 700 images was described as a "scientifically established minimum".
   * *Correction:* **RETRACTED.** The figure of 700 images was a preliminary planning estimate, not an empirically proven statistical requirement. Actual sample size requirements depend on model capacity, empirical learning curves, and validation loss convergence during training.
2. **Retraction of "Mendeley / Kaggle Dataset has No Disease Images":**
   * *Previous Claim:* It was claimed that `nahiduzzaman13/mulberry-leaf-dataset` on Kaggle was strictly the Mendeley cultivar dataset and contained zero disease images.
   * *Correction:* **RETRACTED & PROVEN FALSE.** Forensic inspection of Kaggle's JSON-LD schema proved that `nahiduzzaman13/mulberry-leaf-dataset` is a **1,091-image disease dataset from Rajshahi, Bangladesh** (440 Healthy, 489 Leaf Rust, 162 Leaf Spot; CC0 Public Domain). It is distinct from the 5,262-image Mendeley cultivar dataset.
3. **Retraction of "Local Visual Inspection" Claims:**
   * *Correction:* All inspections conducted in Steps 2, 2A, 2B, and 2C were of **official metadata, schemas, API endpoints, and peer-reviewed journal tables**. No bulk 11.44 GB image archives or individual `.txt` bounding-box files have been downloaded or opened on local disk.
4. **Retraction of Describing PLOS ONE Table 1 (2,660 Images) as "Original Photographs":**
   * *Previous Claim:* Previous reports described the 2,660 images in Table 1 as "original images" or "original field photographs".
   * *Correction:* **RETRACTED.** Section 3.2 of the PLOS ONE paper explicitly reveals that the dataset was expanded using four augmentation operations (brightness enhancement, contrast enhancement, level flipping, Gaussian noise) to balance categories. Table 1 represents the experimental 8:1:1 split partition counts (2,130 train / 265 val / 265 test) resulting from this expansion. The number of original photographs is **unreported in the paper and must not be invented**.

---

## 4. Remaining Critical Evidence Gaps

1. **PLOS ONE Data Composition Uncertainty:** The exact number of original photographs contributed by Kaggle vs. author-collected photographs from Guangxi Station, as well as the exact number of augmented synthetic variants in Table 1 (2,660 count), are not stated in the paper. Raw files are not publicly downloadable.
2. **Powdery Mildew (*Phyllactinia corylea*):** Absent from the Kaggle dataset. Tested in MDPI (Rajshahi) and included in PLOS ONE (Table 1: 574 split count), but no verified standalone public download link currently exists.
3. **Tukra Disease (*Maconellicoccus hirsutus*):** Absent from all investigated datasets and computer vision papers. Must be captured at the whole-shoot level on Indian farms.
4. **Bounding Box Ground Truth:** The Kaggle dataset provides image-level class folders. Roboflow provides 1,043 images with YOLO bounding boxes, but those boxes require pathologist validation.
5. **Physical Disk Inspection:** Actual pixel rasters and duplicate hashes (SHA-256) cannot be computed until the 11.44 GB archive is downloaded under authorized credentials.
