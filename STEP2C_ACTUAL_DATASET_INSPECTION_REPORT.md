# SILKMITRA AI — Step 2C: Actual Dataset Inspection, Source Verification & Forensic Evidence Audit

**Document Version:** 3.0.0 (Audited & Corrected Evidence Version)  
**Audit Date:** November 25, 2026  
**Auditor:** Senior AI/ML Dataset Engineer, Computer Vision Research Auditor & Agricultural Pathologist  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Milestone:** **STEP 2C AUDIT COMPLETED**

---

## 1. Executive Summary: Evidence Verification & Retractions

This audited document establishes the true ground-truth status of all investigated mulberry datasets by directly inspecting primary metadata, JSON-LD schemas, official repository registries, and peer-reviewed journal tables.

### Key Audit Breakthroughs:
1. **The Kaggle Mulberry Leaf Dataset (`nahiduzzaman13/mulberry-leaf-dataset`):**
   * Contrary to prior assumptions, this dataset is **NOT the Mendeley cultivar dataset**.
   * It is a **dedicated mulberry foliar disease dataset** curated in collaboration with the **Bangladesh Sericulture Development Board (BSDB)** in **Rajshahi, Bangladesh**.
   * **Metadata-Reported Count:** Exactly **1,091 images ($4,000 \times 6,000$ px)** totaling **11.44 GB (11,438,896,802 bytes)** reported in official schema.org JSON-LD and web description.
   * Documented into **3 classes**: **440 Healthy leaves**, **489 Leaf Rust**, and **162 Leaf Spot**.
   * Official License: **CC0: Public Domain**.
   * **Strict Boundary:** The 1,091 figure is the *platform metadata-reported count*, kept strictly distinct from independently downloaded and verified disk counts (the 11.44 GB archive has not been downloaded locally).
2. **The MDPI Forests Research Link (Zhang et al., 2024 — DOI: `10.3390/f15071188`):**
   * Section 2.1 explicitly confirms it sourced 871 DSLR images from Kaggle captured in **Rajshahi city, Bangladesh**. This directly links to the Nahiduzzaman BSDB collection. The authors augmented the set to 3,000 images and created LabelImg YOLO bounding boxes.
   * However, the paper's Data Availability Statement states: *"Data are contained within the article."* No public download URL is published for their specific 871-image subset or LabelImg `.txt` files.
3. **The PLOS ONE Research Link (Wen et al., 2024 — DOI: `10.1371/journal.pone.0298700`):**
   * Formally cites `nahiduzzaman13/mulberry-leaf-dataset` on Kaggle in its Data Availability Statement.
   * Section 3.1 confirms data sources: primarily the public Kaggle dataset, supplemented with an unspecified number ("a few images") captured by the authors at the Sericulture Technology Promotion Station of Guangxi, China.
   * Section 3.2 explicitly details data preprocessing: to balance categories, the dataset was expanded via **brightness enhancement, contrast enhancement, level flipping, and Gaussian noise**.
   * Table 1 represents the resulting **post-expansion 8:1:1 split partition counts (total 2,660 entries)**: **727 Healthy**, **684 Red Rust**, **675 Leaf Spot**, and **574 Powdery Mildew** (2,130 train / 265 val / 265 test).
   * **Crucial Correction:** Table 1 reflects the experimental partition after augmentation, **NOT 2,660 original field photographs**. The exact count of original un-augmented photographs is unreported in the paper and must not be invented.
4. **The Roboflow Universe Dataset (`projects-wvaxa/mulberry-leaf-4soxt`):**
   * Verified exact image count is **1,043 images** (not 120–250).
   * Features classes `Disease_Free_leaves`, `Leaf_Rust`, `Leaf_spot` with YOLOv8 bounding boxes under **CC BY 4.0**.
   * Represents an open-source, community-annotated bounding-box derivative of the Rajshahi dataset.
5. **The Mendeley Data Cultivar Dataset (`10.17632/ds45yy9jrc.3` — Chompookham & Surinta):**
   * Represents a completely distinct **5,262-image dataset** across **10 Thai/international cultivars** ($224 \times 224$ px JPEG) under **CC BY 4.0**.
   * Contains **zero disease labels**.

---

