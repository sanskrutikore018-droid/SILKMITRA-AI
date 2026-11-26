# SILKMITRA AI — Mulberry Leaf Dataset Source Research (Step 2 — Audited Version)

**Document Version:** 2.0.0 (Audited & Scientifically Corrected)  
**Audit Date:** November 24, 2026  
**Auditor & Specialist:** Senior Computer Vision Researcher, Agricultural AI/ML Scientist & Dataset Auditor  
**Scope:** Rigorous, evidence-based verification of datasets, research papers, DOIs, and institutional repositories for mulberry pathology.

---

## 1. Executive Summary & Audit Corrections

This audited document corrects and supersedes Version 1.0.0. All previous assumptions regarding automated dataset availability, community annotation validity, and journal publication DOIs have been forensically re-verified against primary scientific literature.

### Major Scientific Corrections:
1. **Mendeley Data (`10.17632/ds45yy9jrc.3`):** This is a **cultivar classification dataset** of 5,262 images across 10 varieties. It is **NOT** a disease pathology dataset and contains zero disease labels. It cannot be used as a ground-truth disease dataset without manual pathology inspection.
2. **Zenodo DOI (`10.5281/zenodo.7495752`):** This points to a **research paper publication record** (IJISRT journal article by Nimbal et al.), **NOT a downloadable image dataset**. The claim that it hosts a 150-image downloadable archive has been **RETRACTED as INACCURATE**.
3. **MDPI Forests Paper (`10.3390/f15071188` — Zhang et al., 2024):** Utilized 871 raw field images from Rajshahi, Bangladesh (augmented to 3,000) for YOLOv8. However, the data availability statement confirms: *"Data are contained within the article."* **No public repository download link exists; raw images are NOT publicly downloadable.**
4. **PLOS ONE Paper (`10.1371/journal.pone.0298700` — Wen et al., 2024):** Sourced healthy cultivar images from Nahiduzzaman's Kaggle mirror and added custom Guangxi field images for Red Rust, Leaf Spot, and Powdery Mildew. **Zero bounding box annotations exist** (classification task only), and the custom disease images are **NOT publicly downloadable**.
5. **Roboflow Universe Projects:** Community uploads (such as `projects-wvaxa/mulberry-leaf-4soxt`) contain unverified, self-labeled community tags with duplicate crops. They lack clinical sericultural pathologist verification and cannot be trusted for scientific model training without expert re-annotation.

---

## 2. Detailed Audit of Investigated Sources

### Source 1: Mendeley Data — "Mulberry Leaf Dataset" (Chompookham & Surinta)
* **Official URL:** `https://data.mendeley.com/datasets/ds45yy9jrc/3`
* **DOI:** `10.17632/ds45yy9jrc.3` (Version 3)
* **Associated Paper:** *"Mulberry leaf dataset for image classification task"* (Data in Brief)
* **Total Images:** **5,262 images** (JPEG format, standardized $224 \times 224$ px)
* **Actual Classes:** 10 Cultivars:
  1. Chiang Mai 60 (386)
  2. Buriram 60 (500)
  3. Kamphaeng Saen 42 (640)
  4. Mixed Breed (761)
  5. King Red (500)
  6. King White (350)
  7. Black Australia (637)
  8. Taiwan Maechor (500)
  9. Taiwan Strawberry (500)
  10. Black Austurkey (488)
* **Download Accessibility:** **VERIFIED DOWNLOADABLE** (ZIP archive on Mendeley Data and Kaggle mirror).
* **License:** **CC BY 4.0** (Open Access with attribution).
* **Scientific Verdict:** **GROUP A (Cultivar Reference Only).** These images were collected for cultivar discrimination under natural outdoor lighting. They contain **zero disease annotations**. While the leaves were captured from live trees, natural weathering and tears mean they cannot serve as certified pathology controls without clinical screening.

---

