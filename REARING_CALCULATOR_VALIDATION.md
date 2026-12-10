# SILKMITRA AI — INTELLIGENT REARING CALCULATOR VALIDATION REPORT

**Audit Level:** Agronomic Mathematical & Formula Verification  
**Module Audited:** Intelligent Rearing Calculator (`backend/app/services/recommendation.py` & `src/components/RearingRecommendation.js`)  
**Domain Authority:** Central Silk Board (CSB) & Central Sericultural Research and Training Institute (CSRTI), Mysuru  
**Date:** November 2026  

---

## 1. Technical & Agronomic Mandate

The "How Many Silkworms Should I Rear?" feature in SILKMITRA AI was upgraded from a static calculation into an **Intelligent, Multi-Stage Rearing Calculator**. It dynamically calculates:
- Exact Disease-Free Layings (DFLs) and larvae count.
- Stage-wise foliage requirement across all 5 larval instars.
- Progressive bed space requirements from 1st instar brushing to peak 5th instar spinning.
- Feed frequency and daily feeding schedules.
- Resource bottlenecks (identifying whether leaf biomass or floor space is the limiting constraint).
- Ambient thermal and humidity adjustments.

---

## 2. Core Agronomic Mathematical Formulas

### 2.1 Dual-Method Benchmark Matrix
Foliage consumption differs fundamentally between Shoot Rearing (whole shoots with stems) and Tray Rearing (plucked individual leaves):

$$\text{Shoot Rearing Leaf Norm} = 
\begin{cases} 
11.5\text{ kg / DFL} & \text{Crossbreed (PM } \times \text{ CSR2)} \\
13.5\text{ kg / DFL} & \text{Bivoltine Double Hybrid (CSR2 } \times \text{ CSR4)}
\end{cases}$$

$$\text{Tray Rearing Leaf Norm} = 
\begin{cases} 
10.0\text{ kg / DFL} & \text{Crossbreed (PM } \times \text{ CSR2)} \\
11.5\text{ kg / DFL} & \text{Bivoltine Double Hybrid (CSR2 } \times \text{ CSR4)}
\end{cases}$$

### 2.2 Exponential Instar Feed Apportionment
Silkworm feed consumption follows an extreme exponential progression:

| Instar Stage | Stage Duration | % of Total Lifecycle Feed | Feed Quantity per 100 DFLs (Shoot, Crossbreed) | Feed Quantity per 100 DFLs (Shoot, Bivoltine) | Feed Type Required |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1st Instar** | 3 – 3.5 days | **1.5%** | $17.3\text{ kg}$ | $20.3\text{ kg}$ | Tender chopped leaves (3rd–4th leaf from top) |
| **2nd Instar** | 2.5 – 3 days | **2.5%** | $28.7\text{ kg}$ | $33.7\text{ kg}$ | Succulent medium chopped leaves |
| **Total Chawki** | **5.5 – 6.5 days** | **4.0%** | **$46.0\text{ kg}$** | **$54.0\text{ kg}$** | **High moisture (>75%), covered beds** |
| **3rd Instar** | 3.5 – 4 days | **9.0%** | **$103.5\text{ kg}$** | **$121.5\text{ kg}$** | Semi-mature leaf / tender shoots |
| **4th Instar** | 4 – 5 days | **17.0%** | **$195.5\text{ kg}$** | **$229.5\text{ kg}$** | Mature whole shoots |
| **5th Instar** | 6 – 8 days | **70.0%** | **$805.0\text{ kg}$** | **$945.0\text{ kg}$** | Full mature shoots (peak silk gland growth) |
| **Total Cycle** | **24 – 28 days** | **100.0%** | **$1,150.0\text{ kg}$** | **$1,350.0\text{ kg}$** | **Gross harvested shoot biomass** |

*Verification Finding:* The 5th instar alone consumes $70\%$ of the entire batch's food. The calculator clearly flags this to ensure farmers do not exhaust foliage before spinning.

