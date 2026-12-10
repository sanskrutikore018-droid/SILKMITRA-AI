# SILKMITRA AI — Silkworm Rearing Capacity API Report

**Service Framework:** FastAPI (`backend/app/main.py`)  
**Schemas:** [schemas.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/schemas.py)  
**Engine:** [rearing_capacity.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py)

---

## 1. Endpoints

| Method & Path | Purpose | Request Schema | Response Schema |
| :--- | :--- | :--- | :--- |
| `POST /api/v1/rearing-capacity` | Primary endpoint computing recommended silkworms to rear from available leaves, floor space, and breed. | `RearingCapacityRequest` | `RearingCapacityResponse` |
| `POST /api/v1/yield-prediction` | Backward-compatible route delegating to `predict_silk_yield()` -> `predict_rearing_capacity()`. | `RearingCapacityRequest` | `RearingCapacityResponse` |
| `GET /health` | Reports backend service readiness including `"silkworm_rearing_capacity": "Operational (Validated CSB/CSRTI Rule-Based Engine)"`. | — | `HealthResponse` |

---

## 2. Request Validation Rules (`RearingCapacityRequest`)

| Field | Type & Bounds | Required? | Validation Notes |
| :--- | :--- | :---: | :--- |
| `mulberry_leaf_quantity_kg` | `float` (`> 0`, `<= 10000`) | **Yes** | Rejects `0`, negative, missing, or `> 10,000` with HTTP `422`. |
| `rearing_space_sqft` | `float` (`> 0`, `<= 5000`) | **Yes** | Rejects `0`, negative, missing (`None`), or `> 5,000` with HTTP `422` (no silent space inference). |
| `silkworm_breed` | `str` (default `"Crossbreed (PM x CSR2)"`) | Optional (defaults cleanly) | Validates via `@field_validator` against supported options: `Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, `Bivoltine Double Hybrid (CSR2 x CSR4)`. Unsupported strings fail with HTTP `422`. |
| `leaf_freshness_index` | `Optional[float]` (`0.0–1.0`) | Optional | Optional context metadata. |
| `temperature_c` | `Optional[float]` (`10.0–45.0`) | Optional | Triggers microclimate advisory if outside `22–30°C`. |
| `humidity_pct` | `Optional[float]` (`20.0–100.0`) | Optional | Triggers microclimate advisory if outside `60–85%`. |

---

## 3. Response Structure (`RearingCapacityResponse`)

```json
{
  "success": true,
  "recommended_silkworms": 27000,
  "equivalent_dfls": 60.0,
  "leaf_supported_silkworms": 27000,
  "space_supported_silkworms": 60000,
  "limiting_resource": "Mulberry Leaf Availability",
  "limiting_resource_code": "leaf",
  "inputs_summary": {
    "available_leaf_kg": 690.0,
    "rearing_space_sqft": 600.0,
    "silkworm_breed": "Crossbreed (PM x CSR2)",
    "temperature_c": null,
    "humidity_pct": null
  },
  "calculation_metadata": {
    "calculation_mode": "Scientifically Validated CSB/CSRTI Rule-Based Capacity Engine",
    "is_ml_trained": false,
    "ml_model_status": "Verified Rule-Based CSB/CSRTI Benchmarks Active (ML Training Pending Real Farm Capacity Dataset)",
    "rearing_method": "Shoot Rearing (Shelf / Floor Racks)",
    "rearing_stage_basis": "Complete Cycle Leaf Budget & Peak 5th-Instar Bed Space",
    "leaf_kg_per_dfl": 11.5,
    "space_sqft_per_dfl": 4.5,
    "larvae_per_dfl": 450,
    "leaf_kg_per_silkworm": 0.02556,
    "space_sqft_per_silkworm": 0.01,
    "scientific_sources": ["..."]
  },
  "explanation": ["..."],
  "climate_advisory": null,
  "assumptions_and_limitations": ["..."],
  "disclaimer": "..."
}
```

---

## 4. History Persistence Compatibility (`farmer_history_service.py`)

- New sessions store `outcome_summary.recommended_silkworms_count` and `outcome_summary.limiting_resource`.
- `GET /api/v1/farmer/history/compare` populates `rearing_capacity_prediction_comparison` for new sessions and preserves historical `cocoon_yield_kg` exclusively under `yield_comparison` (`"legacy_archive_only": true`), ensuring old cocoon harvest records are never silently reinterpreted as silkworm counts.