## 2. Separate Evidence-Status Tables for Every Dataset

### Table A: Kaggle `nahiduzzaman13/mulberry-leaf-dataset`
| Attribute | Audited Value | Evidence / Verification Method | Status |
| :--- | :--- | :--- | :---: |
| **Official URL** | `https://www.kaggle.com/datasets/nahiduzzaman13/mulberry-leaf-dataset` | Kaggle Web Registry | **VERIFIED** |
| **Dataset Owner** | Md. Nahiduzzaman (`nahiduzzaman13`) | Kaggle Creator Metadata | **VERIFIED** |
| **License** | **CC0: Public Domain** | Kaggle schema.org JSON-LD | **VERIFIED** |
| **Metadata-Reported Count**| **1,091 images** | Kaggle schema.org JSON-LD | **VERIFIED IN METADATA** |
| **Independent Disk Count** | **Not independently downloaded or verified on disk** | Local filesystem audit | **NOT DOWNLOADED** |
| **Image Resolution** | **$4,000 \times 6,000$ pixels** (DSLR) | Dataset description metadata | **VERIFIED IN METADATA** |
| **Archive Size** | **11,438,896,802 bytes (~11.44 GB)** | Distribution contentSize parameter | **VERIFIED IN METADATA** |
| **Capture Location** | Mirganj, Bagha, and Vodra, Rajshahi, Bangladesh | Dataset description text | **VERIFIED** |
| **Partner Body** | Bangladesh Sericulture Development Board (BSDB) | Dataset description text | **VERIFIED** |
| **Metadata Classes & Counts**| Healthy: 440 \| Leaf Rust: 489 \| Leaf Spot: 162 | Dataset description text | **VERIFIED IN METADATA** |
| **Associated Papers**| *Frontiers in Plant Science* (2023) & *IEEE Access* (2024) | Primary DOI citations in schema | **VERIFIED** |
| **Bounding Boxes** | Native Kaggle archive provides image-level folders | Description & paper methodology | **IMAGE-LEVEL ONLY** |

---

### Table B: Mendeley Data `10.17632/ds45yy9jrc.3` (Chompookham & Surinta)
| Attribute | Audited Value | Evidence / Verification Method | Status |
| :--- | :--- | :--- | :---: |
| **Official DOI/URL** | `10.17632/ds45yy9jrc.3` / `data.mendeley.com/datasets/ds45yy9jrc/3` | Mendeley Data schema.org JSON-LD | **VERIFIED** |
| **Authors** | Thipwimon Chompookham, Emmanuel Okafor, Olarik Surinta | *Data in Brief* (2022) | **VERIFIED** |
| **License** | **CC BY 4.0** | Mendeley JSON-LD metadata | **VERIFIED** |
| **Metadata-Reported Count**| **5,262 images** ($224 \times 224$ px JPEG) | Metadata Table 1 in *Data in Brief* | **VERIFIED IN METADATA** |
| **Actual Classes** | 10 Cultivars: Chiang Mai 60 (386), Buriram 60 (500), Kamphaeng Saen 42 (640), Mixed (761), King Red (500), King White (350), Black Australia (637), Taiwan Maechor (500), Taiwan Strawberry (500), Black Austurkey (488) | Metadata CSV & Table 1 | **VERIFIED** |
| **Dataset Purpose**| Cultivar discrimination under natural field lighting | Primary research paper | **VERIFIED** |
| **Disease Content** | **Zero disease annotations** | Metadata CSV check | **VERIFIED** |
| **Local Inspection** | Metadata verified via API; full archive not downloaded | API status check | **METADATA ONLY** |

---

### Table C: MDPI Forests 15(7):1188 (Zhang et al., 2024)
| Attribute | Audited Value | Evidence / Verification Method | Status |
| :--- | :--- | :--- | :---: |
| **Paper DOI/URL** | `10.3390/f15071188` (*Forests* 2024, 15(7), 1188) | MDPI journal publication page | **VERIFIED** |
| **Dataset Origin** | Kaggle website (captured in Rajshahi, Bangladesh) | Section 2.1 text (Links to Nahiduzzaman) | **VERIFIED** |
| **Image Counts Reported**| 871 original DSLR $\rightarrow$ 600 selected $\rightarrow$ 3,000 augmented | Section 2.1 text | **VERIFIED IN PAPER** |
| **Classes Studied** | Brown spot, Powdery mildew, Sooty leaf spot, Healthy | Section 2.1 text | **VERIFIED** |
| **Bounding Boxes** | Manually annotated using LabelImg (`.txt` format) | Section 2.1 text | **VERIFIED IN PAPER** |
| **Public Download**| *"Data are contained within the article."* No public URL | Data Availability Statement | **NOT ACCESSIBLE OPENLY** |

