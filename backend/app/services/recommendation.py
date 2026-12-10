"""
Sericulture Rearing Guidance & Capacity Recommendation Service
Delegates capacity calculation strictly to the centralized user-defined rule in
app.services.rearing_capacity.compute_user_defined_capacity so all endpoints produce
identical whole-number silkworm counts without legacy DFL or breed multipliers.
"""
from typing import Dict, Any, List
from app.schemas import RecommendationRequest, RecommendationResponse
from app.services.rearing_capacity import compute_user_defined_capacity, build_climate_advisory


def generate_rearing_recommendation(req: RecommendationRequest) -> RecommendationResponse:
    """
    Evaluates rearing capacity using the centralized user-defined formula and attaches
    optional environmental advisories and transparent validation scope notices.
    """
    breed_label = (req.target_breed or "Crossbreed (PM x CSR2)").strip() or "Crossbreed (PM x CSR2)"
    rearing_method_label = (req.rearing_method or "User-Defined Capacity Rule").strip() or "User-Defined Capacity Rule"
    stage_str = (req.rearing_stage or "Complete Cycle").strip() or "Complete Cycle"

    inputs_used: Dict[str, Any] = {
        "target_breed": breed_label,
        "rearing_method": rearing_method_label,
        "rearing_stage": stage_str,
    }
    missing_info: List[str] = []

    limitations = [
        "User-defined calculation rule: floor(min((Leaf kg / 1100) × 50,000, (Shed Area sq ft / 400) × 50,000)).",
        "Validation Notice: This formula has NOT yet been independently validated with multi-farm field harvest data.",
        "Breed Independence: Selected silkworm breed is preserved for record context and does not alter this calculation.",
        "Assumes healthy, disease-free mulberry leaves; exclude diseased foliage from usable leaf harvest weight.",
        "ML Status Notice: Rule-based calculation active (no synthetic ML model trained; pending real farmer dataset collection).",
    ]

    leaf_kg = req.mulberry_leaf_quantity_kg
    if leaf_kg is None or leaf_kg <= 0:
        missing_info.append("Available fresh mulberry leaf harvest quantity (kg) for 1 rearing cycle.")
        if req.rearing_space_sqft is None:
            missing_info.append("Total rearing shed floor area (sq ft).")
        if req.temperature_c is None:
            missing_info.append("Ambient rearing room temperature (°C).")

        return RecommendationResponse(
            success=False,
            status="Insufficient Data for Rearing Capacity Calculation",
            recommended_silkworm_count=None,
            leaf_limited_capacity=None,
            space_limited_capacity=None,
            limiting_factor="Essential farm inputs are missing",
            calculation_explanation=[
                "Available mulberry leaf harvest (kg) is required to compute cycle silkworm capacity.",
                "Formula: floor(min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)).",
            ],
            is_scientifically_validated=False,
            is_ml_trained=False,
            recommended_capacity_dfls=None,
            estimated_larvae_count=None,
            breed_used=breed_label,
            rearing_method_used=rearing_method_label,
            rearing_stage_used=stage_str,
            leaf_norm_per_dfl_kg=None,
            space_norm_per_dfl_sqft=None,
            chawki_leaf_kg=None,
            late_age_leaf_kg=None,
            stage_feed_breakdown=None,
            stage_space_breakdown=None,
            feeding_frequency=None,
            suggested_action="Please provide your available mulberry leaf harvest (kg) and rearing shed floor area (sq ft).",
            primary_bottleneck="Essential farm inputs are missing",
            inputs_used=inputs_used,
            missing_information=missing_info,
            why_this_recommendation=[
                "Available mulberry leaf harvest (kg) is required to compute cycle silkworm capacity.",
            ],
            climate_advisory=None,
            limitations=limitations,
        )

    inputs_used["mulberry_leaf_quantity_kg"] = float(leaf_kg)
    space_sqft = req.rearing_space_sqft if (req.rearing_space_sqft is not None and req.rearing_space_sqft > 0) else None
    if space_sqft is not None:
        inputs_used["rearing_space_sqft"] = float(space_sqft)
    else:
        missing_info.append("Rearing shed floor area (sq ft) was not specified; capacity reflects leaf harvest only.")

    if req.temperature_c is not None:
        inputs_used["temperature_c"] = float(req.temperature_c)
    if req.humidity_pct is not None:
        inputs_used["humidity_pct"] = float(req.humidity_pct)

    core_cap = compute_user_defined_capacity(
        leaf_harvest_kg=leaf_kg,
        shed_area_sqft=space_sqft,
        breed_label=breed_label,
    )
    rec_count = core_cap["recommended_silkworm_count"]
    leaf_cap = core_cap["leaf_limited_capacity"]
    space_cap = core_cap["space_limited_capacity"]
    limiting_factor = core_cap["limiting_factor"]
    explanation = core_cap["calculation_explanation"]

    climate_advisory = build_climate_advisory(req.temperature_c, req.humidity_pct)
    if not climate_advisory:
        climate_advisory = "Climate conditions are within acceptable rearing thresholds."

    return RecommendationResponse(
        success=True,
        status="User-Defined Rearing Capacity Calculated (Not Independently Field-Validated)",
        recommended_silkworm_count=rec_count,
        leaf_limited_capacity=leaf_cap,
        space_limited_capacity=space_cap,
        limiting_factor=limiting_factor,
        calculation_explanation=explanation,
        is_scientifically_validated=False,
        is_ml_trained=False,
        recommended_capacity_dfls=None,
        estimated_larvae_count=rec_count,
        breed_used=core_cap["breed_used"],
        rearing_method_used=rearing_method_label,
        rearing_stage_used=stage_str,
        leaf_norm_per_dfl_kg=None,
        space_norm_per_dfl_sqft=None,
        chawki_leaf_kg=None,
        late_age_leaf_kg=None,
        stage_feed_breakdown=None,
        stage_space_breakdown=None,
        feeding_frequency=None,
        suggested_action=(
            f"Maximum recommended silkworms (1 cycle): {rec_count:,} silkworms. "
            f"Limiting resource: {limiting_factor}."
        ),
        primary_bottleneck=limiting_factor,
        inputs_used=inputs_used,
        missing_information=missing_info,
        why_this_recommendation=explanation,
        climate_advisory=climate_advisory,
        limitations=limitations,
    )
