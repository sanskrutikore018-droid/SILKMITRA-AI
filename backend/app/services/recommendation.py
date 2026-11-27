"""
Explainable Sericulture Rearing Recommendation Engine
Calculates optimal silkworm rearing capacity (in DFLs - Disease-Free Layings and larvae count).
Integrates Central Silk Board (CSB) & CSRTI Mysuru agronomic benchmarks.
Supports breed-specific feed requirements (Crossbreed vs Bivoltine Double Hybrid).
Provides complete mathematical transparency in the 'Why This Recommendation' section.
"""
from typing import Optional
from app.schemas import RecommendationRequest, RecommendationResponse

# Central Silk Board (CSB) & CSRTI Mysuru Standard Agronomic Benchmarks
BREED_STANDARDS = {
    "crossbreed": {
        "name": "Crossbreed (PM x CSR2)",
        "leaf_kg_per_dfl": 11.5,      # ~1,150 kg fresh leaves per 100 DFLs
        "space_sqft_per_dfl": 4.5,    # ~450 sq ft bed space in 5th instar per 100 DFLs
        "larvae_per_dfl": 450,        # ~45,000 hatched larvae per 100 DFLs
        "rearing_duration_days": "24-26 days"
    },
    "bivoltine": {
        "name": "Bivoltine Double Hybrid (CSR2 x CSR4 / FC1 x FC2)",
        "leaf_kg_per_dfl": 13.5,      # ~1,350 kg fresh leaves per 100 DFLs
        "space_sqft_per_dfl": 5.0,    # ~500 sq ft bed space in 5th instar per 100 DFLs
        "larvae_per_dfl": 450,        # ~45,000 hatched larvae per 100 DFLs
        "rearing_duration_days": "26-28 days"
    }
}

