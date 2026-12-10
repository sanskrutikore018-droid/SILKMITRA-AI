# SILKMITRA AI — Silkworm Count Calculation & Scientific Validation Report

**Engine Files:** [rearing_capacity.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py), [recommendation.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/recommendation.py)  
**Knowledge Reference:** [sericulture_knowledge_sources.json](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/data/knowledge_base/sericulture_knowledge_sources.json) (`CSB/BIVOLTINE-PKG/2019/04`)

---

## 1. Verified Agronomic Coefficients & Conversion Basis

No coefficients, breed multipliers, or hatchability numbers were invented. All rates come from Central Silk Board (CSB) & CSRTI Mysuru guidelines stored in the project:

| Silkworm Breed | Leaf Norm (`kg / DFL`) | 5th-Instar Peak Bed Space (`sq ft / DFL`) | Active Hatched Larvae (`larvae / DFL`) | CSB Source Citation |
| :--- | :---: | :---: | :---: | :--- |
| `Crossbreed (PM x CSR2)` | `11.5` | `4.5` | `450` (`45,000 / 100 DFLs`) | CSB Bivoltine Sericulture Technology Package (2019), Sec. 4.3 (`CSB/BIVOLTINE-PKG/2019/04`) |
| `Bivoltine (FC1 x FC2)` | `13.5` | `5.0` | `450` (`45,000 / 100 DFLs`) | CSB Technology Package for High Yielding Bivoltine Sericulture (2020), p. 32 (`CSB/BIVOLTINE-PKG/2019/04`) |
| `Bivoltine Double Hybrid (CSR2 x CSR4)` | `13.5` | `5.0` | `450` (`45,000 / 100 DFLs`) | CSB Technology Package for High Yielding Bivoltine Sericulture (2020), p. 32 (`CSB/BIVOLTINE-PKG/2019/04`) |

**Stage & Conversion Disclosure:** `450 larvae / DFL` represents **hatched/brushed active larvae (~85–90% hatching from ~500 eggs/DFL)** paired with **peak 5th-instar floor space** and **complete-cycle whole-shoot leaf budget**. Actual late-age surviving population depends on chawki management, leaf moisture (65–75%), and disease prophylaxis.

---

## 2. Verified Calculation Formula & Multi-Input Test Matrix

1. `leaf_limited_capacity = int((mulberry_leaf_quantity_kg / leaf_kg_per_dfl) * larvae_per_dfl)`
2. `space_limited_capacity = int((rearing_space_sqft / space_sqft_per_dfl) * larvae_per_dfl)`
3. `recommended_silkworm_count = min(leaf_limited_capacity, space_limited_capacity)` (never exceeds either resource capacity).

| Test Case | Leaf (kg) | Space (sq ft) | Breed | `leaf_limited_capacity` | `space_limited_capacity` | `recommended_silkworm_count` | `limiting_factor` |
| :--- | :---: | :---: | :--- | :---: | :---: | :---: | :--- |
| **User Screenshot Inputs** | `1150` | `450` | `Crossbreed (PM x CSR2)` | `45,000` | `45,000` | **`45,000`** | `Balanced (Leaf & Space Aligned)` |
| **Leaf-Limited Case** | `690` | `600` | `Crossbreed (PM x CSR2)` | `27,000` | `60,000` | **`27,000`** | `Mulberry Leaf Availability` |
| **Space-Limited Case** | `2300` | `225` | `Crossbreed (PM x CSR2)` | `90,000` | `22,500` | **`22,500`** | `Rearing Bed Floor Space` |
| **Breed Sensitivity (`FC1 x FC2`)** | `1150` | `450` | `Bivoltine (FC1 x FC2)` | `38,333` | `40,500` | **`38,333`** | `Mulberry Leaf Availability` |
