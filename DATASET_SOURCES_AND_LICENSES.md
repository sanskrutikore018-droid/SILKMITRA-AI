# SILKMITRA AI — PUBLIC DATASET SOURCES, PROVENANCE & LICENSES
## Evidence Register, Taxonomic Integrity & Data Access Protocols

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Document Version:** 2.0.0 (Public Research Dataset Ingestion Audit)  
**Author Roles:** Agricultural AI Research Scientist, Computer Vision Researcher, ML Data Auditor  
**Date:** November 27, 2026  

---

## 1. Executive Summary

In strict compliance with scientific integrity standards, SILKMITRA AI does not fabricate farm data, nor does it silently substitute unrelated plant disease datasets (e.g., PlantVillage tomatoes or apples) as mulberry leaf data.

This document records the empirical investigation, licensing terms, accessibility, class distribution, image quality, and known overlaps across the **four primary public mulberry leaf disease research datasets** identified for the project:
1. **Source A:** Kaggle Mulberry Leaf Disease Dataset (`nahiduzzaman13/mulberry-leaf-dataset`)
2. **Source B:** Baidu AI Studio Mulberry Disease Natural Field Dataset (`aistudio.baidu.com/datasetdetail/265143`)
3. **Source C:** Published Research Dataset (PMC10889633 / PLOS ONE, Wen et al., 2024)
4. **Source D:** Published Field Research Dataset (MDPI Electronics 15(16):3583, CLH-DETR, 2026)

---

## 2. Source-by-Source Empirical Evaluation

```mermaid
flowchart TD
    subgraph S1 ["Source A: Kaggle Nahiduzzaman"]
        A_URL["kaggle.com/nahiduzzaman13/mulberry-leaf-dataset"]
        A_Lic["CC0: Public Domain"]
        A_Img["1,091 Files (1,074 Unique)"]
        A_Cls["Healthy (423), Rust (489), Spot (162)"]
        A_Status["VERIFIED ON LOCAL DISK"]
    end

    subgraph S2 ["Source B: Baidu AI Studio 265143"]
        B_URL["aistudio.baidu.com/datasetdetail/265143"]
        B_Lic["Platform Open Research License"]
        B_Img["Orchard Captures (Resolutions up to 4032x4032)"]
        B_Cls["Anthracnose, Brown Spot, Bacterial Blight, Pests, Healthy"]
        B_Status["ACCESS GATED (Baidu Login / SMS Auth)"]
    end

    subgraph S3 ["Source C: PMC10889633 (PLOS ONE 2024)"]
        C_URL["pmc.ncbi.nlm.nih.gov/articles/PMC10889633"]
        C_Lic["CC BY 4.0 (Open Access)"]
        C_Img["2,660 Augmented Partitions"]
        C_Cls["Red Rust, Spot, Powdery Mildew, Healthy"]
        C_Status["DERIVATIVE OF SOURCE A + GUANGXI FIELD SAMPLES"]
    end

    subgraph S4 ["Source D: MDPI Electronics 3583"]
        D_URL["mdpi.com/2079-9292/15/16/3583"]
        D_Lic["CC BY 4.0 (Open Access)"]
        D_Img["Lightweight RT-DETR Orchard Annotations"]
        D_Cls["Natural Field Lesions with Complex Backgrounds"]
        D_Status["DERIVATIVE OF SOURCE B (Natural Chinese Orchards)"]
    end
```

### Source A: Kaggle Mulberry Leaf Disease Dataset (`nahiduzzaman13/mulberry-leaf-dataset`)
* **URL:** `https://www.kaggle.com/datasets/nahiduzzaman13/mulberry-leaf-dataset`
* **Creator / Host:** Md. Nahiduzzaman (`nahiduzzaman13`), Rajshahi, Bangladesh.
* **Institutional Partner:** Bangladesh Sericulture Development Board (BSDB), Rajshahi.
* **Official License:** **CC0: Public Domain** (Verified via Kaggle Schema.org JSON-LD).
* **Physical Archive on Local Disk:** Located in `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/`.
* **Total Physical Files:** **1,091 JPEG files**.
* **Cryptographic Deduplication (SHA-256):** **17 duplicate file pairs (34 files)** identified in `Disease Free leaves`. True unique image count is **1,074 images**.
* **Classes:**
  1. `Disease Free leaves` (Healthy): 423 unique images
  2. `Leaf Rust` (*Cerotelium fici*): 489 unique images
  3. `Leaf spot` (*Cercospora moricola*): 162 unique images
* **Image Quality & Resolution:** Ultra-high-resolution DSLR captures ($6,000 \times 4,000$ px represents 67.2% of files; up to $9,280 \times 6,944$ px).
* **Environment:** Field plantations in Mirganj, Bagha, and Vodra, Bangladesh. Varied natural daylight with soil, foliage, and neutral background cards.
* **Known Limitations:** Does NOT contain Powdery Mildew (*Phyllactinia corylea*) or Tukra mealybug damage. Contains no native YOLO bounding boxes (image-level labels only).

---

