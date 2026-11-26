# SILKMITRA AI — Disease-Wise Data Availability & Evidence Verification (Step 2 — Audited Version)

**Document Version:** 2.0.0 (Audited & Scientifically Corrected)  
**Audit Date:** November 24, 2026  
**Auditor:** Senior Computer Vision Researcher & Agricultural AI/ML Scientist  
**Scope:** Realistic assessment of data availability for the 5 target sericulture disease categories.

---

## 1. Ground Truth Audit of the 5 Target Disease Categories

All claims of "available images" in open repositories have been strictly audited against verified downloads and primary literature.

| # | Target Disease Category | Causal Pathogen | Verified Open-Access Images | Verified Clinical Labels? | Bounding-Box Status | Scientific Availability Status |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| **1** | **Healthy Mulberry Leaf** | Asymptomatic Control | **0 Certified Clinical**<br>*(5,262 Cultivar Images on Mendeley)* | **No** (Mendeley data is cultivar-labeled) | No | **PARTIALLY VERIFIED**<br>Must be screened by a pathologist before use as controls. |
| **2** | **Cercospora Leaf Spot** | *Cercospora moricola* | **0 Open Certified**<br>*(871 in MDPI paper - Private)* | **No Open Access** | Private Only (LabelImg) | **NOT AVAILABLE OPENLY**<br>Requires author data-sharing or field collection. |
| **3** | **Powdery Mildew** | *Phyllactinia corylea* | **0 Open Certified**<br>*(Evaluated in MDPI/PLOS - Private)* | **No Open Access** | Private Only | **NOT AVAILABLE OPENLY**<br>Requires field collection in winter rearing season. |
| **4** | **Leaf Rust** | *Cerotelium fici* | **0 Open Certified**<br>*(Unverified Roboflow uploads)* | **Unverified Community** | Community Only | **UNVERIFIED IN OPEN REPOSITORIES**<br>Requires expert validation. |
| **5** | **Tukra Disease** | *Maconellicoccus hirsutus* | **0 Open Images** | **None** | None | **COMPLETELY UNAVAILABLE OPENLY**<br>Documented only in CSB print bulletins. |

---

## 2. Forensic Analysis of Data Deficits

### Class 1: Healthy Mulberry Leaf
* **Previous Claim:** 5,262 verified healthy images available from Mendeley Data.
* **Audited Reality:** The Mendeley dataset (`10.17632/ds45yy9jrc.3`) was constructed exclusively for **cultivar classification** across 10 varieties (Chompookham & Surinta). It is **not** a pathology dataset. While photographed from living trees, individual leaves exhibit natural tears, weathering, and dust. They cannot be certified as disease-free control leaves without clinical screening.

### Class 2: Cercospora Leaf Spot
* **Previous Claim:** 450–600 annotated images on Roboflow/Zenodo.
* **Audited Reality:** **UNVERIFIED.** Zenodo hosts only an article PDF, not images. Roboflow contains unverified community tags labeled simply "leaf_spot" without specifying whether the causal agent is *Cercospora moricola*, *Pseudocercospora mori*, or bacterial blight. MDPI paper 15/7/1188 possesses 871 field images of brown spot, but the raw data is private.

### Class 3: Powdery Mildew
* **Previous Claim:** 80–120 images available on Zenodo/papers.
* **Audited Reality:** **RETRACTED.** No open-download image dataset exists on Zenodo. While studied in MDPI and PLOS ONE papers, those datasets are not publicly hosted for download. Open availability is effectively **0 certified images**.

### Class 4: Leaf Rust
* **Previous Claim:** 400–550 images on Roboflow/Zenodo.
* **Audited Reality:** Community Roboflow uploads labeled "leaf_rust" are un-vetted, lack sericultural pathologist verification, and contain duplicate synthetic crops. Open verified availability is **0 certified images**.

### Class 5: Tukra Disease
* **Audited Reality:** **0 images available anywhere online in public datasets.** Tukra produces apical curling and stunted growth. It is documented only in printed CSB research bulletins.

---

## 3. Revised Scientific Dataset Target

Because open repositories do not provide verified, ready-to-use disease datasets with bounding boxes, SILKMITRA AI cannot fabricate counts or rely on unverified community tags.

### Proposed Practical Acquisition Targets:
* **Group A (Cultivar Reference):** Select and visually verify **300 unblemished leaves** from Mendeley Data (`ds45yy9jrc.3`) for baseline morphological and color reference.
* **Group B (Pathology Dataset — To be Collected):**
  * Cercospora Leaf Spot: **150 original field photos** (Ramanagara sericulture belt / CSRTI).
  * Powdery Mildew: **150 original field photos** (Winter season field survey).
  * Leaf Rust: **150 original field photos** (Post-monsoon field survey).
  * Tukra Disease: **100 original field photos** (Summer sericulture survey).
  * Certified Healthy Controls: **150 original field photos** (Matched farm controls).
* **Total Realistic Target:** **700 original clinical images** annotated with bounding boxes in CVAT by a trained agricultural specialist.
