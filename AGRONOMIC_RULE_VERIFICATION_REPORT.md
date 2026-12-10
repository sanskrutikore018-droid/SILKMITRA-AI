# Phase 5: Agronomic Rule Verification Report

**Scope:** Verification of all active rule engines inside `backend/app/services/` (`rearing_capacity.py`, `recommendation.py`, `climate_service.py`, `decision_engine.py`, `disease_model_loader.py`, `assistant_service.py`).

---

## 1. Audited Modules & Findings

| Module | Rule Logic Inspected | Scientific / CSB Alignment | Action Taken |
|---|---|---|---|
| `rearing_capacity.py` | `floor(min((leaf_kg/1100)*50000, (space_sqft/400)*50000))` | Preserves user-defined estimation formula; transparently sets `is_scientifically_validated=False` and `is_ml_trained=False`; matches shoot-harvest scale rather than plucked-leaf weight | Preserved formula outputs (`Cases A-F` intact); added `csb_reference_note` in `calculation_metadata` explaining shoot vs plucked leaf CSB norms |
| `recommendation.py` | Delegates capacity to `compute_user_defined_capacity` and attaches stage/climate notes | Avoids conflicting legacy DFL calculators; sets validation & ML notices accurately | Verified consistent single source of truth |
| `climate_service.py` | Open-Meteo outdoor API + `evaluate_rearing_suitability` (`23-28°C`, `70-85% RH` general; `chawki_recommendation`: `26-28°C, 80-85% RH`; `late_age_recommendation`: `24-26°C, 70-75% RH`) | Stage-specific Chawki vs Late-Age targets match CSRTI Mysuru microclimate tables and include explicit outdoor-vs-indoor rearing-house disclaimer | Verified accurate |
| `decision_engine.py` | Couples `leaf_analysis`, `climate_data`, and `rearing_capacity`; applies precautionary hold on `is_uncertain` (`<0.60`) and `~25%` biomass cull note on diseased leaves | Safely prioritizes toxicology over quantity; requires SEO consultation for severe/uncertain pathology; delegates waiting period details to clinical module & SEO | Verified safe |
| `disease_model_loader.py` & `disease_svm_meta.json` | Disease advisories (`Leaf Rust`, `Leaf Spot`, `Healthy`) | Previously blended `Carbendazim` (`5-7 days`) and `Mancozeb` (`10 days`) | **Updated** to separate Carbendazim (`5-7 days`), Mancozeb (`10 days`), and Plantomycin+Carbendazim (`15 days`) |
| `assistant_service.py` & `localizeBackend.js` | Multilingual Q&A (`en`, `hi`, `kn`, `mr`) + backend advisory translator | Previously blended fungicide waiting periods | **Updated** all 4 languages (`en`, `hi`, `kn`, `mr`) to separate Carbendazim (`5-7 days`), Mancozeb (`10 days`), and systemic pesticides (`10-14+ days`) |

## 2. Unvalidated Rules Explicitly Flagged (Not Disguised)
- **User-Defined Capacity Rule (`1,100 kg / 400 sq ft / 50,000 worms`):** Remains clearly labeled in API metadata and UI notices as user-defined and pending multi-farm field validation.
- **25% Foliar Loss Heuristic in `decision_engine.py`:** Pragmatic conservative culling safety rule when diseased leaves are uploaded; cannot measure plantation-wide yield loss from a single 2D leaf photograph.
