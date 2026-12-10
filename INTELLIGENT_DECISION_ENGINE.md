# SILKMITRA AI — INTELLIGENT SERICULTURE DECISION SUPPORT ENGINE

**Document Type:** Architectural & Scientific Specification  
**System Name:** SILKMITRA AI — Integrated Decision Support Engine (`decision_engine.py`)  
**Domain Authority:** Central Silk Board (CSB), Ministry of Textiles, Govt. of India  
**Target Directory:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Date:** November 2026  

---

## 1. Executive Overview

Prior iterations of SILKMITRA AI operated as isolated silos: a leaf image scan produced an isolated disease label, weather queries returned ambient temperature/humidity, and the rearing calculator generated a standalone DFL number without considering whether the scanned foliage was diseased or whether ambient conditions were unsuitable for rearing.

The **Integrated Decision Engine** resolves this fragmentation by synthesizing the outputs of all sub-systems into a **unified, plain-language action plan for farmers**.

```
┌─────────────────────────┐    ┌─────────────────────────┐
│     LEAF PATHOLOGY      │    │    MICROCLIMATE DATA    │
│  (SVM 48-D & Quality)   │    │ (Open-Meteo & CSB Norm) │
└────────────┬────────────┘    └────────────┬────────────┘
             │                              │
             ▼                              ▼
     ┌──────────────────────────────────────────────┐
     │   INTELLIGATED DECISION ENGINE (Arbitrator)  │
     │     - Pathology-to-Biomass Loss Coupling     │
     │     - Macro-Weather vs Bed Microclimate      │
     │     - Resource Bottleneck Resolution         │
     │     - Executive Plain-Language Synthesis     │
     └──────────────────────┬───────────────────────┘
                            │
             ┌──────────────┴──────────────┐
             ▼                             ▼
┌─────────────────────────┐   ┌─────────────────────────┐
│   REARING CALCULATOR    │   │   KNOWLEDGE ASSISTANT   │
│ (Shoot/Tray & Instars)  │   │  (CSB Protocol Advice)  │
└─────────────────────────┘   └─────────────────────────┘
```

---

## 2. Cross-Module Arbitration Rules

The decision engine strictly enforces biologically validated arbitration rules. No module is permitted to silently override another without explicit biological justification.

### Rule 1: Foliar Pathology $\rightarrow$ Usable Leaf Biomass Coupling
- **Input Condition:** Scanned leaf is diagnosed with `Leaf Rust` (*Cerotelium fici*) or `Leaf Spot` (*Cercospora moricola*).
- **Biological Rationale:** Diseased leaves suffer 25–35% water loss, protein degradation from ~21% to below 14%, and elevated tannin content. Silkworms fed diseased leaves experience gut paralysis, malnutrition, and flacherie.
- **Engine Arbitration:**
  1. Flags feeding safety as `False`.
  2. Reduces effective usable leaf biomass by **25.0%** to account for mandatory culling of infected foliage.
  3. Automatically recalibrates recommended rearing capacity:
     $$\text{Adjusted DFLs} = \max\left(1, \left\lfloor \text{Raw DFLs} \times 0.75 \right\rfloor\right)$$
  4. Generates a priority action: *"Cull and discard infected leaves immediately; spray 0.2% Mancozeb or Carbendazim with 5-7 days waiting period before feeding."*