---

### 2.3 Progressive Bed Space Expansion Matrix

Silkworm larvae increase in body weight by $\approx 10,000\times$ from hatching ($0.45\text{ mg}$) to peak 5th instar ($4.5\text{ g}$). Bed area must expand progressively to prevent suffocation, overheating, and disease cross-transmission:

| Larval Instar | % of Peak Bed Space | Bed Space for 100 DFLs (Shoot Rearing) | Bed Space for 100 DFLs (Tray Rearing) | Spacing Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **1st Instar** | $5.0\%$ | $22.5\text{ sq ft}$ | $19.0\text{ sq ft}$ | Compact chawki trays, paraffin wax cover |
| **2nd Instar** | $10.0\%$ | $45.0\text{ sq ft}$ | $38.0\text{ sq ft}$ | 2 trays / shelves |
| **3rd Instar** | $20.0\%$ | $90.0\text{ sq ft}$ | $76.0\text{ sq ft}$ | 4 trays / shelves, begin shoot feeding |
| **4th Instar** | $45.0\%$ | $202.5\text{ sq ft}$ | $171.0\text{ sq ft}$ | Divide into 8-10 shelf sections |
| **5th Instar (Peak)** | **$100.0\%$** | **$450.0\text{ sq ft}$** | **$380.0\text{ sq ft}$** | Full rack floor beds (Bivoltine: $500\text{ sq ft}$) |

---

### 2.4 Daily Feeding Schedules

- **Shoot Rearing:** **3 feeds per day** placed directly as whole shoots on shelf racks:
  - 1st Feed: 6:00 AM – 7:00 AM (morning cool period)
  - 2nd Feed: 1:00 PM – 2:00 PM (afternoon replenishment)
  - 3rd Feed: 8:00 PM – 9:00 PM (night feeding buffer)
- **Tray Rearing:** **4 feeds per day** with freshly plucked/chopped leaves:
  - 6:00 AM, 11:00 AM, 4:00 PM, 9:00 PM.

---

## 3. Climate Adjustments & Thermal Derating

The calculator enforces dynamic environmental adjustments based on ambient microclimate:
1. **Thermal Derating ($T > 30.0^\circ\text{C}$):**
   $$\text{DFLs}_{\text{adjusted}} = \max\left(1, \left\lfloor \text{DFLs}_{\text{standard}} \times 0.85 \right\rfloor\right)$$
   *Explanation:* 15% reduction in stocking density lowers metabolic heat generation and bed humidity buildup during hot weather.
2. **Cold Retardation ($T < 22.0^\circ\text{C}$):**
   Larval instars extend by 3–5 days. The calculator inserts a cautionary note: *"Larval cycle will extend by 3-5 days. Ensure leaf supply remains available for longer feeding period."*

---

## 4. Missing Input Validation

If critical inputs are omitted, the calculator refuses to generate a speculative recommendation:
- **Missing Leaf Biomass ($L \le 0$):**
  - Returns `success=False` with status *"Insufficient Data for Personalized Rearing Guidance"*.
  - Explicitly lists missing information: *"Available fresh mulberry leaf quantity (kg) for the rearing cycle."*
  - Refuses to guess or assume a phantom farm harvest.

---

## 5. Verification Test Suite Status

All mathematical formulas and edge cases are verified in `backend/tests/test_recommendations.py`:
- `test_recommendation_missing_leaf_quantity`: Passed (HTTP 200, success=False, missing inputs flagged).
- `test_recommendation_leaf_limited`: Passed (Bottleneck correctly identified as Leaf Limited).
- `test_recommendation_space_limited`: Passed (Bottleneck correctly identified as Space Limited).
- `test_recommendation_high_temperature_adjustment`: Passed (15% reduction applied).
- `test_recommendation_bivoltine_breed`: Passed (Bivoltine 13.5 kg/DFL standard applied).
