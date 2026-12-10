# Phase 5: Sericulture Scientific Reference Final Verification Report

**Project:** SILKMITRA AI  
**Verified Sources:** Central Silk Board (CSB) / Central Sericultural Research & Training Institute (CSRTI, Mysuru), FAO / Rajan & Himantharaj (*Silkworm Rearing Technology*, 2005), Krishi Vigyan / Karnataka Sericulture Department Technical Bulletins, and project knowledge registry (`backend/app/data/knowledge_base/sericulture_knowledge_sources.json`).

---

## 1. Comprehensive Parameter & Reference Registry

| Parameter | Recommended Standard | Unit | Silkworm Stage / Disease | Breed Applicability | Source / Authority | Year | Verification Status |
|---|---|---|---|---|---|---|---|
| **Rearing Room Microclimate (Chawki)** | 26–28°C temp; 80–85% RH | °C / % RH | 1st–2nd Instar | Crossbreed & Bivoltine | CSRTI Mysuru / CSB Chawki Package | 2018–2021 | **Scientifically Verified** |
| **Rearing Room Microclimate (Late Age)** | 23–26°C (up to 28°C upper bound); 70–75% RH | °C / % RH | 3rd–5th Instar | Crossbreed & Bivoltine | CSRTI Mysuru / CSB Late-Age Guidelines | 2018–2021 | **Scientifically Verified** |
| **Bed Space (100 DFLs Peak 5th Instar)** | 400–450 sq ft (Crossbreed); 450–500 sq ft (Bivoltine shoot) | sq ft / 100 DFLs | 5th Instar Peak | Breed-specific | CSB / CSRTI Rearing Packages | 2018–2021 | **Scientifically Verified** |
| **Plucked Mulberry Leaf (100 DFLs Full Cycle)** | 350–400 kg (Crossbreed); 400–525+ kg (Bivoltine V1) | kg plucked leaf / 100 DFLs | Egg to Spinning | Breed-specific | CSB / CSRTI Mysuru Package | 2018–2021 | **Scientifically Verified** |
| **Shoot-Harvest Biomass (100 DFLs Full Cycle)** | ~1,150–1,350 kg shoot + leaf weight | kg shoot biomass / 100 DFLs | 1st–5th Instar | General / Bivoltine shoot | Rajan & Himantharaj (CSB *Silkworm Rearing Technology*) | 2005 | **Scientifically Verified** |
| **Silkithra Active Capacity Rule** | `1,100 kg` leaves / `400 sq ft` / `50,000` worms | worms | Full Cycle | Breed-invariant (`is_scientifically_validated=False`) | User-Defined Project Specification | 2026 | **Active User Rule (Not Independent Field Data)** |
| **Larval Population per 100 DFLs** | ~40,000–45,000 hatched eggs (400–450 eggs/DFL; ~90–95% hatching) | larvae / 100 DFLs | Brushing | Crossbreed & Bivoltine | CSB Seed Production Standards | 2018–2021 | **Scientifically Verified** |
| **Carbendazim (Bavistin 50% WP) Waiting Period** | **5–7 days** (`0.1%` for Leaf Spot; `0.1%–0.2%` for Leaf Rust) | days before feeding | Leaf Rust / Leaf Spot | All mulberry varieties | CSRTI Mysuru Foliar Disease Pamphlets | 2018–2021 | **Scientifically Verified** |
| **Mancozeb (Dithane M-45 75% WP) Waiting Period** | **10 days** (`0.2%` spray @ 2 g/L) | days before feeding | Leaf Rust (`Cerotelium fici`) | All mulberry varieties | CSRTI / Project Reference Registry | 2018–2021 | **Scientifically Verified** |
| **Carbendazim (0.1%) + Plantomycin (0.01%) Waiting Period** | **15 days** | days before feeding | Mixed Fungal/Bacterial Spot | All mulberry varieties | CSB/CSRTI Plant Protection Advisory | 2021 | **Scientifically Verified** |
| **Shed Disinfection (Pre-Brushing)** | 2.5% Bleaching Powder in 0.3% Slaked Lime | % w/v solution | Pre-Brushing Hygiene | All breeds | CSRTI Mysuru Hygiene Protocol | 2021 | **Scientifically Verified** |
| **Bed Disinfectant (After Molt)** | Vijetha / Ankush @ 3–4 g / sq ft (or Slaked Lime @ 5 g/sq ft during >85% RH) | g / sq ft | Post-Molt | All breeds | CSRTI Mysuru Disease Management | 2021 | **Scientifically Verified** |

---

## 2. Resolved Conflicts & Clarifications

### A. Fungicide Safe Waiting-Period Discrepancy Resolved
Previously, `disease_svm_meta.json`, `disease_model_loader.py`, `assistant_service.py`, and `localizeBackend.js` mixed **5 days**, **5–7 days**, **10 days**, and **10–14 days** interchangeably on sprays mentioning both `Carbendazim` and `Mancozeb`. This created a food-safety ambiguity if a farmer used `0.2% Mancozeb` and harvested after 5 days.  
**Implemented Resolution:** All active advisories across `disease_model_loader.py`, `disease_svm_meta.json`, `assistant_service.py`, and `localizeBackend.js` (EN/HI/KN/MR) now state chemical-specific waiting periods explicitly:
- **0.1–0.2% Carbendazim (Bavistin):** `5–7 days`
- **0.2% Mancozeb (Dithane M-45):** `10 days`
- **0.1% Carbendazim + 0.01% Plantomycin:** `15 days`
- **General / systemic agrochemicals / unknown sprays:** `10–14+ days`

### B. Rearing Capacity Formula vs CSB Norms Reconciliation
- The application's active rearing capacity endpoint (`predict_rearing_capacity` in `backend/app/services/rearing_capacity.py`) preserves the required user-defined formula `floor(min((leaf_kg / 1100) * 50000, (space_sqft / 400) * 50000))` identically across every endpoint and test (`is_scientifically_validated=False`, `is_ml_trained=False`).
- In scientific context, the `1,100 kg` denominator aligns closely with **shoot-harvested gross biomass** (twigs + leaves, `~1,150–1,350 kg` per `100 DFLs` / `40,000–45,000` larvae, vs `350–525 kg` pure *plucked* leaves). The `400 sq ft` space baseline aligns closely with peak 5th-instar bed area for `~40,000` crossbreed worms (`400–450 sq ft`). `rearing_capacity.py` now records this CSB shoot-vs-plucked comparison transparently inside `calculation_metadata["csb_reference_note"]` without modifying user-formula numeric outputs or applying unverified breed multipliers.
