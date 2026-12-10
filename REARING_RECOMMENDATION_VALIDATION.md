# SILKMITRA AI — Sericulture Rearing Recommendation Engine Validation Report

**Service Module:** `backend/app/services/recommendation.py`  
**Endpoint:** `POST /api/v1/recommendations`  
**Primary Standards:** Central Silk Board (CSB) & CSRTI Mysuru Technology Packages of Practice  
**Methodologies Supported:** Shoot Rearing (Shelf Racks) & Tray Rearing (Plucked Leaves)  
**Breeds Supported:** Crossbreed (*PM x CSR2*) & Bivoltine Double Hybrid (*CSR2 x CSR4 / FC1 x FC2*)  

---

## 1. Executive Summary

The Sericulture Rearing Recommendation Engine translates available agricultural inputs into actionable silkworm batch sizes (Disease-Free Layings / DFLs), feeding schedules, and spatial floor allocations. Crucially, the engine implements mathematical transparency through its **`why_this_recommendation`** breakdown, giving farmers step-by-step explanations of limiting bottlenecks. This report validates:
1. Strict separation of Shoot Rearing norms from Tray Rearing norms.
2. Breed-specific feed conversions (Crossbreed vs. Bivoltine).
3. The -15% DFL thermal stress reduction penalty for temperatures exceeding 30.0°C.
4. Instar-wise feed breakdown compliance (4% Chawki, 96% Late-Age).
5. Bottleneck prioritization preventing dangerous bed overcrowding.

---

## 2. Agronomic Benchmarks & Official Citations

The engine defines verified parameters derived directly from Central Silk Board published manuals:

| Rearing Method | Target Silkworm Breed | Foliar Biomass Norm | Peak 5th Instar Bed Space Norm | Larvae per 100 DFLs | Official CSB Citation |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Shoot Rearing** | Crossbreed (*PM x CSR2*) | **11.5 kg / DFL** | **4.5 sq ft / DFL** | 45,000 | CSRTI Mysuru Bivoltine Technology Package (2019), Section 4.3 |
| **Shoot Rearing** | Bivoltine (*CSR2 x CSR4*) | **13.5 kg / DFL** | **5.0 sq ft / DFL** | 45,000 | CSB Technology Package for High Yielding Bivoltine (2020), p. 32 |
| **Tray Rearing** | Crossbreed (*PM x CSR2*) | **10.0 kg / DFL** | **3.8 sq ft / DFL** | 45,000 | CSRTI Mysuru Silkworm Rearing Manual (2005), p. 84 |
| **Tray Rearing** | Bivoltine (*CSR2 x CSR4*) | **11.5 kg / DFL** | **4.5 sq ft / DFL** | 45,000 | CSB Technology Guidelines for Bivoltine (2018), p. 19 |

### Why Shoot Rearing Requires Higher Gross Foliage
Whole shoot rearing includes woody stems and unconsumed shoots, requiring approximately 15% to 20% higher gross weight (11.5 kg/DFL vs 10.0 kg/DFL) than individual leaf plucking, but dramatically cuts farmer labor hours. The engine enforces this distinction, preventing leaf shortfalls during late-age rearing.

---

## 3. Instar Feed Allocation Breakdown (4% Chawki vs. 96% Late-Age)

Silkworm food consumption is biologically skewed toward the final 8 days of larval life:

| Instar Stage | Days in Stage | % of Total Lifelong Consumption | Foliage for 100 DFLs (Shoot Crossbreed) | Key Physiological Objective |
| :--- | :---: | :---: | :---: | :--- |
| **1st Instar (Chawki)** | 3 - 4 | ~1.5% | 17.2 kg | Rapid cellular division, delicate tender leaf feeding |
| **2nd Instar (Chawki)** | 2 - 3 | ~2.5% | 28.8 kg | Preparation for 2nd molt |
| **Subtotal Chawki** | **6 - 7 days** | **4.0%** | **46.0 kg** | High moisture (75-80%) tender chopped leaves |
| **3rd Instar** | 3 - 4 | 9.0% | 103.5 kg | Transition to whole shoots |
| **4th Instar** | 4 - 5 | 17.0% | 195.5 kg | Active feeding, robust growth |
| **5th Instar** | 6 - 8 | **70.0%** | **805.0 kg** | Exponential consumption; silk gland synthesis |
| **Subtotal Late-Age**| **13 - 17 days**| **96.0%** | **1,104.0 kg** | Ample cross-ventilation, bed moisture removal |
| **Total Cycle** | **20 - 24 days**| **100.0%** | **1,150.0 kg** | Verified CSB standard allocation |

**Verification Test:** Tested on `scratch/test_yield_and_rec.py`. For 100 DFLs (1,150 kg foliage), `chawki_leaf_kg = 46.0 kg` and `late_age_leaf_kg = 1104.0 kg` (sum = 1,150.0 kg, exact 100% mathematical integrity).

---

## 4. Thermal Stress Reduction (-15% Penalty for Temp > 30.0°C)

High rearing room temperatures (> 30°C) accelerate silkworm metabolism while reducing digestive efficiency. When larvae are densely crowded under elevated heat, body heat accumulation and elevated bed moisture trigger fatal outbreaks of grasserie and flacherie.

### Algorithmic Implementation:
```python
if temp > 30.0:
    final_dfls = max(1, int(final_dfls * 0.85))
    climate_notes.append(
        f"Thermal stress warning ({temp:.1f}°C): Recommended layings reduced by 15% to maintain wider bed spacing and prevent heat accumulation."
    )
```

**Verification Test:**
A farm with 1,150 kg leaf (normally 100 DFLs) tested at 32.0°C resulted in:
- `recommended_capacity_dfls = 85 DFLs` (exactly $100 \times 0.85$)
- `climate_advisory = "Thermal stress warning (32.0°C): Recommended layings reduced by 15% to maintain wider bed spacing and prevent heat accumulation."`

---

## 5. Limiting Bottleneck & Overcrowding Prevention

The engine calculates both biomass capacity and spatial tray capacity:
- $\text{DFLs}_{\text{leaf}} = \frac{\text{Leaf Available (kg)}}{\text{Leaf Norm (kg/DFL)}}$
- $\text{DFLs}_{\text{space}} = \frac{\text{Bed Floor Area (sq ft)}}{\text{Space Norm (sq ft/DFL)}}$

If $\text{DFLs}_{\text{space}} < \text{DFLs}_{\text{leaf}}$, the engine restricts the batch to $\text{DFLs}_{\text{space}}$, flagging `primary_bottleneck = "Rearing Bed Space (Overcrowding Risk)"`. It advises the farmer to either procure additional shelf racks or withhold excess eggs, eliminating suffocating bed densities.