### Rule 2: Ambient Macro-Weather vs. Rearing Room Microclimate
- **Input Condition:** Ambient weather temperature $> 30.0^\circ\text{C}$ or $< 22.0^\circ\text{C}$, or relative humidity $< 60.0\%$ or $> 85.0\%$.
- **Biological Rationale:** Open-Meteo measurements indicate regional outdoor macro-climate. The rearing bed microclimate directly determines silkworm body temperature, metabolic rate, and leaf wilting rate.
- **Engine Arbitration:**
  1. *Thermal Stress ($T > 30.0^\circ\text{C}$):* Reduces recommended bed stocking density by **15%** to prevent heat accumulation; prescribes hanging wet gunny bags on doors and windows.
  2. *Cold Suboptimal Stress ($T < 22.0^\circ\text{C}$):* Alerts farmer that larval instar duration will extend by 3–5 days, requiring an extra reserve buffer of mulberry foliage; prescribes artificial room heating.
  3. *Dry Air ($RH < 60.0\%$):* Warns that leaf transpirational loss is severe; mandates covering chawki beds with paraffin wax paper, placing wet foam strips, and harvesting before 8:00 AM.
  4. *Excess Humidity ($RH > 85.0\%$):* Warns of elevated fungal White Muscardine (*Beauveria bassiana*) risk; prescribes dusting beds with slaked lime (5g/sq ft) during larval molt.

### Rule 3: Resource Bottleneck Resolution (Leaf-Limited vs. Space-Limited)
- **Engine Arbitration:**
  - Evaluates both constraints simultaneously:
    $$\text{Capacity}_{\text{leaf}} = \left\lfloor \frac{\text{Leaf Available (kg)}}{\text{Leaf Norm (kg/DFL)}} \right\rfloor$$
    $$\text{Capacity}_{\text{space}} = \left\lfloor \frac{\text{Bed Space (sq ft)}}{\text{Space Norm (sq ft/DFL)}} \right\rfloor$$
  - Identifies $\min(\text{Capacity}_{\text{leaf}}, \text{Capacity}_{\text{space}})$ as the primary limiting bottleneck.
  - If **Leaf Limited:** Recommends reducing brushed layings rather than overcrowding worms.
  - If **Space Limited:** Recommends adopting shelf rack shoot rearing to utilize vertical cubic space rather than discarding harvested foliage.

---

## 3. Decision Status State Machine

The decision engine classifies overall farm status into three unambiguous levels:

| Overall Status | Status Color | Trigger Conditions | Typical Executive Summary |
| :--- | :--- | :--- | :--- |
| **Optimal** | `#8BC34A` (Green) | Leaf healthy, temperature 23–28°C, humidity 70–85%, inputs balanced. | *"Foliage and environmental conditions are suitable for rearing. Proceed with scheduled brushing of 100 DFLs under Shoot Rearing."* |
| **Caution** | `#F5A623` (Amber) | Ambient temperature $> 28^\circ\text{C}$ or $< 23^\circ\text{C}$, humidity $< 60\%$, leaf spot, or ambiguous image confidence $< 0.60$. | *"Foliar or climate conditions require management adjustments. Regulate rearing room microclimate and review leaf quality before brushing."* |
| **Action Required** | `#E74C3C` (Red) | High-confidence Leaf Rust ($> 0.85$), extreme thermal stress ($> 32^\circ\text{C}$ or $< 20^\circ\text{C}$), or compound pathology. | *"Significant intervention required: Leaf Rust detected on foliage. Cull infected leaves immediately and adjust rearing capacity downwards."* |

---

## 4. Transparent Provenance Tracking

To prevent confusion between user data, external APIs, and AI models, the engine stamps every data point with explicit provenance:

```json
{
  "provenance_labels": {
    "inputs": "Farmer Manual Input (Farm Area, Space, Breed)",
    "climate": "External Meteorological Retrieval (Open-Meteo API)",
    "leaf_diagnosis": "AI Model Inference (48-D SVM Classifier)",
    "yield_prediction": "AI Regressor (Random Forest Benchmark Calibration)"
  }
}
```

---

## 5. Verification & Test Evidence

The Decision Engine is verified via automated pytest suite (`test_assistant_and_decision.py`):
1. `test_decision_engine_optimal_state`: Passed (HTTP 200, status "Optimal", color `#8BC34A`).
2. `test_decision_engine_disease_arbitration`: Passed (HTTP 200, status "Action Required", color `#E74C3C`, DFL capacity adjusted from 100 to 75).
3. `test_decision_engine_thermal_and_humidity_stress`: Passed (HTTP 200, status "Caution", color `#F5A623`, microclimate checklist generated).
