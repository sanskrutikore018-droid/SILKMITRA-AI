"""
SILKMITRA AI — Integrated Sericulture Decision Engine
Synthesizes coupled outputs across:
  - Leaf Pathology Analysis (SVM & Quality Assessment)
  - Microclimate Suitability (Open-Meteo & CSB Bioclimatic Rules)
  - Rearing Capacity (Shoot vs Tray Rearing, Crossbreed vs Bivoltine)
  - Agronomic Knowledge Base Protocols
Produces explainable, actionable decision plans in plain farmer language.
Never allows one module to override another without clear biological justification.
"""
import logging
from typing import Dict, Any, List, Optional
from app.schemas import (
    DecisionEngineRequest,
    DecisionEngineResponse,
    CrossModuleInsight
)

logger = logging.getLogger("silkmitra-decision-engine")

def generate_decision_support(req: DecisionEngineRequest) -> DecisionEngineResponse:
    """
    Synthesizes multi-module farm state into an integrated actionable plan.
    """
    leaf = req.leaf_analysis or {}
    climate = req.climate_data or {}
    rearing = req.rearing_capacity or {}
    yield_pred = req.yield_prediction or {}
    params = req.farm_params or {}

    immediate_actions: List[str] = []
    cross_insights: List[CrossModuleInsight] = []
    farmer_checklist: List[str] = []
    explainable_reasoning: List[str] = []
    limitations: List[str] = [
        "DECISION PROTOCOL: Synthesized recommendations combine verified Central Silk Board standards with farm inputs.",
        "Microclimate Warning: Outdoor weather measurements indicate regional macro-climate; rearing bed microclimate regulation is mandatory.",
        "Clinical Boundary: Automated image analysis assists decision making; severe epidemics require physical verification by a certified Sericulture Extension Officer (SEO)."
    ]

    status_flags = []  # 'critical', 'warning', 'optimal'
    expert_needed = False
    expert_reasons = []

    # =========================================================================
    # 1. Leaf Quality & Pathology Arbitration
    # =========================================================================
    diag = leaf.get("disease_diagnosis") or {}
    quality = leaf.get("image_quality") or {}
    is_healthy = diag.get("is_healthy", True)
    pred_class = diag.get("predicted_class", "Healthy")
    conf = diag.get("confidence_score", 1.0)
    is_uncertain = diag.get("is_uncertain", False) or (conf < 0.60)
    multiple_sym = leaf.get("multiple_symptoms") or {}

    foliar_loss_pct = 0.0

    if is_uncertain or "uncertain" in pred_class.lower():
        status_flags.append("warning")
        immediate_actions.append("Re-photograph mulberry leaf in bright, indirect daylight; current image is inconclusive.")
        immediate_actions.append("Do NOT feed ambiguous leaf batches to chawki worms until pathology is confirmed.")
        explainable_reasoning.append(
            f"Foliar Ambiguity: Image feature confidence ({conf*100:.1f}%) is below the 60% threshold for safe clinical diagnosis."
        )
        cross_insights.append(CrossModuleInsight(
            source_modules="Leaf Analysis -> Rearing Safety",
            impact="Precautionary feeding hold on scanned mulberry plot",
            reasoning="Feeding diseased leaves containing fungal toxins or viral polyhedra causes silkworm flacherie. Awaiting clear confirmation."
        ))
        expert_needed = True
        expert_reasons.append("Uncertain foliar symptoms require visual inspection by extension officer.")
    elif not is_healthy:
        status_flags.append("critical" if conf > 0.85 else "warning")
        foliar_loss_pct = 25.0  # Estimated cull percentage
        immediate_actions.append(f"Cull and discard {pred_class}-infected leaves immediately; do not feed to silkworms.")
        if "rust" in pred_class.lower():
            immediate_actions.append("Prune heavily infected lower branches; isolate foliage and consult local Sericulture Extension Officer (SEO) for CSB-approved bio-fungicide protocol and safe waiting period.")
        elif "spot" in pred_class.lower():
            immediate_actions.append("Collect and safely compost/burn fallen spotted leaves; consult your local Sericulture Extension Officer (SEO) before applying any chemical spray to verify silkworm safety period.")
        
        explainable_reasoning.append(
            f"Pathology Alert ({pred_class}, {conf*100:.1f}% confidence): Diseased leaves suffer ~25-35% moisture and protein loss, "
            f"making them hazardous for silkworms."
        )
        cross_insights.append(CrossModuleInsight(
            source_modules="Leaf Pathology -> Usable Biomass",
            impact=f"Usable leaf biomass reduced by ~{foliar_loss_pct:.0f}% due to infected foliage culling",
            reasoning=f"Silkworms reject {pred_class}-affected foliage due to elevated tannins and degraded crude protein."
        ))
        farmer_checklist.append(f"Prune lower branches exhibiting {pred_class} pustules/spots and burn debris.")
    else:
        explainable_reasoning.append("Foliar Health: Mulberry leaf displays healthy chlorophyll reflectance; safe for silkworms.")

    if multiple_sym.get("has_multiple_symptoms"):
        status_flags.append("warning")
        immediate_actions.append("Check plantation for compound stress: both yellowing (chlorosis) and spots/necrosis detected.")
        cross_insights.append(CrossModuleInsight(
            source_modules="Foliar Symptoms -> Garden Management",
            impact="Soil nutrient or drainage intervention required",
            reasoning=multiple_sym.get("compound_warning", "Co-occurring foliar symptoms suggest secondary infection or mineral deficiency.")
        ))

    # =========================================================================
    # 2. Climate & Rearing Room Microclimate Arbitration
    # =========================================================================
    temp = climate.get("temperature_c")
    hum = climate.get("relative_humidity_pct")
    clim_suit = climate.get("rearing_suitability") or {}
    suit_status = clim_suit.get("status", "Optimal")

    if temp is not None:
        if temp > 30.0:
            status_flags.append("warning")
            immediate_actions.append(f"High ambient temperature ({temp:.1f}°C): Increase rearing house cross-ventilation.")
            farmer_checklist.append("Hang wet gunny bags on doors/windows to lower rearing room temperature by 2-3°C.")
            explainable_reasoning.append(
                f"Thermal Stress ({temp:.1f}°C): High temperature accelerates silkworm metabolism but reduces cocoon shell weight. "
                f"Requires wider larval spacing."
            )
            cross_insights.append(CrossModuleInsight(
                source_modules="Ambient Climate -> Rearing Bed Density",
                impact="Recommended stocking density reduced by 15%",
                reasoning="Wider bed spacing prevents metabolic heat buildup and suffocation in late-age larvae."
            ))
        elif temp < 22.0:
            status_flags.append("warning")
            immediate_actions.append(f"Suboptimal cold ({temp:.1f}°C): Warm rearing room using charcoal heaters or electric room heaters.")
            explainable_reasoning.append(
                f"Low Temperature ({temp:.1f}°C): Silkworm feeding rate slows down; larval cycle will extend by 3 to 5 extra days."
            )
            cross_insights.append(CrossModuleInsight(
                source_modules="Ambient Climate -> Feed Duration",
                impact="Feeding duration extended by 3-5 days; maintain extra leaf buffer",
                reasoning="Low temperature slows silkworm enzyme activity and prolongs each larval instar."
            ))

    if hum is not None:
        if hum < 60.0:
            status_flags.append("warning")
            immediate_actions.append(f"Dry ambient humidity ({hum:.1f}%): Cover chawki beds with paraffin paper and wet foam pads.")
            farmer_checklist.append("Sprinkle clean water on rearing house floor twice daily to elevate room humidity.")
            farmer_checklist.append("Feed freshly plucked leaves 4 times daily to prevent larvae eating dry foliage.")
            cross_insights.append(CrossModuleInsight(
                source_modules="Ambient Humidity -> Leaf Freshness",
                impact="Mulberry leaves lose water rapidly; harvest early morning before 8:00 AM",
                reasoning="Dry air accelerates foliar transpiration, making leaves tough and unpalatable within hours."
            ))
        elif hum > 85.0:
            status_flags.append("warning")
            immediate_actions.append(f"High humidity ({hum:.1f}%): Dust rearing beds with slaked lime (5g/sq ft) during molt to prevent Muscardine.")
            farmer_checklist.append("Increase air circulation and avoid over-feeding during wet humid weather.")
            cross_insights.append(CrossModuleInsight(
                source_modules="Ambient Humidity -> Disease Prophylaxis",
                impact="Elevated risk of White Muscardine fungal spores",
                reasoning="Beauveria bassiana fungal spores germinate rapidly on damp rearing beds (>85% RH)."
            ))

    # =========================================================================
    # 3. Rearing Capacity & Resource Bottleneck Coupling
    # =========================================================================
    raw_worms = (
        rearing.get("recommended_silkworm_count")
        or yield_pred.get("recommended_silkworm_count")
    )
    raw_dfls = rearing.get("recommended_capacity_dfls")
    bottleneck = rearing.get("limiting_factor") or rearing.get("primary_bottleneck") or yield_pred.get("limiting_factor") or "Balanced"
    breed_used = rearing.get("breed_used") or yield_pred.get("breed_used") or "Crossbreed (PM x CSR2)"
    method_used = rearing.get("rearing_method_used", "Shoot Rearing")

    final_recommended_dfls = raw_dfls

    if raw_dfls is not None and foliar_loss_pct > 0:
        adjusted_dfls = max(1, int(raw_dfls * (1.0 - (foliar_loss_pct / 100.0))))
        final_recommended_dfls = adjusted_dfls

    if raw_worms is not None and foliar_loss_pct > 0:
        adjusted_worms = max(0, int(raw_worms * (1.0 - (foliar_loss_pct / 100.0))))
        cross_insights.append(CrossModuleInsight(
            source_modules="Pathology Loss -> Adjusted Capacity",
            impact=f"Adjusted recommended silkworms from {raw_worms:,} down to {adjusted_worms:,} silkworms",
            reasoning=f"Compensates for ~{foliar_loss_pct:.0f}% culled diseased foliage, ensuring remaining silkworms do not starve."
        ))
        final_worms = adjusted_worms
        explainable_reasoning.append(
            f"Capacity Recalibration: Due to foliar culling, safe rearing capacity is adjusted to {final_worms:,} silkworms."
        )
    else:
        final_worms = raw_worms

    if "space" in bottleneck.lower():
        farmer_checklist.append("Adopt shelf rack shoot rearing to utilize vertical height if bed floor space is constrained.")
    elif "leaf" in bottleneck.lower():
        farmer_checklist.append("Leaf is your limiting resource; do not brush more eggs than your verified garden yield.")

    # Always include baseline hygiene checklist
    farmer_checklist.append("Disinfect rearing house with 2.5% bleaching powder in 0.3% slaked lime before brushing.")
    farmer_checklist.append("Dust bed disinfectant (Vijetha or Ankush @ 3-4g/sq ft) after each larval molt.")

    # =========================================================================
    # 4. Overall Decision Status Synthesis
    # =========================================================================
    cap_label = f"{final_worms:,} silkworms" if final_worms is not None else "calculated silkworm capacity"
    if "critical" in status_flags:
        overall_status = "Action Required"
        status_color = "#E74C3C"  # Red
        summary = (
            f"Significant intervention required: {pred_class} detected on mulberry foliage. "
            f"Cull infected leaves immediately and review rearing capacity ({cap_label})."
        )
    elif "warning" in status_flags:
        overall_status = "Caution"
        status_color = "#F5A623"  # Amber
        summary = (
            f"Foliar or climate conditions require management adjustments. "
            f"Regulate rearing shed microclimate and review leaf quality ({cap_label})."
        )
    else:
        overall_status = "Optimal"
        status_color = "#8BC34A"  # Green
        summary = (
            f"Foliage and environmental conditions are suitable for rearing. "
            f"Maximum recommended capacity is {cap_label} ({breed_used})."
        )

    if not immediate_actions:
        immediate_actions.append(f"Proceed with rearing planning for {cap_label} ({breed_used}).")
        immediate_actions.append("Ensure clean rearing bed hygiene and fresh disease-free mulberry foliage.")

    expert_guidance = None
    if expert_needed:
        expert_guidance = (
            f"Consult your local Sericulture Extension Officer (SEO) or Chawki Rearing Center (CRC) expert: "
            f"{'; '.join(expert_reasons)}."
        )

    return DecisionEngineResponse(
        success=True,
        overall_status=overall_status,
        status_color=status_color,
        executive_summary=summary,
        immediate_actions=immediate_actions,
        cross_module_insights=cross_insights,
        farmer_checklist=farmer_checklist,
        expert_escalation_needed=expert_needed,
        expert_escalation_guidance=expert_guidance,
        explainable_reasoning=explainable_reasoning,
        limitations=limitations
    )
