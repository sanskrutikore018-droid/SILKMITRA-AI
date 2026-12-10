# SILKMITRA AI — SERICULTURE REFERENCE VERIFICATION REPORT

**Verification Date:** 2026-12-10  
**Target Modules:** [`rearing_capacity.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py), [`recommendation.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/recommendation.py), [`climate_service.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/climate_service.py), [`decision_engine.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/decision_engine.py), [`disease_model_loader.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/disease_model_loader.py), [`sericulture_knowledge_sources.json`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/data/knowledge_base/sericulture_knowledge_sources.json)

---

## 1. Domain Norms & Active Implementation Comparison

| Parameter | CSB / CSRTI Published Norm (Project Literature Register) | Active Runtime Implementation | Verification Status & Discrepancy Notes |
| :--- | :--- | :--- | :---: |
| **Mulberry Leaf per DFL** | **Crossbreed (`PM x CSR2`):** `11.5 kg / DFL` (~`25.56 g/worm` @ 450 larvae/DFL)<br>**Bivoltine (`CSR2 x CSR4` / `FC1 x FC2`):** `13.5 kg / DFL` (~`30.00 g/worm`) *(Rajan & Himantharaj, 2005; CSB/BIVOLTINE-PKG/2019/04)* | `rearing_capacity.py` uses **`1,100 kg / 50,000 worms`** = **`22.0 g / worm`** regardless of breed | **DIVERGES** *(User-defined estimation rule explicitly flagged `is_scientifically_validated: false`; estimates ~16%–36% more worms per kg than CSB crossbreed/bivoltine norms.)* |
| **5th-Instar Bed Space** | **Crossbreed:** `4.5 sq ft / DFL` (`100 worms/sq ft` @ 450 larvae/DFL)<br>**Bivoltine:** `5.0 sq ft / DFL` (`90 worms/sq ft`) *(CSB/BIVOLTINE-PKG/2019/04)* | `rearing_capacity.py` uses **`400 sq ft / 50,000 worms`** = **`125 worms/sq ft`** (`0.0080 sq ft/worm`) regardless of breed | **DIVERGES** *(Recommends `50,000` worms on `400 sq ft` vs `40,000` crossbreed / `36,000` bivoltine under CSB spacing — +25% to +38.9% higher stocking density.)* |
| **Rearing Temperature** | **Overall Optimal:** `23–28°C` (Ideal ~`25°C`)<br>**Chawki:** `26–28°C`; **Late Age:** `24–26°C` *(Sivaprasad et al., 2016; CSB/CRC-SOP/2022/01)* | `climate_service.py`: Optimal `23–28°C`, Suboptimal `20–23°C` & `28–31°C`, Critical `>31°C` or `<20°C` | **VERIFIED ALIGNED** *(Matches cited literature; note outdoor weather API != indoor rearing room microclimate, transparently disclaimed.)* |
| **Relative Humidity** | **Chawki:** `80–85% RH`; **Late Age:** `70–75% RH` (Overall `70–85% RH`); Dry risk `<60%`; Fungal risk `>85%` *(Sivaprasad et al., 2016)* | `climate_service.py`: Ideal `70–85%`, dry risk flag `<60%`, fungal warning `>85%` | **VERIFIED ALIGNED** |
| **Bed Disinfection** | Vijetha / Ankush `@ 3–4 g/sq ft` after each molt; Slaked lime `@ 5 g/sq ft` during high humidity *(CSB/DISINFECT/2021/05; Sivaprasad et al., 2016)* | `decision_engine.py` & `sericulture_knowledge_sources.json`: exact `3–4 g/sq ft` & `5 g/sq ft` norms | **VERIFIED ALIGNED** |
| **Mountage & Harvest** | `40–45` ripe worms/sq ft on Chandrike; Harvest `5th day` (Crossbreed) / `6th day` (Bivoltine) *(Hariraj, 2018; CSB/POST-COCOON/2020/08)* | `sericulture_knowledge_sources.json` & `assistant_service.py`: exact values | **VERIFIED ALIGNED** |
| **Leaf Rust / Spot Spray Waiting Period** | **Literature Register (`SERICULTURE_KNOWLEDGE_SOURCES.md` L49):** Bavistin (`Carbendazim 0.2%`) **`5–7 days`**; Dithane M-45 (`Mancozeb 0.2%`) **`10 days`** *(CSB/CSRTI-M/EXT-PUB/2018/03)* | **Runtime (`disease_model_loader.py` & KB JSON):** recommends `0.2% Carbendazim or 0.2% Mancozeb` with uniform **`5–7 days`**.<br>**Metadata (`disease_svm_meta.json`):** lists **`10–14 days`** (Rust) & **`10 days`** (Spot). | **INTERNAL INCONSISTENCY DETECTED** *(Runtime text merges Mancozeb into `5–7 days` while `disease_svm_meta.json` specifies `10–14 days`; requires harmonizing per exact CSRTI Mysuru bioassay waiting schedule.)* |

---

## 2. Recorded Institutional & Literature Citations Present in Repository
1. Govindaiah, Sharma, D.D., & Sengupta, K. (1989). *Indian Journal of Sericulture*, 28(2), 215–221.
2. Dandin, S.B., & Giridhar, K. (2014). *Handbook of Sericulture Technologies (4th Ed.)*, CSB Bengaluru.
3. Qadri, S.M.H. et al. (2012). *Journal of Sericulture & Technology*, 3(1), 12–19.
4. Manjunatha, D., Kishore, R., & Kumar, P. (2003). *Indian Journal of Sericulture*, 42(1), 1–9.
5. Rajan, R.K., & Himantharaj, M.T. (2005). *Textbook on Silkworm Rearing*, CSRTI Mysuru (`CSB/BIVOLTINE-PKG/2019/04`).
6. Sivaprasad, V. et al. (2016). *Sericologia*, 56(4), 210–225 (`CSB/DISINFECT/2021/05`).
7. Hariraj, G. (2018). *Post-Cocoon Processing Technologies*, CSB Bengaluru (`CSB/POST-COCOON/2020/08`).
8. CSB / CSRTI Technical Bulletins: `CSB/CSRTI-M/EXT-PUB/2018/03`, `CSB/TECH-BULLETIN/2020/07`, `CSB/CSRTI/PATH-09`, `CSB/PEST-ADV/2021/02`, `CSB/CRC-SOP/2022/01`.