### Source 2: MDPI Research Paper — "Detection of Mulberry Leaf Diseases Based on Improved YOLOv8"
* **Official URL:** `https://www.mdpi.com/1999-4907/15/7/1188`
* **DOI:** `10.3390/f15071188`
* **Authors:** Ming Zhang, Chang Yuan, Qinghua Liu, et al. (*Forests*, July 2024)
* **Original Image Count:** **871 raw high-resolution field images** captured via DSLR in Rajshahi, Bangladesh.
* **Augmented Image Count:** **3,000 images** (expanded using rotation, brightness, blur, Gaussian noise).
* **Disease Categories Studied:** Brown spot, Powdery mildew, Sooty leaf spot, Healthy.
* **Annotation Format:** LabelImg bounding boxes (`.txt` YOLO format) split 7:2:1.
* **Download Accessibility:** **NOT PUBLICLY AVAILABLE.**
  * Data Availability Statement: *"Data are contained within the article."*
  * No public dataset repository (Kaggle/Zenodo/GitHub) is provided. Raw images cannot be downloaded directly and require corresponding author data requests.
* **Scientific Verdict:** Confirms YOLOv8 is highly effective for mulberry disease detection, but **cannot be used as an open training source without author data-sharing approval**.

---

### Source 3: PLOS ONE Research Paper — "Recognition of Mulberry Leaf Diseases Based on SENet"
* **Official URL:** `https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0298700`
* **DOI:** `10.1371/journal.pone.0298700`
* **Authors:** Chunming Wen, Wangwang He, Wanling Wu, et al. (*PLOS ONE*, Feb 2024)
* **Disease Categories Studied:** Red Rust, Leaf Spot, Powdery Mildew, Healthy.
* **Dataset Structure:** Combines public cultivar images (Nahiduzzaman Kaggle mirror) with custom field images captured at the Sericulture Technology Promotion Station of Guangxi, China.
* **Annotation Availability:** **NONE (0 Bounding Boxes).** The study is an image-level classification task using SENet/ResNet.
* **Download Accessibility:** **NOT PUBLICLY AVAILABLE AS A DISEASE DATASET.**
  * Only Nahiduzzaman's cultivar dataset is linked. The custom Guangxi disease imagery is not hosted on an open repository.

---

### Source 4: Zenodo DOI 10.5281/zenodo.7495752 (Nimbal et al., 2022)
* **Official URL:** `https://doi.org/10.5281/zenodo.7495752`
* **Publication:** *International Journal of Innovative Science and Research Technology (IJISRT)*, Vol. 7, Issue 12, Dec 2022.
* **Title:** "Mulberry Leaf Disease Detection"
* **Scientific Verdict:** **RESEARCH PAPER RECORD ONLY — NOT A DATASET.**
  * The DOI points to an archived PDF copy of the published journal paper.
  * No downloadable image zip, CSV, or annotation archive exists on Zenodo under this DOI. Previous claims describing this as a 150-image dataset are **RETRACTED**.

---

### Source 5: Roboflow Universe Community Projects
* **Example Project:** `projects-wvaxa/mulberry-leaf-4soxt`
* **Reported Classes:** `Disease_Free_leaves`, `Leaf_Rust`, `Leaf_spot`
* **Download Accessibility:** Exportable via Roboflow API.
* **Scientific Verdict:** **UNVERIFIED SCIENTIFIC INTEGRITY.**
  * Community uploads on Roboflow Universe are un-vetted student or hobbyist projects.
  * Disease labels lack clinical sericultural pathology validation.
  * Images include synthetic crop duplicates.
  * Relying on uncertified community labels poses extreme risks of model hallucination.

---

## 3. Summary of Evidence Table

| Source Name | Primary Reference | Nature of Resource | Verified Images | Pathology Labels? | Bounding Boxes? | Direct Download? | Verified License |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Mendeley Data** | `10.17632/ds45yy9jrc.3` | Open Dataset | 5,262 | **No** (Cultivars) | No | **Yes** | CC BY 4.0 |
| **MDPI Forests** | `10.3390/f15071188` | Journal Article | 871 orig / 3k aug | Yes (4 classes) | Yes (LabelImg) | **No** (Private) | Open Access Paper |
| **PLOS ONE** | `10.1371/journal.pone.0298700` | Journal Article | Custom Guangxi | Yes (4 classes) | No | **No** (Private) | Open Access Paper |
| **Zenodo** | `10.5281/zenodo.7495752` | Journal Article | 0 (Paper only) | N/A | No | **No Dataset** | CC BY 4.0 (Paper) |
| **Roboflow Universe** | `projects-wvaxa/...` | Community Upload | ~100–300 | Unverified | Yes | **Yes** | CC BY 4.0 |
| **CSRTI / CSB** | Central Silk Board | Institutional Archive | Manuals/Plates | Yes (Clinical) | No | **No (Govt)** | Institutional |
