# SILKMITRA AI — Audited Dataset Acquisition Plan (Step 2 — Audited Version)

**Document Version:** 2.0.0 (Audited & Scientifically Corrected)  
**Audit Date:** November 24, 2026  
**Auditor:** Senior Computer Vision Researcher & Agricultural AI/ML Scientist  
**Scope:** Two-pronged acquisition strategy separating cultivar reference data from clinical pathology data.

---

## 1. Separation of Dataset Groups (Mandatory Architectural Rule)

To prevent severe scientific bias, SILKMITRA AI strictly separates incoming imagery into two distinct groups:

```
+---------------------------------------------------------------------------------------+
| GROUP A: CULTIVAR & VEGETATIVE REFERENCE DATA                                         |
| Source: Mendeley Data (DOI: 10.17632/ds45yy9jrc.3 - Chompookham & Surinta)            |
| Scope: 10 international cultivars (5,262 images).                                     |
| Usage: Baseline vegetative color distribution, chlorophyll reflectance modeling,       |
|        and cultivar background variation.                                             |
| Restriction: CANNOT be used as certified disease-negative pathology training controls  |
|              without visual screening.                                                |
+---------------------------------------------------------------------------------------+

+---------------------------------------------------------------------------------------+
| GROUP B: CLINICAL MULBERRY FOLIAR PATHOLOGY DATA (TO BE ACQUIRED)                     |
| Source: Institutional Data Requests (CSRTI Mysore / Berhampore) + Targeted Field       |
|         Photographic Surveys (Ramanagara, Kolar, Mandya sericulture belts).           |
| Scope: Certified instances of Cercospora, Powdery Mildew, Rust, Tukra, and Healthy.   |
| Usage: YOLOv8 lesion localization and SVM pathogen classification.                    |
| Restriction: Must be verified by sericultural pathologists and annotated in CVAT.     |
+---------------------------------------------------------------------------------------+
```

---

## 2. Research Institution Collaboration Strategy (Pillar 1)

Because published research papers (MDPI Forests 15/7/1188 and PLOS ONE 19/2/e0298700) confirm that field datasets exist but are not publicly hosted for download, direct academic requests are the most legitimate pathway:

### Action Items:
1. **Corresponding Author Data Request (MDPI Paper):**
   * Contact authors Ming Zhang et al. requesting access to the 871 raw field images from Rajshahi, Bangladesh for academic benchmarking under research terms.
2. **Central Sericultural Research & Training Institute (CSRTI Mysore):**
   * Submit an academic collaboration proposal to the Director, CSRTI Mysore (Central Silk Board, Ministry of Textiles).
   * Request access to digitized herbarium slide archives and pathology photographic records for *Cercospora moricola*, *Phyllactinia corylea*, *Cerotelium fici*, and *Maconellicoccus hirsutus*.

---

## 3. Targeted Field Photographic Survey (Pillar 2)

To avoid dependence on third-party permissions, an independent photographic survey is scheduled across Karnataka's premier sericulture belts:

### Field Locations:
1. **Ramanagara Sericulture Cluster** (World's largest cocoon market catchment; extensive V1 and S36 plantations).
2. **Kolar & Chikkaballapur Sericulture Belts** (High-density rearing farms with seasonal powdery mildew and rust outbreaks).

### Rigorous Protocol:
* **Camera:** 12MP–48MP smartphone/DSLR at $90^\circ$ perpendicular angle.
* **Lighting:** Natural diffuse daylight (08:30–10:30 AM or 04:00–05:30 PM).
* **Foliage Surfaces:** Capture both upper (adaxial) and lower (abaxial) surfaces of each symptomatic leaf.
* **Target:** Minimum 150 original images per disease category (total ~700 images).

---

## 4. Manual Annotation & YOLO Preparation Protocol

Once clinical images are acquired:
* **Tool:** CVAT (Computer Vision Annotation Tool) or LabelImg.
* **Format:** YOLO normalized bounding boxes (`class_id x_center y_center width height`).
* **Rule for Healthy Leaves:** Entire leaf blade receives `class_id: 0`.
* **Rule for Spots & Rust:** Bounding boxes enclose discrete lesions plus halos.
* **Rule for Tukra:** Bounding box encloses the malformed apical cluster.
* **Review Gate:** Every annotation batch must be signed off by a qualified botanist or sericulture specialist.
