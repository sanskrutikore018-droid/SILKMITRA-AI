# Phase 8: Expert Validation Protocol (Agricultural & Pathology Review)

**Status:** **PENDING — Awaiting Formal Field Review by Certified Sericulture Specialists**  
**Target Reviewers:** Central Silk Board (CSB) / CSRTI Mysuru Scientists, State Sericulture Extension Officers (SEOs), University Plant Pathologists

---

## 1. Objective
Establish blinded, independent agreement between **SILKMITRA AI** digital outputs and certified sericulture experts across foliar pathology, chemical safe waiting periods, rearing capacity safety, and microclimate advisories before clinical/agronomic deployment.

## 2. Foliar Pathology Blind Review Protocol
- **Sample Panel:** Minimum `100` fresh field mulberry leaf photographs collected across Karnataka/Maharashtra/Tamil Nadu sericulture belts (`20` Healthy, `20` Leaf Rust, `20` Leaf Spot, `20` Powdery Mildew, `20` Tukra/mealybug curl).
- **Blinding:** Experts classify unlabelled leaf images and rank lesion severity (`None / Mild <10% / Moderate 10-25% / Severe >25%`) prior to seeing SVM/YOLO outputs.
- **Pass Criteria:**
  - Expert-model agreement (`Cohen's kappa >= 0.80`) on covered classes (`Healthy`, `Leaf Rust`, `Leaf Spot`).
  - Safe out-of-distribution handling: **>= 90%** of `Powdery Mildew` and `Tukra` field cases trigger `Uncertain / Inconclusive` (`confidence < 0.60`) or expert escalation rather than confident misdiagnosis as `Healthy`.

## 3. Agronomic & Clinical Advisory Sign-Off Checklist
Experts must audit and sign off on:
1. Chemical dosages & waiting periods (`0.1-0.2% Carbendazim: 5-7 days`, `0.2% Mancozeb: 10 days`, `0.1% Carbendazim + 0.01% Plantomycin: 15 days`).
2. Chawki (`26-28°C, 80-85% RH`) vs Late-Age (`23-26°C, 70-75% RH`) environmental triggers and bed disinfectants (`Vijetha` / `Ankush` @ `3-4 g/sq ft`).
3. Explicit separation of user-defined capacity rule vs breed-calibrated 100-DFL CSB norms (`shoot` vs `plucked` leaf).
