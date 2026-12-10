# SILKMITRA AI — Scientific & Agricultural Validation Report

**Feature:** AI-Based Silkworm Rearing Capacity Prediction  
**Methodology:** Rule-Based Two-Constraint Resource Capacity Engine (Central Silk Board & CSRTI Mysuru Standards)

---

## 1. Audit of Existing Project Data vs. Target Question

Review of the Step 1 audit reports (`YIELD_DATASET_AUDIT.md`, `EXISTING_YIELD_MODEL_AUDIT.md`, `COCOON_YIELD_ML_READINESS_REPORT.md`) and project data stores verified:
- `backend/app/data/sample_yield_data.csv` (`80` rows) contains synthetic CSB calibration targets for **`cocoon_yield_kg`**, **not** genuine recommended silkworm populations.
- `farmer_sessions` (`99` rows) and `collected_samples` (`35` rows) contain UI/test predictions and leaf disease photos, with **0 genuine farmer rearing-capacity target labels**.
- Accordingly, **no biological constants, regression weights, or rearing-capacity labels were invented or transferred from cocoon weight data**.

---

## 2. Authoritative Scientific Coefficients Used & Recorded Sources

All coefficients implemented in [rearing_capacity.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py) match the verified Central Silk Board (CSB) and Central Sericultural Research & Training Institute (CSRTI), Mysuru references already catalogued in `backend/app/data/knowledge_base/sericulture_knowledge_sources.json` (`topic_id: rearing_late_age_feed_space`, `CSB/BIVOLTINE-PKG/2019/04`), `backend/app/services/recommendation.py`, and published CSB shoot-rearing guidelines:

| Silkworm Breed / Race | Rearing Method & Stage Basis | Mulberry Leaf Requirement (`kg / DFL`) | Peak 5th-Instar Bed Floor Space (`sq ft / DFL`) | Active Hatched Larvae (`larvae / DFL`) | Derived Leaf per Worm (`g / silkworm`) | Derived Floor Space per Worm (`sq ft / silkworm`) | Authoritative Source |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`Crossbreed (PM x CSR2)`** | Shoot Rearing (Full Cycle Leaf / Peak 5th-Instar Space) | `11.5 kg / DFL` (`1,150 kg / 100 DFLs`) | `4.5 sq ft / DFL` (`450 sq ft / 100 DFLs`) | `450 larvae / DFL` (`45,000 / 100 DFLs`) | `25.56 g` (`11.5 / 450 kg`) | `0.0100 sq ft` (`100 worms/sq ft`) | CSB Bivoltine Sericulture Technology Package (2019), Sec. 4.3; CSRTI Mysuru (`CSB/BIVOLTINE-PKG/2019/04`) |
| **`Bivoltine (FC1 x FC2)`** | Shoot Rearing (Full Cycle Leaf / Peak 5th-Instar Space) | `13.5 kg / DFL` (`1,350 kg / 100 DFLs`) | `5.0 sq ft / DFL` (`500 sq ft / 100 DFLs`) | `450 larvae / DFL` (`45,000 / 100 DFLs`) | `30.00 g` (`13.5 / 450 kg`) | `0.0111 sq ft` (`90 worms/sq ft`) | CSB Technology Package for High Yielding Bivoltine Sericulture (2020), p. 32 (`CSB/BIVOLTINE-PKG/2019/04`) |
| **`Bivoltine Double Hybrid (CSR2 x CSR4)`** | Shoot Rearing (Full Cycle Leaf / Peak 5th-Instar Space) | `13.5 kg / DFL` (`1,350 kg / 100 DFLs`) | `5.0 sq ft / DFL` (`500 sq ft / 100 DFLs`) | `450 larvae / DFL` (`45,000 / 100 DFLs`) | `30.00 g` (`13.5 / 450 kg`) | `0.0111 sq ft` (`90 worms/sq ft`) | CSB Technology Package for High Yielding Bivoltine Sericulture (2020), p. 32 (`CSB/BIVOLTINE-PKG/2019/04`) |

---

## 3. Mathematical Formulation of Dual-Constraint Prediction

Given farmer inputs `(L = available_leaf_kg, S = rearing_space_sqft, B = silkworm_breed)`:
1. Look up verified breed norms `(leaf_kg_per_dfl, space_sqft_per_dfl, larvae_per_dfl)`.
2. **Mulberry Leaf Capacity:**
   $$\text{leaf\_supported\_silkworms} = \left\lfloor \frac{L}{\text{leaf\_kg\_per\_dfl}} \times \text{larvae\_per\_dfl} \right\rfloor$$
3. **Rearing Bed Floor Space Capacity:**
   $$\text{space\_supported\_silkworms} = \left\lfloor \frac{S}{\text{space\_sqft\_per\_dfl}} \times \text{larvae\_per\_dfl} \right\rfloor$$
4. **Final Recommendation (Limiting Resource Principle):**
   $$\text{recommended\_silkworms} = \min(\text{leaf\_supported\_silkworms},\; \text{space\_supported\_silkworms})$$
5. **Limiting Factor Classification:**
   - If `leaf_supported_silkworms < space_supported_silkworms` -> `"Mulberry Leaf Availability"` (`"leaf"`)
   - If `space_supported_silkworms < leaf_supported_silkworms` -> `"Rearing Bed Floor Space"` (`"space"`)
   - If equal -> `"Balanced (Leaf & Space Aligned)"` (`"balanced"`)

---

## 4. Explicit Scientific Assumptions & Limitations

1. **Shoot Rearing Biomass Convention:** Uses CSB whole-shoot feeding biomass (`11.5–13.5 kg/DFL`), which carries ~15–20% higher gross weight than plucked individual leaf rearing (`10.0–11.5 kg/DFL`).
2. **Larvae per DFL Hatchability:** Assumes `450` active larvae per DFL (~85–90% effective hatching from ~500 eggs/DFL; published CSB/CSRTI field averages typically span `400–450` active larvae/DFL).
3. **5th-Instar Peak Spatial Bottleneck:** Floor space checks peak 5th-instar larval bed area (~70% of lifetime feed consumption occurs during 5th instar). Adopting vertical shelf racks increases effective bed area without enlarging building footprint.
4. **Optional Climate Handling:** Ambient temperature (`>30°C` / `<22°C`) and humidity (`<60%` / `>85%`) trigger transparent agronomic advisories without mutating core CSB capacity numbers using uncited percentage multipliers.
5. **Foliar Quality Assumption:** Assumes healthy, disease-free foliage with normal moisture (`65–75%`). Diseased leaves (e.g., Leaf Rust, Cercospora Leaf Spot, Powdery Mildew, Tukra) must be culled before estimating usable `available_leaf_kg`.
