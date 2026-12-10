# Phase 9: Farmer Field Trial & Real-World Usability Protocol

**Status:** **PENDING — Field Data Collection Not Yet Executed**  
**Data Template:** `data/templates/real_farm_yield_collection_template.csv`  
**Image Intake Service:** `/api/v1/data-collection/submit` (`backend/app/services/data_collection_service.py`)

---

## 1. Study Design
- **Scope:** Multi-district observational pilot (`Ramanagara`, `Mandya`, `Kolar`, `Mysuru`, `Baramati`) covering **>= 30 independent sericulture farms** (`>= 90` rearing batches across Summer, Rainy, and Winter seasons).
- **Equipment:** Standard farmer Android smartphones (no studio lighting), digital weighing scales (`0.1 kg` resolution) for harvested mulberry leaves and fresh green cocoons, and digital hygrometer/thermometer inside rearing rooms.

## 2. Field Photography & Pathology Collection
1. Farmers capture `1` dorsal and `1` ventral leaf image in natural shade per garden block using SILKMITRA AI.
2. Images failing `ImageQualityAssessment` (`blur_score < 60` or severe under/over-exposure) are logged with retakes requested.
3. Regional SEOs label submitted images in `manifest.json` (`expert_verification_status = verified_by_expert`).

## 3. Real-Farm Rearing Capacity & Harvest Logging
Using `real_farm_yield_collection_template.csv`, each participating farm records:
- **Inputs:** Mulberry variety (`V1`, `K2`, `S36`), weighing basis (`shoot+leaf` vs `plucked leaf`), `mulberry_leaf_quantity_kg`, `rearing_space_sqft`, `dfls_reared`, `silkworm_breed` (`Crossbreed` vs `Bivoltine`), indoor `temperature_c`, `humidity_pct`.
- **Measured Outcomes:** Post-3rd-instar `good_silkworms_count`, `cocoon_yield_kg`, `defective_cocoon_kg`, `rearing_duration_days`, crop loss incidents.

## 4. Field Acceptance Thresholds
- Capacity rule calibration error (`|actual_worms_reared_safely - recommended_silkworm_count|`) documented per breed and harvest method (`shoot` vs `plucked`).
- Real-farm validation passed by `yield_data_validator.validate_yield_csv()` (`valid_for_real_training == True`) prior to fitting any production ML yield model.
