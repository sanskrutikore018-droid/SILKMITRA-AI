# SILKMITRA AI — Real-World Validation & Deployment Roadmap

**Document Reference:** `SILKMITRA-ROADMAP-2026-VAL-01`  
**Target Region:** Karnataka, Maharashtra, Andhra Pradesh, Tamil Nadu sericulture belts  
**Target Timeline:** 2026 – 2027  
**Executive Sponsor:** Product Architecture & Agricultural AI Division  

---

## 1. Vision & Strategic Rationale

SILKMITRA AI has achieved 100% full-stack and architectural completion in controlled laboratory environments. However, deploying agricultural AI to Indian sericulture farmers requires rigorous multi-season field validation, expert institutional alignment with the Central Silk Board (CSB), and clinical calibration against natural farm variables.

```mermaid
flowchart LR
    P1["Phase 1: Institutional Research Station Validation (Months 1-3)"] --> P2["Phase 2: Progressive Farmer Pilot Cohort (Months 4-6)"]
    P2 --> P3["Phase 3: Multi-District Multi-Season Field Trials (Months 7-12)"]
    P3 --> P4["Phase 4: State Department Scale & Extension Integration (Months 13+)"]
```

---

## 2. Four-Phase Validation Roadmap

### Phase 1: Institutional Research Station Validation (Months 1–3)
- **Primary Goal:** Verify computer vision and agronomic logic under controlled research plot conditions alongside certified plant pathologists.
- **Partner Sites:**
  - CSRTI Mysuru experimental plots
  - Regional Sericultural Research Stations (RSRS) in Chikkaballapura and Salem
- **Key Milestones:**
  1. Capture 2,000 clinically validated mulberry leaf images across healthy, leaf rust (*Cerotelium fici*), leaf spot (*Cercospora moricola*), powdery mildew (*Phyllactinia corylea*), and mealybug Tukra (*Maconellicoccus hirsutus*).
  2. Microscopic verification of all candidate lesions by CSB pathologists.
  3. Validate the 60% uncertainty rejection gate ($P < 0.60$) against ambiguous field leaves.
  4. Collect baseline yield records from 20 research silkworm rearing batches to replace synthetic demonstration yield weights with empirical parameters.

---

### Phase 2: Progressive Farmer Pilot Cohort (Months 4–6)
- **Primary Goal:** User experience, connectivity resilience, and linguistic comprehension testing with 100 progressive silk rearers.
- **Pilot Locations:**
  - Ramanagara (Karnataka) — 30 rearers (Crossbreed PM $\times$ CSR2)
  - Kolar / Chikkaballapura (Karnataka) — 30 rearers (Bivoltine Double Hybrid)
  - Baramati / Sangli (Maharashtra) — 20 rearers (Bivoltine)
  - Anantapur (Andhra Pradesh) — 20 rearers (Crossbreed)
- **Key Milestones:**
  1. Test mobile camera capture (`capture="environment"`) under varied daylight conditions (harsh noon sun, morning shade, low-light rearing shed).
  2. Evaluate usability of Hindi, Kannada, and Marathi localizations with vernacular-speaking farmers.
  3. Measure offline functionality and error recovery when mobile 4G/5G signals drop in rural villages.
  4. Weekly feedback sessions with local Sericulture Extension Officers (SEOs).

---

### Phase 3: Multi-District Multi-Season Field Trials (Months 7–12)
- **Primary Goal:** Multi-season performance auditing across summer, monsoon, and winter rearing cycles with 500 farming families.
- **Key Milestones:**
  1. Gather 10,000 real-world farmer-uploaded leaf samples via `POST /api/v1/farmer/collect-sample`.
  2. Maintain active review queues where district SEOs review and label samples via `POST /api/v1/expert/verify-sample`.
  3. Continuous retraining of the 48-D SVM classifier and fine-tuning of MobileNetV3-Small for on-device APK offline execution.
  4. Real-world cocoon yield regression calibration comparing estimated harvests with actual market weights at Ramanagara and Kolar Government Silk Cocoon Markets.

---

### Phase 4: State Department Scale & Extension Integration (Months 13+)
- **Primary Goal:** Institutional integration with state sericulture directorates and public agricultural advisory services.
- **Target Integrations:**
  - Department of Sericulture, Government of Karnataka
  - Department of Sericulture, Government of Maharashtra
  - Kisan Call Centers and mKisan SMS Advisory Service
- **Key Milestones:**
  1. Integration with state Chawki Rearing Center (CRC) batch allotment systems.
  2. Automated climate early-warning SMS alerts when regional relative humidity drops below 60% or temperatures exceed 31°C.
  3. Full open-access publication of the curated, expert-verified Indian Mulberry Foliar Disease Benchmark Dataset.

---

## 3. Risk Mitigation & Quality Assurance

| Risk Factor | Operational Risk | Mitigation Strategy |
| :--- | :--- | :--- |
| **False Negative on Disease** | Farmer feeds diseased leaf; silkworms contract digestive flacherie | Enforce conservative 60% confidence gate; ambiguous leaves trigger mandatory safety warning. |
| **Inaccurate Yield Expectation** | Farmer makes financial commitments based on model estimate | Display prominent experimental notice on every yield calculation; never guarantee financial returns. |
| **Intermittent Rural Internet** | App fails to load in remote rearing sheds | PWA offline caching of CSB rearing guides and local offline camera preview. |
| **Farmer Privacy Concerns** | Farmers reluctant to share GPS or landholding data | GPS coordinates stripped in memory; location restricted strictly to district/taluk level. |

---

## 4. Verification & Sign-off

- **Development Status:** 100% Development Complete
- **Test Suite Status:** 21 / 21 Backend Tests Passing
- **Production Build:** Static Pre-rendering of 10 Routes Successful
- **Deployment Status:** Ready for Public Web/Cloud Hosting and Institutional Field Pilot