def generate_rearing_recommendation(req: RecommendationRequest) -> RecommendationResponse:
    """
    Evaluates farm capacity and produces an explainable, step-by-step recommendation.
    """
    inputs_used = {}
    missing_info = []
    why_steps = []
    limitations = [
        "BENCHMARK COMPLIANCE: Recommendations use verified Central Silk Board (CSB) & CSRTI Mysuru package of practices.",
        "On-farm leaf yield varies by mulberry variety (e.g., V1, G4, S36, Kanva-2), soil fertility, and irrigation frequency.",
        "Leaf moisture content should be 70-75% for chawki and 65-70% for late age; dry leaves reduce larval intake and cocoon quality.",
        "Always confirm brushing schedules with your local Sericulture Extension Officer (SEO) or Chawki Rearing Center (CRC)."
    ]
    
    # 0. Identify Breed Parameters
    breed_key = "bivoltine" if "bivoltine" in (req.target_breed or "").lower() else "crossbreed"
    breed_config = BREED_STANDARDS[breed_key]
    leaf_norm = breed_config["leaf_kg_per_dfl"]
    space_norm = breed_config["space_sqft_per_dfl"]
    larvae_norm = breed_config["larvae_per_dfl"]
    breed_name = breed_config["name"]
    inputs_used["target_breed"] = breed_name
    
    # Check essential input: leaf quantity
    leaf_kg = req.mulberry_leaf_quantity_kg
    if leaf_kg is None or leaf_kg <= 0:
        missing_info.append("Available fresh mulberry leaf quantity (kg) for the rearing cycle.")
        if req.rearing_space_sqft is None:
            missing_info.append("Total rearing bed floor / tray space (sq ft).")
        if req.temperature_c is None:
            missing_info.append("Rearing room temperature (°C) or local farm climate.")
            
        return RecommendationResponse(
            success=False,
            status="Insufficient Data for Personalized Rearing Guidance",
            recommended_capacity_dfls=None,
            estimated_larvae_count=None,
            breed_used=breed_name,
            leaf_norm_per_dfl_kg=leaf_norm,
            space_norm_per_dfl_sqft=space_norm,
            chawki_leaf_kg=None,
            late_age_leaf_kg=None,
            suggested_action="Please specify your estimated available mulberry leaf biomass (kg) to compute capacity.",
            primary_bottleneck="Essential farm inputs are missing",
            inputs_used=inputs_used,
            missing_information=missing_info,
            why_this_recommendation=[
                "1. Missing Biomass: Sericulture capacity cannot be determined without available leaf quantity.",
                "2. Feed Distribution: Silkworm larvae consume ~87% of total lifelong intake during late age (4th & 5th instars).",
                "3. Risk of Underfeeding: Leaf shortages during the 5th instar cause erratic spinning, flacherie disease, and low cocoon shell ratio."
            ],
            climate_advisory=None,
            limitations=limitations
        )
        
    inputs_used["mulberry_leaf_quantity_kg"] = leaf_kg
    
    # 1. Capacity based on leaf biomass
    leaf_capacity_dfls = leaf_kg / leaf_norm
    why_steps.append(
        f"1. Available Leaf Biomass: {leaf_kg:.1f} kg fresh mulberry foliage available. "
        f"At CSB standard norm of {leaf_norm} kg leaf/DFL for {breed_name}, your foliage can support up to {int(leaf_capacity_dfls)} DFLs."
    )
    
    # 2. Capacity based on rearing bed space (if supplied)
    space_sqft = req.rearing_space_sqft
    space_capacity_dfls = None
    if space_sqft is not None and space_sqft > 0:
        inputs_used["rearing_space_sqft"] = space_sqft
        space_capacity_dfls = space_sqft / space_norm
        why_steps.append(
            f"2. Rearing Bed Space: {space_sqft:.1f} sq ft available. At late-age requirement of {space_norm} sq ft/DFL "
            f"in the 5th instar, bed space accommodates up to {int(space_capacity_dfls)} DFLs."
        )
    else:
        missing_info.append("Rearing bed space (sq ft) was not specified; capacity is calculated assuming adequate tray space.")
        estimated_space_needed = int(leaf_capacity_dfls * space_norm)
        why_steps.append(
            f"2. Rearing Bed Space: Not specified. To safely rear {int(leaf_capacity_dfls)} DFLs without overcrowding, "
            f"you will need approximately {estimated_space_needed} sq ft of rearing bed floor space in the 5th instar."
        )

    # 3. Determine limiting bottleneck
    if space_capacity_dfls is not None:
        if space_capacity_dfls < leaf_capacity_dfls:
            final_dfls = int(space_capacity_dfls)
            primary_bottleneck = "Rearing Bed Space (Overcrowding Risk)"
            excess_leaf = leaf_kg - (final_dfls * leaf_norm)
            suggested_action = (
                f"Limit rearing to {final_dfls} DFLs ({breed_name}) to prevent bed overcrowding. "
                f"Expand bed racks by {int((leaf_capacity_dfls - space_capacity_dfls) * space_norm)} sq ft if you wish to use remaining {excess_leaf:.0f} kg leaf."
            )
            why_steps.append(
                f"3. Bottleneck Analysis: Rearing bed space ({space_sqft:.0f} sq ft) is the limiting constraint. "
                f"Overcrowding silkworms leads to poor ventilation, microclimate heating, and grasserie/flacherie outbreaks."
            )
        else:
            final_dfls = int(leaf_capacity_dfls)
            primary_bottleneck = "Mulberry Leaf Availability"
            suggested_action = (
                f"Procure {final_dfls} DFLs of {breed_name}. "
                f"Your {space_sqft:.0f} sq ft tray space provides comfortable spacing margin."
            )
            why_steps.append(
                f"3. Bottleneck Analysis: Leaf quantity ({leaf_kg:.0f} kg) is the limiting factor. "
                f"Your tray space could physically hold more, but feeding must never be rationed below {leaf_norm} kg/DFL."
            )
    else:
        final_dfls = int(leaf_capacity_dfls)
        primary_bottleneck = "Mulberry Leaf Availability"
        suggested_action = (
            f"Procure up to {final_dfls} DFLs of {breed_name}. "
            f"Ensure at least {int(final_dfls * space_norm)} sq ft of clean rearing trays are prepared by the 4th instar."
        )

    # Ensure minimum 1 DFL
    final_dfls = max(1, final_dfls)
    
    # 4. Climate Factor & Thermal Stress Adjustments
    climate_notes = []
    temp = req.temperature_c
    hum = req.humidity_pct
    
    if temp is not None:
        inputs_used["temperature_c"] = temp
        if temp > 30.0:
            final_dfls = max(1, int(final_dfls * 0.85))
            climate_notes.append(
                f"Thermal stress warning ({temp:.1f}°C): Recommended layings reduced by 15% to maintain wider bed spacing and prevent heat accumulation."
            )
            why_steps.append(
                f"4. Climate Adjustment: Ambient temperature {temp:.1f}°C exceeds optimal 28°C threshold. Reduced stocking density by 15% to lower bed humidity and metabolic temperature."
            )
        elif temp < 22.0:
            climate_notes.append(
                f"Suboptimal temperature ({temp:.1f}°C): Larval instar duration will extend by 3-5 days. Ensure leaf supply remains available for longer feeding period."
            )
            why_steps.append(
                f"4. Climate Adjustment: Temperature {temp:.1f}°C slows silkworm metabolism; rearing cycle will take 3-5 extra days."
            )
        else:
            why_steps.append(f"4. Climate Assessment: Temperature {temp:.1f}°C is within optimal rearing bounds (23-28°C).")

    if hum is not None:
        inputs_used["humidity_pct"] = hum
        if hum < 60.0:
            climate_notes.append(
                f"Low relative humidity ({hum:.1f}%): Mulberry leaves will wilt rapidly. Feed freshly harvested chopped leaves and cover beds with paraffin paper."
            )
        elif hum > 85.0:
            climate_notes.append(
                f"Excessive humidity ({hum:.1f}%): Risk of fungal muscardine. Dust beds with slaked lime during molt."
            )

    # 5. Instar-wise Feed Breakdown
    total_feed_needed = final_dfls * leaf_norm
    chawki_feed_kg = round(total_feed_needed * 0.04, 1)    # 4%
    third_instar_feed_kg = round(total_feed_needed * 0.09, 1) # 9%
    late_age_feed_kg = round(total_feed_needed * 0.87, 1)   # 87%
    
    why_steps.append(
        f"5. Feed Schedule Breakdown: Total {total_feed_needed:.1f} kg leaf needed across instars -> "
        f"Chawki (1st & 2nd): {chawki_feed_kg} kg (4%), 3rd instar: {third_instar_feed_kg} kg (9%), "
        f"Late Age (4th & 5th): {late_age_feed_kg} kg (87%, with 5th instar consuming ~70% alone)."
    )
    
    # 6. Larvae Estimation & Space Requirement
    larvae_count = final_dfls * larvae_norm
    total_space_needed = final_dfls * space_norm
    why_steps.append(
        f"6. Larvae & Space Summary: {final_dfls} DFLs yield ~{larvae_count:,} larvae. Requires {total_space_needed:.0f} sq ft bed space at peak 5th instar."
    )
    
    # 7. Underlying Assumptions & Insufficient Data Warning
    why_steps.append(
        f"7. Agronomic Assumptions: Assumes healthy mulberry garden foliage, 4 feeds daily, proper bed cleaning, and 85-90% effective hatching rate."
    )
    if missing_info:
        why_steps.append(
            f"8. Alert on Missing Inputs: {'; '.join(missing_info)}. Recommendation used standard CSB default parameters."
        )

    return RecommendationResponse(
        success=True,
        status="Personalized Guidance Generated (Central Silk Board Benchmarks)",
        recommended_capacity_dfls=final_dfls,
        estimated_larvae_count=larvae_count,
        breed_used=breed_name,
        leaf_norm_per_dfl_kg=leaf_norm,
        space_norm_per_dfl_sqft=space_norm,
        chawki_leaf_kg=chawki_feed_kg,
        late_age_leaf_kg=late_age_feed_kg,
        suggested_action=suggested_action,
        primary_bottleneck=primary_bottleneck,
        inputs_used=inputs_used,
        missing_information=missing_info,
        why_this_recommendation=why_steps,
        climate_advisory="; ".join(climate_notes) if climate_notes else "Climate conditions are within acceptable rearing thresholds.",
        limitations=limitations
    )