---

### Table D: PLOS ONE 19(2):e0298700 (Wen et al., 2024)
| Attribute | Audited Value | Evidence / Verification Method | Status |
| :--- | :--- | :--- | :---: |
| **Paper DOI/URL** | `10.1371/journal.pone.0298700` (*PLOS ONE*, Feb 2024) | PLOS ONE article page | **VERIFIED** |
| **Data Link** | `https://www.kaggle.com/datasets/nahiduzzaman13/mulberry-leaf-dataset` | Data Availability Statement | **VERIFIED** |
| **Dataset Composition** | Sourced primarily from Kaggle (`nahiduzzaman13`) + author-taken photos from Guangxi Station + augmented synthetic variants | Section 3.1 & Section 3.2 text | **VERIFIED IN PAPER** |
| **Data Expansion / Augmentation** | Expanded certain categories via brightness enhancement, contrast enhancement, level flipping, and Gaussian noise to balance classes | Section 3.2 text | **VERIFIED IN PAPER** |
| **Reported Table 1 Counts** | **Experimental 8:1:1 split partition counts (Post-expansion):**<br>- Healthy: 581 train, 73 val, 73 test (727)<br>- Red Rust: 548 train, 68 val, 68 test (684)<br>- Leaf Spot: 541 train, 67 val, 67 test (675)<br>- Powdery Mildew: 460 train, 57 val, 57 test (574)<br>**Total: 2,660 split entries** | Table 1 (Dataset division table) | **VERIFIED SPLIT COUNTS** |
| **Original Photograph Count** | **Unreported in paper text.** Authors do not disclose exact baseline counts. | Paper text analysis | **UNREPORTED / UNKNOWN** |
| **Bounding Boxes** | None (whole-image classification only) | Architecture specification (SENet) | **ABSENT** |
| **Public Download Status** | Raw Guangxi field images and augmented sets not publicly hosted | Data availability check | **NOT ACCESSIBLE OPENLY** |

---

### Table E: Roboflow Universe Project `projects-wvaxa/mulberry-leaf-4soxt`
| Attribute | Audited Value | Evidence / Verification Method | Status |
| :--- | :--- | :--- | :---: |
| **Official URL** | `https://universe.roboflow.com/projects-wvaxa/mulberry-leaf-4soxt` | Roboflow Universe Project Page | **VERIFIED** |
| **Exact Image Count** | **1,043 images** | Official project metadata overview | **VERIFIED** |
| **Classes Tagged** | `Disease_Free_leaves`, `Leaf_Rust`, `Leaf_spot` | Roboflow project overview | **VERIFIED** |
| **Bounding Boxes** | Annotated with bounding boxes in YOLOv8 PyTorch format | Export configuration format | **VERIFIED** |
| **License** | **CC BY 4.0** | Roboflow project license tag | **VERIFIED** |
| **Scientific Validity**| Community upload; annotations lack peer-reviewed pathology sign-off | Creator provenance | **UNVERIFIED SCIENTIFIC INTEGRITY** |
| **Local Inspection** | Bounding box coordinates not opened on local disk | Local filesystem check | **REMOTE METADATA ONLY** |

---

## 3. Strict Boundary: Metadata vs. Local Archive Inspection

To uphold uncompromising academic integrity:
1. **What was inspected:** All statements in this report are based on **direct remote inspection of official JSON-LD schemas, Kaggle dataset registries, Mendeley Data API endpoints, and peer-reviewed journal tables**.
2. **What was NOT done:** No bulk 11.44 GB image archives have been downloaded, unzipped, or loaded into local image-processing software. Individual pixel rasters and SHA-256 duplicate image hashes have **not been computed on local disk**.
