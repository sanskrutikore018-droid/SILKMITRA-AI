# SILKMITRA AI — CONTROLLED FARMER FIELD PILOT TESTING PLAN

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Document Type:** Pilot Testing Protocol, Field Study Design & Operational Execution Plan  
**Target Locations:** Mandya & Ramanagara (Karnataka), Baramati (Maharashtra)  
**Pilot Cohort:** 50 Registered Sericulture Rearers across 2 Agricultural Seasons  
**Date:** November 27, 2026  

---

## 1. Pilot Objectives & Key Hypotheses

The Controlled Field Pilot moves SILKMITRA AI from an isolated development environment into real mulberry gardens and silkworm rearing sheds.

### Core Objectives:
1. **Clinical Diagnostic Accuracy:** Evaluate the accuracy of the 48-D SVM classifier and YOLO candidate proposer against expert field diagnoses made by Sericulture Extension Officers (SEOs).
2. **Empirical Yield Calibration:** Collect empirical cocoon harvest data from 50 verified rearings to replace the synthetic 80-record yield model with a validated machine learning regression pipeline.
3. **Usability & Language Accessibility:** Measure system adoption, clarity of Kannada and Marathi interfaces, and the effectiveness of camera-assisted photo capture by smallholder farmers.

```mermaid
gantt
    title SILKMITRA AI Controlled Field Pilot Schedule
    dateFormat  YYYY-MM-DD
    section Preparation
    Farmer Onboarding & Consent       :2027-01-05, 14d
    Shed & Garden Baseline Survey     :2027-01-15, 10d
    section Rearing Cycle 1
    Chawki Incubation & Leaf Checks   :2027-02-01, 8d
    Late-Age Rearing & Climate Sync   :2027-02-09, 18d
    Cocoon Harvest & Market Weighing  :2027-02-27, 5d
    section Cycle 1 Analysis
    Model Calibration & SEO Feedback  :2027-03-05, 14d
    section Rearing Cycle 2
    Validation Rearing Cycle          :2027-03-25, 30d
    Final Evaluation & Publication    :2027-04-25, 15d
```

---

## 2. Pilot Cohorts & Site Selection

### Cohort 1: Southern Karnataka Sericultural Belt (30 Farmers)
* **Districts:** Ramanagara (Silk City), Mandya, and Chamarajanagar.
* **Silkworm Strain:** Multivoltine $\times$ Bivoltine Crossbreed (*Pure Mysore* $\times$ *CSR2*).
* **Mulberry Variety:** Predominantly Victory-1 (V1) under irrigated conditions.
* **Coordinating Authority:** District Sericulture Directorate, Karnataka; Central Silk Board Extension Cell.

### Cohort 2: Western Maharashtra Bivoltine Belt (20 Farmers)
* **Districts:** Baramati (Pune district) and Sangli.
* **Silkworm Strain:** Bivoltine Double Hybrid (*FC1* $\times$ *FC2* / *CSR2* $\times$ *CSR4*).
* **Mulberry Variety:** V1 and G4 under drip irrigation.
* **Coordinating Authority:** State Directorate of Sericulture, Maharashtra.

---

## 3. Weekly Execution Protocol (Complete Rearing Lifecycle)

```mermaid
flowchart LR
    W1["Day 1-8: Chawki Stage<br>Chawki leaf check, Temp 26-28°C, RH 80-85%"] --> W2["Day 9-18: 3rd & 4th Instar<br>Bed expansion, daily weather alerts"]
    W2 --> W3["Day 19-26: 5th Instar<br>Max leaf intake (85%), space check (4.5 sqft/DFL)"]
    W3 --> W4["Day 27-30: Mountage / Chandrike<br>Spinning, thermal maintenance (25°C, 65% RH)"]
    W4 --> W5["Day 35: Harvest & Market<br>Official Cocoon Weighing at Gov Market"]
```

### Phase 1: Onboarding & Baseline Survey (Days 1–10)
- In-person orientation conducted at local Chawki Rearing Centers (CRCs).
- Execution of informed consent in Kannada or Marathi.
- Baseline farm audit: mulberry plot area (acres), variety, rearing shed dimensions (sq ft), ventilation fixtures, and smartphone model.

### Phase 2: Active Rearing Monitoring (Days 11–36)
- **Leaf Health Checks:** Farmer captures a leaf photograph prior to each major feeding transition (Day 1, Day 9, Day 19). Images upload directly to `/api/v1/farmer/collect-sample`.
- **Climate Synchronizer:** System checks Open-Meteo forecasts daily. If ambient temperatures exceed 31°C or humidity drops below 60%, automated microclimate alerts are sent in Kannada/Marathi.
- **Rearing Capacity Adjustment:** Farmers log their actual leaf harvest biomass to verify the $11.5\text{ kg/DFL}$ feeding formula.

### Phase 3: Cocoon Harvest & Market Ground Truth (Days 37–42)
- Cocoons are harvested from chandrike spinning frames on Day 7 after spinning.
- Official commercial weighing is recorded at the Government Cocoon Market:
  - Gross cocoon weight (kg)
  - Number of single cocoons per kg (cocoon count)
  - Defective / melted cocoon percentage
  - Official market rate (₹ / kg)

---

## 4. Ethical Safeguards & Farmer Protection

1. **Strict Anonymization:** No personal names, phone numbers, Aadhaar numbers, or cadastral survey numbers are linked to datasets. All records use `FARMER_<district>_<id>`.
2. **Pesticide Safety Boundary:** The system **never prescribes unverified or off-label chemical formulations**. All phytosanitary guidance specifies approved Central Silk Board fungicides (0.2% Carbendazim / Mancozeb) and enforces mandatory 10–14 days withholding periods before feeding foliage to larvae.
3. **Data Remuneration:** Participating farmers receive mobile data stipends (₹500 / rearing cycle) to offset connectivity costs incurred while submitting research imagery.
4. **No Financial Risk:** In the event of agricultural crop failure, farmers are supported through standard government crop insurance; the platform is clearly introduced as an advisory companion, not an egg guarantee.

---

## 5. Success Metrics & Key Performance Indicators (KPIs)

| KPI Dimension | Baseline Prototype | Field Pilot Target | Measurement Mechanism |
|---|:---:|:---:|---|
| **Foliar Diagnostic Accuracy** | 97.2% (Benchmark) | $\ge 90.0\%$ in Field | Pathologist cross-check on 500 field samples |
| **Yield Prediction MAE** | 5.82 kg (Synthetic) | $\le 4.50\text{ kg}$ Empirical | Predicted yield vs official market weighment |
| **Farmer Interface Adoption** | N/A | $\ge 80\%$ Completion | Weekly active sample submissions |
| **Language Usability Score** | N/A | $\ge 4.2 / 5.0$ CSAT | Local language survey administered at market |
| **Camera Capture Success** | N/A | $\ge 92\%$ Usable Images | Pathologist image quality rating |
