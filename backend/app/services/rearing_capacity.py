"""
AI-Based Silkworm Rearing Capacity Prediction Engine
Implements the centralized user-defined calculation rule:

    Maximum Worms (1 Cycle) = floor(min(
        (Leaf_Harvest_in_kg / 1100) * 50000,
        (Shed_Area_in_sqft / 400) * 50000
    ))

Primary output is an integer representing individual silkworms.
Breed selection is preserved as metadata context only and does not alter the formula.
"""
import math
from typing import Dict, Any, List, Optional
from app.schemas import RearingCapacityRequest, RearingCapacityResponse

LEAF_BASELINE_KG = 1100.0
SPACE_BASELINE_SQFT = 400.0
WORMS_BASELINE = 50000


def compute_user_defined_capacity(
    leaf_harvest_kg: float,
    shed_area_sqft: Optional[float] = None,
    breed_label: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Centralized capacity calculation shared across all capacity and recommendation endpoints.
    Uses the user-defined resource ratio formula without DFL or breed multipliers.
    """
    leaf_val = float(leaf_harvest_kg)
    leaf_raw = (leaf_val / LEAF_BASELINE_KG) * WORMS_BASELINE
    leaf_cap = math.floor(leaf_raw)
    breed_used = (breed_label or "Crossbreed (PM x CSR2)").strip() or "Crossbreed (PM x CSR2)"

    explanation: List[str] = [
        f"Leaf-Supported Capacity: ({leaf_val:g} kg / 1,100) × 50,000 = {leaf_cap:,} silkworms."
    ]

    if shed_area_sqft is not None:
        area_val = float(shed_area_sqft)
        space_raw = (area_val / SPACE_BASELINE_SQFT) * WORMS_BASELINE
        space_cap = math.floor(space_raw)
        rec_count = math.floor(min(leaf_raw, space_raw))

        explanation.append(
            f"Space-Supported Capacity: ({area_val:g} sq ft / 400) × 50,000 = {space_cap:,} silkworms."
        )

        if leaf_raw < space_raw:
            limiting_factor = "Mulberry Leaf Harvest"
            limiting_code = "leaf"
            explanation.append(
                f"Limiting Resource — Mulberry Leaf Harvest: min({leaf_cap:,}, {space_cap:,}) = {rec_count:,} silkworms maximum for 1 cycle."
            )
        elif space_raw < leaf_raw:
            limiting_factor = "Rearing Shed Area"
            limiting_code = "space"
            explanation.append(
                f"Limiting Resource — Rearing Shed Area: min({leaf_cap:,}, {space_cap:,}) = {rec_count:,} silkworms maximum for 1 cycle."
            )
        else:
            limiting_factor = "Balanced (Leaf & Shed Area Aligned)"
            limiting_code = "balanced"
            explanation.append(
                f"Balanced Capacity: Both leaf harvest and shed area support exactly {rec_count:,} silkworms for 1 cycle."
            )
    else:
        space_cap = None
        rec_count = leaf_cap
        limiting_factor = "Mulberry Leaf Harvest"
        limiting_code = "leaf"
        explanation.append(
            "Rearing Shed Area was not specified; capacity reflects leaf-supported silkworms only."
        )

    if rec_count == 0:
        explanation.insert(
            0,
            "Insufficient Resource Scale: Provided leaf harvest or shed area yields 0 complete silkworms under this calculation rule.",
        )

    explanation.append(
        f"Breed Context ({breed_used}): Preserved for record context only; breed selection does not change the active capacity calculation."
    )

    return {
        "recommended_silkworm_count": rec_count,
        "leaf_limited_capacity": leaf_cap,
        "space_limited_capacity": space_cap,
        "limiting_factor": limiting_factor,
        "limiting_resource_code": limiting_code,
        "breed_used": breed_used,
        "calculation_explanation": explanation,
    }


def build_climate_advisory(
    temperature_c: Optional[float] = None,
    humidity_pct: Optional[float] = None,
) -> Optional[str]:
    """Builds optional environmental rearing-room notes without altering capacity counts."""
    climate_notes: List[str] = []
    if temperature_c is not None:
        if temperature_c > 30.0:
            climate_notes.append(
                f"High ambient temperature ({temperature_c:.1f}°C > 30°C): Ensure active cross-ventilation and cooling inside the rearing shed."
            )
        elif temperature_c < 22.0:
            climate_notes.append(
                f"Low ambient temperature ({temperature_c:.1f}°C < 22°C): Feeding slows down and the cycle duration may extend."
            )
    if humidity_pct is not None:
        if humidity_pct < 60.0:
            climate_notes.append(
                f"Low humidity ({humidity_pct:.1f}% < 60%): Fresh mulberry leaves dry faster; harvest early and cover chawki beds."
            )
        elif humidity_pct > 85.0:
            climate_notes.append(
                f"High humidity ({humidity_pct:.1f}% > 85%): Maintain hygiene and airflow to guard against fungal infection."
            )
    return "; ".join(climate_notes) if climate_notes else None


def predict_rearing_capacity(request: RearingCapacityRequest) -> RearingCapacityResponse:
    """
    Computes Maximum Worms (1 Cycle) from available mulberry leaf harvest (kg) and rearing shed area (sq ft).
    """
    core = compute_user_defined_capacity(
        leaf_harvest_kg=request.mulberry_leaf_quantity_kg,
        shed_area_sqft=request.rearing_space_sqft,
        breed_label=request.silkworm_breed,
    )

    rec_count = core["recommended_silkworm_count"]
    leaf_cap = core["leaf_limited_capacity"]
    space_cap = core["space_limited_capacity"]
    limiting_factor = core["limiting_factor"]
    limiting_code = core["limiting_resource_code"]
    breed_used = core["breed_used"]
    explanation = core["calculation_explanation"]
    climate_advisory = build_climate_advisory(request.temperature_c, request.humidity_pct)

    assumptions_and_limitations = [
        "User-Defined Calculation Rule: Computes floor(min((Leaf kg / 1100) × 50,000, (Shed Area sq ft / 400) × 50,000)).",
        "Validation Notice: This user-defined formula has NOT yet been independently validated with multi-farm field harvest data.",
        "Breed Independence: The selected silkworm breed does not alter this formula until breed-calibrated field data is collected.",
        "Assumes healthy, disease-free mulberry leaves; diseased or damaged leaves should be excluded from usable leaf harvest weight.",
        "ML Status Notice: Rule-based calculation active (no synthetic ML model trained; pending genuine farmer dataset collection).",
    ]

    return RearingCapacityResponse(
        success=True,
        recommended_silkworm_count=rec_count,
        leaf_limited_capacity=leaf_cap,
        space_limited_capacity=space_cap,
        limiting_factor=limiting_factor,
        breed_used=breed_used,
        calculation_explanation=explanation,
        is_scientifically_validated=False,
        is_ml_trained=False,
        recommended_silkworms=rec_count,
        equivalent_dfls=None,
        leaf_supported_silkworms=leaf_cap,
        space_supported_silkworms=space_cap,
        limiting_resource=limiting_factor,
        limiting_resource_code=limiting_code,
        inputs_summary={
            "available_leaf_kg": float(request.mulberry_leaf_quantity_kg),
            "rearing_space_sqft": float(request.rearing_space_sqft),
            "silkworm_breed": breed_used,
            "temperature_c": request.temperature_c,
            "humidity_pct": request.humidity_pct,
        },
        calculation_metadata={
            "calculation_mode": "User-Defined Rearing Capacity Formula",
            "formula": "floor(min((leaf_harvest_kg / 1100) * 50000, (shed_area_sqft / 400) * 50000))",
            "is_ml_trained": False,
            "is_scientifically_validated": False,
            "ml_model_status": "User-Defined Calculation Rule Active (Not Independently Field-Validated; ML Training Pending Real Farm Data)",
            "leaf_baseline_kg": LEAF_BASELINE_KG,
            "space_baseline_sqft": SPACE_BASELINE_SQFT,
            "worms_baseline": WORMS_BASELINE,
            "csb_reference_note": (
                "CSB/CSRTI 100-DFL (~40,000-45,000 larvae) benchmarks: ~1,150-1,350 kg shoot-harvest gross biomass (Rajan & Himantharaj, 2005) "
                "or ~350-400 kg (Crossbreed) / ~400-525+ kg (Bivoltine) plucked leaves across ~400-500 sq ft peak shed floor space."
            ),
        },
        explanation=explanation,
        climate_advisory=climate_advisory,
        assumptions_and_limitations=assumptions_and_limitations,
        disclaimer=(
            "User-defined calculation rule: floor(min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)). "
            "Not yet independently validated with field harvest data."
        ),
    )