### Source B: Mulberry Disease Natural Field Dataset (Baidu AI Studio 265143)
* **URL:** `https://aistudio.baidu.com/datasetdetail/265143/0`
* **Platform:** Baidu PaddlePaddle AI Studio.
* **Origin:** Natural mulberry orchard environments in China.
* **Reported Classes (6 Categories):**
  1. Mulberry Anthracnose (*Colletotrichum dematium*)
  2. Mulberry Brown Spot (*Cercospora moricola*)
  3. Mulberry Bacterial Blight (*Pseudomonas syringae* pv. *mori*)
  4. *Aulacophora femoralis* (Leaf beetle pest damage)
  5. *Chrysochus* spp. (Root/foliar beetle damage)
  6. Healthy Mulberry Leaves
* **Image Characteristics:** Natural orchard environments, complex backgrounds with overlapping foliage, variable outdoor lighting, resolutions up to $4,032 \times 4,032$ pixels.
* **Accessibility Audit:**
  - Automated `curl` or unauthenticated Python `urllib` requests are blocked by Baidu's single sign-on (SSO) login gate.
  - Requires manual browser download following SMS verification via Chinese mobile prefix or international PaddlePaddle developer registration.
* **Usage in Literature:** Widely paired with auxiliary bounding-box corrections in recent deep learning research (e.g., Mamba-YOLO-ML and CLH-DETR).

---

### Source C: Published Mulberry Research (PMC10889633 / PLOS ONE, Wen et al., 2024)
* **Article Title:** *"Recognition of mulberry leaf diseases based on multi-scale residual network fusion SENet"*
* **Citation:** *PLOS ONE*, February 2024, 19(2): e0298700 (PMCID: PMC10889633, DOI: `10.1371/journal.pone.0298700`).
* **License:** **CC BY 4.0** (Open Access).
* **Data Provenance Analysis:**
  - Section 3.1 confirms that the authors primarily used the Kaggle BSDB Rajshahi dataset (**Source A**).
  - Authors supplemented Source A with an unspecified number of field photographs captured at the Sericulture Technology Promotion Station of Guangxi, Nanning, China.
  - To balance classes, offline data augmentation (Gaussian noise, contrast variation, horizontal flipping) expanded the dataset to **2,660 experimental images** (8:1:1 split: 2,130 train / 265 val / 265 test).
* **Target Classes:** Red Rust, Leaf Spot (Brown Spot), Powdery Mildew, Healthy.
* **Overlap Warning:** **High overlap with Source A.** Researchers must not treat PMC10889633's baseline images as an independent validation set if Source A was used for training.

---

### Source D: Published Field Research (MDPI Electronics 15(16):3583, 2026)
* **Article Title:** *"CLH-DETR: An Enhanced and Lightweight RT-DETR for Mulberry Disease Detection in Natural Orchard Environments"*
* **Citation:** *Electronics*, Vol. 15, Issue 16, Article 3583 (2026), DOI: `10.3390/electronics15163583`.
* **License:** **CC BY 4.0** (Open Access).
* **Data Provenance Analysis:**
  - Evaluated on natural orchard datasets derived from the Baidu AI Studio collection (**Source B**).
  - Introduces lightweight transformer-based real-time detection (RT-DETR) for dense, overlapping orchard leaves.
  - Demonstrates that high-resolution field imagery with natural background clutter requires multi-scale receptive field attention rather than simple whole-image cropping.

---

## 3. Comparative Dataset Matrix

| Dimension | Source A (Kaggle BSDB) | Source B (Baidu 265143) | Source C (PMC10889633) | Source D (MDPI 3583) |
|---|:---:|:---:|:---:|:---:|
| **Physical Access** | **Downloaded Locally** | Manual Baidu Login | Derived from Source A | Literature Benchmark |
| **License** | **CC0 (Public Domain)** | Open Platform License | **CC BY 4.0** | **CC BY 4.0** |
| **Unique Image Count**| **1,074 Images** | ~1,500+ Images | 2,660 (Augmented) | ~1,200 Annotated |
| **Mulberry Botanical**| *Morus alba* | *Morus alba* / *Morus multicaulis* | *Morus alba* | *Morus alba* |
| **Healthy Foliage** | Yes (423) | Yes | Yes (727) | Yes |
| **Leaf Rust** | Yes (489) | No (Bacterial Blight instead) | Yes (684) | No |
| **Leaf Spot** | Yes (162) | Yes (Brown Spot) | Yes (675) | Yes (Brown Spot) |
| **Powdery Mildew** | **No (0 images)** | No | Yes (574 augmented) | No |
| **Anthracnose** | No | Yes | No | Yes |
| **Insect Pests** | No | Yes (*Aulacophora*, *Chrysochus*) | No | No |
| **Tukra Symptoms** | **No (0 images)** | **No (0 images)** | **No (0 images)** | **No (0 images)** |
| **YOLO Bounding Boxes**| No (Image-level) | Partial | No (Classification) | Yes (RT-DETR .txt) |

---

## 4. Manual Download SOP for Gated External Repositories

For external datasets gated behind interactive login forms (e.g., Baidu AI Studio):

1. **Baidu AI Studio Manual Download:**
   - Navigate to `https://aistudio.baidu.com/datasetdetail/265143/0` in a desktop browser.
   - Click **"Download Dataset"** (数据集下载).
   - Authenticate using international phone verification or GitHub OAuth via PaddlePaddle.
   - Decompress the downloaded archive into `data/raw/natural_field_images/`.
   - Run `python scratch/build_dataset_manifest.py` to cryptographically register and deduplicate new files.
