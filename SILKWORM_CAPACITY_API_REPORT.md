# SILKWORM CAPACITY API REPORT

## 1. Endpoints Covered

All rearing-capacity endpoints in [`backend/app/main.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/main.py) execute the centralized `compute_user_defined_capacity(...)` function in [`rearing_capacity.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py):

1. `POST /api/v1/rearing-capacity` (response model: `RearingCapacityResponse`)
2. `POST /api/v1/yield-prediction` (backward-compatible alias sharing `RearingCapacityResponse`)
3. `POST /api/v1/recommendations` (response model: `RecommendationResponse`)

---

## 2. Request Constraints ([`schemas.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/schemas.py))

### `RearingCapacityRequest`
- `mulberry_leaf_quantity_kg`: `float`, required, `gt=0, le=100000`
- `rearing_space_sqft`: `float`, required, `gt=0, le=100000`
- `silkworm_breed`: `Optional[str]`, default `"Crossbreed (PM x CSR2)"` (stored for record context; does not alter formula output)
- `temperature_c`: `Optional[float]`
- `humidity_pct`: `Optional[float]`

### `RecommendationRequest`
- `mulberry_leaf_quantity_kg`: `float`, required, `gt=0, le=100000`
- `rearing_space_sqft`: `Optional[float]`, `gt=0, le=100000`
- `target_breed`: `Optional[str]`
- `temperature_c`: `Optional[float]`
- `humidity_pct`: `Optional[float]`

Zero, negative, missing required fields, or values `> 100000` return HTTP `422 Unprocessable Entity`.

---

## 3. Observed Response Payloads (Test E: `1150 kg`, `450 sq ft`, `Crossbreed (PM x CSR2)`)

### `POST /api/v1/rearing-capacity` & `POST /api/v1/yield-prediction`
```json
{
  "success": true,
  "recommended_silkworm_count": 52272,
  "leaf_limited_capacity": 52272,
  "space_limited_capacity": 56250,
  "limiting_factor": "Mulberry Leaf Harvest",
  "breed_used": "Crossbreed (PM x CSR2)",
  "calculation_explanation": [
    "Leaf-Supported Capacity: (1150 kg / 1,100) × 50,000 = 52,272 silkworms.",
    "Space-Supported Capacity: (450 sq ft / 400) × 50,000 = 56,250 silkworms.",
    "Limiting Resource — Mulberry Leaf Harvest: min(52,272, 56,250) = 52,272 silkworms maximum for 1 cycle.",
    "Breed Context (Crossbreed (PM x CSR2)): Preserved for record context only; breed selection does not change the active capacity calculation."
  ],
  "recommended_silkworms": 52272,
  "equivalent_dfls": null,
  "leaf_supported_silkworms": 52272,
  "space_supported_silkworms": 56250,
  "limiting_resource": "Mulberry Leaf Harvest",
  "limiting_resource_code": "leaf",
  "calculation_metadata": {
    "calculation_mode": "User-Defined Rearing Capacity Formula",
    "formula": "floor(min((leaf_harvest_kg / 1100) * 50000, (shed_area_sqft / 400) * 50000))",
    "is_ml_trained": false,
    "is_scientifically_validated": false,
    "ml_model_status": "User-Defined Calculation Rule Active (Not Independently Field-Validated; ML Training Pending Real Farm Data)",
    "leaf_baseline_kg": 1100.0,
    "space_baseline_sqft": 400.0,
    "worms_baseline": 50000
  },
  "disclaimer": "User-defined calculation rule: floor(min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)). Not yet independently validated with field harvest data."
}
```

### `POST /api/v1/recommendations`
- `success`: `true`
- `status`: `"User-Defined Rearing Capacity Calculated (Not Independently Field-Validated)"`
- `recommended_silkworm_count`: `52272`
- `leaf_limited_capacity`: `52272`
- `space_limited_capacity`: `56250`
- `limiting_factor`: `"Mulberry Leaf Harvest"`
- `recommended_capacity_dfls`: `null`
- `estimated_larvae_count`: `52272`
- `suggested_action`: `"Maximum recommended silkworms (1 cycle): 52,272 silkworms. Limiting resource: Mulberry Leaf Harvest."`
- `why_this_recommendation`: Identical 4-step breakdown returned in `calculation_explanation`.
- `limitations`: Explicitly states the user-defined formula, notes that it has not yet been independently validated with field harvest data, and states that breed selection does not alter the formula.
