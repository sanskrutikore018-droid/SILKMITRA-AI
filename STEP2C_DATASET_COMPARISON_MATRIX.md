# SILKMITRA AI — Step 2C: Comprehensive Dataset Comparison Matrix & Pathological Compatibility Analysis

**Document Version:** 3.0.0 (Audited & Corrected Evidence Version)  
**Audit Date:** November 25, 2026  
**Auditor:** Senior AI/ML Dataset Engineer & Agricultural Pathologist  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Milestone:** **STEP 2C AUDIT COMPLETED**

---

## 1. Exact Master Dataset Comparison Matrix

| Metric / Parameter | Kaggle Dataset (`nahiduzzaman13`) | Mendeley Data Dataset (`ds45yy9jrc.3`) | MDPI Forests Paper (Zhang et al., 2024) | PLOS ONE Paper (Wen et al., 2024) | Roboflow Universe (`projects-wvaxa`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dataset Title** | Mulberry Leaf Dataset | Mulberry Leaf Dataset | YOLOv8-RFMD Disease Dataset | SENet Mulberry Disease Dataset | Mulberry Leaf Dataset |
| **Originating Institution** | Bangladesh Sericulture Development Board (BSDB), Rajshahi | Mahasarakham University, Thailand | Hebei Agricultural University & BSDB Rajshahi | Guangxi University & Sericulture Promotion Station | Community Workspace (`projects-wvaxa`) |
| **Associated Paper / DOI** | *Front. Plant Sci.* 14:1175515 & *IEEE Access* (2024) | *Data in Brief* (2022) DOI: `10.17632/ds45yy9jrc.3` | *Forests* 2024, 15(7), 1188 DOI: `10.3390/f15071188` | *PLOS ONE* 2024, 19(2):e0298700 DOI: `10.1371/journal.pone.0298700` | None (Community project) |
| **Dataset Counts Reported** | **1,091 images** (Metadata-reported; unverified on local disk) | **5,262 images** (Metadata-reported; unverified on local disk) | **871 original images reported** (Selected 600) | **Table 1 split count: 2,660** (Original count unreported; includes augmented images) | **1,043 images** (Verified on project page) |
| **Total Archive Size** | **11,438,896,802 bytes (~11.44 GB)** | ~2.1 GB uncompressed | Un-published private archive | Un-published private archive | Standard web export |
| **Image Resolution** | **$4,000 \times 6,000$ pixels** (DSLR) | $224 \times 224$ pixels (JPEG) | High-resolution DSLR captures | Standardized CNN resolution ($256 \times 256$ px) | Resized/standardized web export |
| **Healthy Images** | **440 images** (Metadata-reported) | 5,262 (10 cultivars) | Sub-split included in 871 | **727** (Table 1 split count) | Tagged `Disease_Free_leaves` |
| **Leaf Rust Images** | **489 images** (Metadata-reported) | 0 images | Documented in paper context | **684** (Table 1 split count) | Tagged `Leaf_Rust` |
| **Leaf Spot Images** | **162 images** (Metadata-reported) | 0 images | Brown spot included in 871 | **675** (Table 1 split count) | Tagged `Leaf_spot` |
| **Powdery Mildew Images** | **0 images** | 0 images | Powdery mildew in 871 | **574** (Table 1 split count) | 0 images |
| **Tukra Disease Images** | **0 images** | 0 images | 0 images | 0 images | 0 images |
| **Data Expansion / Augmentation** | 0 in raw metadata | 0 in raw metadata | 3,000 augmented images | Expanded for certain categories via brightness, contrast, flipping, Gaussian noise | Synthetic augmented variants |
| **Bounding Box Annotations**| **No** (Image-level folders) | **No** (Image-level cultivars) | **Yes** (LabelImg `.txt` in paper) | **No** (SENet classification only) | **Yes** (YOLOv8 PyTorch format) |
| **Verified License** | **CC0: Public Domain** | **CC BY 4.0** | Paper CC BY 4.0 (Data un-published) | Paper CC BY 4.0 (Data un-published) | **CC BY 4.0** |
| **Download Access Status** | **Accessible via Kaggle Web/API** (Requires Kaggle login/credentials) | **Accessible via Mendeley Web** (Requires browser session) | **Not Accessible Openly** (Data contained within article) | **Not Accessible Openly** (Guangxi images un-published) | **Accessible via Roboflow API / Web Export** |
| **Scientific Reliability** | **High in Metadata** (BSDB expert annotation; pending disk audit) | **High in Metadata** (Botanical Cultivars) | **High in Paper** (Methodology only) | **High in Paper** (Methodology only) | **Unverified** (Community tags) |

---

## 2. Pathological Compatibility Analysis for the Five Target Classes

SILKMITRA AI's diagnostic system must align with the official sericultural pathology established by the **Central Silk Board (CSB)** and **CSRTI Mysore**.

```
SILKMITRA AI Target Classes:
1. Healthy Mulberry Leaf (Control)
2. Cercospora Leaf Spot (Cercospora moricola)
3. Powdery Mildew (Phyllactinia corylea)
4. Leaf Rust (Cerotelium fici)
5. Tukra Disease (Maconellicoccus hirsutus)
```

| # | SILKMITRA AI Target Class | Available Literature / Dataset Representation | Taxonomic & Pathological Compatibility | Scientific Evidence, Rules & Restrictions |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Healthy Mulberry Leaf** | Kaggle Rajshahi (440 metadata)<br>Mendeley Cultivars (5,262 metadata)<br>PLOS ONE Table 1 (727 split count) | **Directly compatible (Kaggle) / Potentially compatible (Mendeley)** | **BSDB Rajshahi Healthy leaves (440 images reported) are certified controls.** Mendeley cultivar images were collected for variety discrimination; a screened subset of 300 leaves can serve as negative background controls, but cannot replace certified pathology controls without visual screening. |
| **2** | **Cercospora Leaf Spot**<br>(*Cercospora moricola*) | Kaggle Rajshahi (162 metadata)<br>MDPI "Brown Spot"<br>PLOS ONE Table 1 (675 split count)<br>Roboflow "Leaf_spot" | **Potentially compatible; expert verification required** | **RULE: Do NOT automatically equate Brown Spot or Leaf Spot with Cercospora.**<br>In Bangladesh (Rajshahi) and Karnataka, foliar spots are caused by *Cercospora moricola*, *Pseudocercospora mori*, or *Phloeospora maculans*. The Kaggle BSDB dataset labels these as "leaf spot". Verification by conidial morphology or sericultural pathologist review is mandatory before assuming pure *Cercospora moricola*. |
| **3** | **Powdery Mildew**<br>(*Phyllactinia corylea*) | MDPI Forests (tested in 871)<br>PLOS ONE Table 1 (574 split count) | **Directly compatible in literature; Missing in public downloads** | **RULE: Direct morphological compatibility.**<br>The teleomorph *Phyllactinia corylea* causes the same white powdery mycelial patches on the abaxial leaf surface worldwide. However, it is **completely absent from the public Kaggle dataset** (0 images). |
| **4** | **Leaf Rust**<br>(*Cerotelium fici*) | Kaggle Rajshahi (489 metadata)<br>PLOS ONE Table 1 (684 split count)<br>Roboflow "Leaf_Rust" (1,043 set) | **Directly compatible (Rajshahi BSDB) / Incompatible (Chinese Red Rust)** | **RULE: Do NOT equate Chinese Red Rust with Indian Leaf Rust.**<br>In Guangxi, China, red rust is often caused by *Aecidium mori* (systemic swelling and orange aecia on veins and shoots). In India (CSB) and Bangladesh (BSDB), leaf rust is caused by *Cerotelium fici* (discrete brownish pinhead pustules on lower leaf surface). The Kaggle BSDB Rajshahi dataset matches South Asian *Cerotelium fici* etiology. |
| **5** | **Tukra Disease**<br>(*Maconellicoccus hirsutus*) | None in any investigated computer vision dataset or paper | **Completely missing from all public datasets** | **RULE: Whole-shoot imaging required; not isolated leaves.**<br>Tukra is caused by toxic salivary secretions of the pink mealybug, causing apical internode stunting, severe leaf curling, and petiole flattening. An isolated leaf disc cannot capture the symptom geometry. **Must be captured as whole-shoot / plant-level photographs on Indian farms.** |

---

## 3. Retraction of Unsupported Assertions

1. **Retraction of "700 Images Scientifically Established Minimum":**
   * *Previous Claim:* 700 images was described as a "scientifically established minimum".
   * *Audited Correction:* **RETRACTED.** The 700-image figure was an arbitrary planning heuristic. In empirical machine learning, sample size requirements are dictated by task complexity, model architecture, loss function convergence, and class imbalance metrics (e.g. mAP50 on held-out validation sets). We do not impose an ungrounded mathematical minimum.
2. **Retraction of Describing PLOS ONE Table 1 (2,660 Images) as "Original Photographs":**
   * *Previous Claim:* Table 1 was cited as comprising "2,660 original images".
   * *Audited Correction:* **RETRACTED.** Sections 3.1 and 3.2 of the PLOS ONE paper describe dataset expansion via four augmentation techniques (brightness enhancement, contrast enhancement, level flipping, and Gaussian noise) applied to balance classes. Table 1 represents the experimental 8:1:1 split partition counts (2,130 train, 265 val, 265 test). The exact count of original field photographs is unreported in the paper and must not be invented.
