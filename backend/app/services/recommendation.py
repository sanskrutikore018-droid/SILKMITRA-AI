"""
Explainable Sericulture Rearing Recommendation Engine
Calculates optimal silkworm rearing capacity (in DFLs - Disease-Free Layings and larvae count).
Pinpoints primary agricultural bottlenecks (leaf vs space vs thermal stress).
Provides complete mathematical transparency in the 'Why This Recommendation' section.
"""
from typing import Optional
from app.schemas import RecommendationRequest, RecommendationResponse

# Central Silk Board (CSB) Standard Benchmarks
LEAF_KG_PER_DFL = 11.5        # ~1,150 kg fresh leaves for 100 DFLs (crossbreed / bivoltine)
SPACE_SQFT_PER_DFL = 4.5     # ~450 sq ft bed area needed in 5th instar for 100 DFLs
LARVAE_PER_DFL = 450         # Average hatched worms per layings sheet (~45,000 per 100 DFLs)

def generate_rearing_recommendation(req: RecommendationRequest) -> RecommendationResponse:
    """
    Evaluates farm capacity and produces an explainable, step-by-step recommendation.
    """
    inputs_used = {}
    missing_info = []
    why_steps = []
    limitations = [
        "DEMO GUIDANCE: Recommendations use standard Indian Central Silk Board sericulture guidelines.",
        "On-farm yields may vary according to mulberry variety (e.g. V1, S36, Kanva-2) and farm irrigation frequency.",
        "Always confirm with your local Sericulture Extension Officer before procuring commercial layings."
    ]
    
    # Check essential input: leaf quantity
    leaf_kg = req.mulberry_leaf_quantity_kg
    if leaf_kg is None or leaf_kg <= 0:
        missing_info.append("Available fresh mulberry leaf quantity (kg) for the 25-30 day rearing cycle.")
        if req.rearing_space_sqft is None:
            missing_info.append("Total rearing bed floor / tray space (sq ft).")
        if req.temperature_c is None:
            missing_info.append("Rearing room temperature (°C) or local farm climate.")
            
        return RecommendationResponse(
            success=False,
            status="Insufficient Data for Personalized Rearing Guidance",
            recommended_capacity_dfls=None,
            estimated_larvae_count=None,
            suggested_action="Please provide at least your estimated available mulberry leaf quantity (kg).",
            primary_bottleneck="Essential farm inputs are missing",
            inputs_used=inputs_used,
            missing_information=missing_info,
            why_this_recommendation=[
                "A reliable sericulture rearing plan cannot be generated without knowing available leaf biomass.",
                "Silkworm larvae consume approximately 85% of their total lifelong leaf intake during the 5th instar alone.",
                "Underfeeding due to leaf shortage causes flacherie disease, non-spinning larvae, and crop failure."
            ],
            climate_advisory=None,
            limitations=limitations
        )
        
    inputs_used["mulberry_leaf_quantity_kg"] = leaf_kg
    
    # 1. Capacity based on leaf feed
    leaf_capacity_dfls = leaf_kg / LEAF_KG_PER_DFL
    why_steps.append(
        f"Leaf Biomass: With {leaf_kg:.1f} kg of fresh mulberry leaves, and a standard feed requirement of "
        f"{LEAF_KG_PER_DFL} kg per DFL across 5 instars, leaf allowance supports up to {int(leaf_capacity_dfls)} DFLs."
    )
    
    # 2. Capacity based on rearing space (if supplied)
    space_sqft = req.rearing_space_sqft
    space_capacity_dfls = None
    if space_sqft is not None and space_sqft > 0:
        inputs_used["rearing_space_sqft"] = space_sqft
        space_capacity_dfls = space_sqft / SPACE_SQFT_PER_DFL
        why_steps.append(
            f"Bed Space: With {space_sqft:.1f} sq ft of rearing tray floor space, and {SPACE_SQFT_PER_DFL} sq ft "
            f"required per DFL in late age (5th instar), your tray capacity supports up to {int(space_capacity_dfls)} DFLs."
        )
    else:
        missing_info.append("Rearing bed space (sq ft) was not specified; capacity is calculated assuming adequate tray space.")
        why_steps.append(
            f"Bed Space: Not specified. To rear {int(leaf_capacity_dfls)} DFLs safely, you will need approximately "
            f"{int(leaf_capacity_dfls * SPACE_SQFT_PER_DFL)} sq ft of clean rearing trays during the 5th instar."
        )

    # 3. Determine limiting bottleneck
    if space_capacity_dfls is not None:
        if space_capacity_dfls < leaf_capacity_dfls:
            final_dfls = int(space_capacity_dfls)
            primary_bottleneck = "Rearing Bed Space (Overcrowding Risk)"
            suggested_action = (
                f"Limit your rearing to {final_dfls} DFLs, or expand tray bed racks by "
                f"{int((leaf_capacity_dfls - space_capacity_dfls) * SPACE_SQFT_PER_DFL)} sq ft to utilize your excess leaf."
            )
            why_steps.append(
                f"Bottleneck Analysis: Your rearing space ({space_sqft:.0f} sq ft) is the limiting constraint. "
                f"Overcrowding silkworms leads to microclimate overheating, injury, and grasserie disease."
            )
        else:
            final_dfls = int(leaf_capacity_dfls)
            primary_bottleneck = "Mulberry Leaf Availability"
            suggested_action = (
                f"Procure {final_dfls} DFLs ({req.target_breed or 'Crossbreed'}). "
                f"Your {space_sqft:.0f} sq ft tray space has comfortable margin."
            )
            why_steps.append(
                f"Bottleneck Analysis: Leaf quantity ({leaf_kg:.0f} kg) is the limiting factor. "
                f"Your tray space could accommodate more, but leaf supplies must not be stretched thin."
            )
    else:
        final_dfls = int(leaf_capacity_dfls)
        primary_bottleneck = "Mulberry Leaf Availability"
        suggested_action = (
            f"Procure up to {final_dfls} DFLs ({req.target_breed or 'Crossbreed'}). "
            f"Ensure at least {final_dfls * SPACE_SQFT_PER_DFL:.0f} sq ft tray space is prepared before the 4th instar."
        )

    # Ensure at least 1 DFL if leaf > 10kg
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
                f"High temperature ({temp:.1f}°C) alert: Reduced recommendation by ~15% to prevent bed heat buildup and flacherie."
            )
            why_steps.append(
                f"Thermal Stress Adjustment: Ambient temperature {temp:.1f}°C requires lower rearing density and extra ventilation."
            )
        elif temp < 22.0:
            climate_notes.append(
                f"Cool temperature ({temp:.1f}°C): Rearing duration will extend by 3-5 days. Ensure leaf supply lasts longer."
            )

    if hum is not None:
        inputs_used["humidity_pct"] = hum
        if hum < 60.0:
            climate_notes.append(
                f"Low humidity ({hum:.1f}%): Leaves will dry out fast. Feed chopped leaves under paraffin paper in early instars."
            )
            
    # Estimated Larvae
    larvae_count = final_dfls * LARVAE_PER_DFL
    
    return RecommendationResponse(
        success=True,
        status="Personalized Guidance Generated (Sericulture Rule-Based Model)",
        recommended_capacity_dfls=final_dfls,
        estimated_larvae_count=larvae_count,
        suggested_action=suggested_action,
        primary_bottleneck=primary_bottleneck,
        inputs_used=inputs_used,
        missing_information=missing_info,
        why_this_recommendation=why_steps,
        climate_advisory="; ".join(climate_notes) if climate_notes else "Climate conditions are within acceptable rearing thresholds.",
        limitations=limitations
    )
