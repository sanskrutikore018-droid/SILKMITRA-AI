# SILKMITRA AI — FARMER FIELD DATA COLLECTION GUIDE
## Standard Operating Procedures for Collecting Ground-Truth Mulberry Pathology Data

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Document Type:** Field Protocol & Standard Operating Procedures (SOP)  
**Target Audience:** Sericulture Extension Officers (SEOs), Field Enumerators, Lead Farmers  
**Date:** November 27, 2026  
**Language Standards:** English, with Hindi, Kannada, and Marathi field checklists  

---

## 1. Objectives & Guiding Principles

The objective of this guide is to establish a rigorous, uniform methodology for capturing real-world mulberry (*Morus alba*) foliar photographs from active sericulture plantations in India. High-quality, verified training data is the foundation of dependable AI.

### Guiding Principles:
1. **Never Compromise Farmer Privacy:** Exact GPS coordinates and personally identifiable information (PII) are strictly stripped at capture. Location is logged only at the District / Taluk level.
2. **Prioritize Pathological Reality:** Do not collect leaves under artificial studio lighting. Captures must reflect the natural field environment (sunlight, shadows, field dust, varied leaf maturities).
3. **Explicit Taxonomic Categorization:** Clearly distinguish between fungal pathogens (Rust, Spot, Mildew) and insect-pest damage (Tukra mealybug malformations).

---

## 2. Photographic Standards for Leaf Capture

```mermaid
flowchart TD
    Select["1. Select Individual Leaf on Plant or Fresh Pluck"] --> CheckLight["2. Natural Daylight (Avoid Harsh Direct Glare)"]
    CheckLight --> Position["3. Place on Neutral Background or Hold by Petiole"]
    Position --> Angle["4. Camera Parallel to Leaf Surface (90° Angle)"]
    Angle --> Focus["5. Tap Screen to Focus on Symptoms / Lesions"]
    Focus --> Capture["6. Capture Adaxial (Top) & Abaxial (Underside)"]
    Capture --> Review["7. Verify Sharpness (No Motion Blur)"]
```

### 2.1 Camera Setup & Distance
* **Device:** Standard Android smartphone camera (8 MP or higher).
* **Orientation:** Portrait or Landscape, filling 70%–85% of the frame with the leaf blade.
* **Distance:** 15 cm to 25 cm from the leaf surface. Ensure the entire leaf margin and petiole insertion point are visible.
* **Angle:** Hold the smartphone parallel (perpendicular, 90°) to the leaf blade to prevent perspective distortion.

### 2.2 Lighting & Environmental Conditions
* **Best Time of Day:** Morning (8:00 AM – 11:00 AM) or Late Afternoon (3:30 PM – 5:30 PM) under diffused natural sunlight.
* **Avoid:** Direct midday sun that creates high-specular reflective glare on waxy leaf surfaces (especially V1 variety).
* **Rain & Dew:** Do not photograph soaking wet leaves immediately after heavy rain; water droplets refract light and cause false chlorosis readings. Allow surface moisture to dry.

### 2.3 Surface Inspection (Top vs. Bottom)
* **Adaxial (Upper Surface):** Essential for Cercospora Leaf Spot, Powdery Mildew, and chlorotic flecks.
* **Abaxial (Lower Surface):** **MANDATORY FOR LEAF RUST.** The eruptive brown-orange uredinial pustules of *Cerotelium fici* form predominantly on the lower surface. A leaf with mild yellowing on top may have dense rust colonies underneath.

---

## 3. Supported Pathology & Symptom Categories

```mermaid
classDiagram
    class MulberryFoliarCondition {
        +String category_name
        +String causal_type
        +String primary_symptoms
    }
    class Healthy {
        +Clear green lamina
        +Intact venation
        +Zero necrotic lesions
    }
    class LeafRust {
        +Cerotelium fici (Fungi)
        +Brown/orange uredinial pustules
        +Predominantly abaxial surface
    }
    class LeafSpot {
        +Cercospora moricola (Fungi)
        +Circular/irregular brown spots
        +Dark necrotic margins, ash center
    }
    class PowderyMildew {
        +Phyllactinia corylea (Fungi)
        +White powdery fungal patches
        +Coarse, yellowing lamina
    }
    class Tukra {
        +Maconellicoccus hirsutus (Mealybug)
        +Severe apical leaf curling
        +Crinkling & dark green thickening
    }
    MulberryFoliarCondition <|-- Healthy
    MulberryFoliarCondition <|-- LeafRust
    MulberryFoliarCondition <|-- LeafSpot
    MulberryFoliarCondition <|-- PowderyMildew
    MulberryFoliarCondition <|-- Tukra
```

### 3.1 Category 1: Healthy Foliage
* **Visual Characteristics:** Vibrant chlorophyll green, smooth lamina, intact margins, well-developed veins without discoloration or yellow halos.
* **Inclusion Criteria:** Leaves suitable for silkworm feeding across chawki and late age.

### 3.2 Category 2: Leaf Rust (*Cerotelium fici*)
* **Visual Characteristics:** Numerous pinpoint to 1–2 mm reddish-brown to dark golden-brown raised pustules (uredinia) scattered over the lower leaf surface. Corresponding chlorotic yellow specks appear on the upper surface.
* **Severity Levels:**
  - *Mild:* < 10 pustules per leaf.
  - *Moderate:* 10–50 pustules, localized yellowing.
  - *Severe:* > 50 pustules, widespread necrosis, brittle leaf texture.

### 3.3 Category 3: Cercospora Leaf Spot (*Cercospora moricola*)
* **Visual Characteristics:** Circular to irregularly circular necrotic spots (2–6 mm diameter). Lesions typically exhibit a dark reddish-brown border with a grayish-white center. In advanced stages, spots coalesce and drop out, creating shot-holes.

### 3.4 Category 4: Powdery Mildew (*Phyllactinia corylea*)
* **Visual Characteristics:** White powdery patches of fungal mycelia and conidia on the lower surface of mature leaves. Upper surface shows faint chlorotic spots directly above the fungal patches. Leaves turn yellowish and dry out prematurely.

### 3.5 Category 5: Tukra-Associated Symptoms (Insect Pest Damage)
> [!IMPORTANT]
> **Tukra is NOT a fungal disease.** It is an acute morphological malformation induced by the salivary toxins of the pink mealybug (*Maconellicoccus hirsutus* [Green]).
* **Visual Characteristics:** Severe curling, crinkling, and bunchy-top dwarfing of apical leaves. Foliage becomes abnormally dark green, thickened, brittle, and stunted. The apical shoot petiole is flattened and shortened. White waxy mealybug colonies may be visible in apical bud crevices.

---

## 4. Metadata Logging Standards

Every submitted image must be paired with structured field metadata submitted through the `/api/v1/farmer/collect-sample` endpoint:

| Metadata Field | Required? | Accepted Values | Privacy / Agronomic Purpose |
|---|:---:|---|---|
| `sample_id` | Auto | `SMPL_<uuid>` | Unique immutable record hash |
| `farmer_reported_label` | Yes | Category 1–5 or "Unknown" | Initial field observation before expert review |
| `district` | Yes | Mandya, Ramanagara, Pune, etc. | Regional aggregation (No exact GPS coordinates) |
| `mulberry_variety` | If known | V1, S36, Kanva-2, G4, Local, Unknown | Variety-specific leaf texture and disease tolerance |
| `collection_date` | Yes | YYYY-MM-DD | Seasonality tracking (Kharif, Rabi, Summer) |
| `weather_condition` | Optional | Sunny, Overcast, Humid, Post-Rain | Correlating humidity with fungal sporulation |
| `image_source` | Yes | Farmer Mobile Camera, Extension Survey | Provenance classification |
| `consent_given` | Yes | `True` / `False` | Voluntary consent for research usage |

---

## 5. Field Enumerator Checklist (Local Languages)

### Kannada (ಕನ್ನಡ ಕ್ಷೇತ್ರ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ)
1. **ಎಲೆಯ ಆಯ್ಕೆ:** ಸಂಪೂರ್ಣ ಎಲೆಯನ್ನು ಗಿಡದ ಮೇಲಿರುವಂತೆಯೇ ಅಥವಾ ಕಿತ್ತ ನಂತರ ಸಮತಟ್ಟಾದ ಜಾಗದಲ್ಲಿ ಇಟ್ಟು ಫೋಟೋ ತೆಗೆಯಿರಿ.
2. **ಬೆಳಕು:** ಹಗಲಿನ ನೈಸರ್ಗಿಕ ಬೆಳಕಿನಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯಿರಿ. ನೇರ ಮಿಂಚುವ ಬಿಸಿಲು ಅಥವಾ ಕತ್ತಲನ್ನು ತಪ್ಪಿಸಿ.
3. **ಎಲೆಯ ಹಿಂಭಾಗ:** ತುಕ್ಕು ರೋಗದ (Leaf Rust) ಲಕ್ಷಣಗಳು ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಕಂಡುಬರುತ್ತವೆ; ಹಿಂಭಾಗದ ಫೋಟೋವನ್ನು ಖಚಿತವಾಗಿ ಸೇರಿಸಿ.
4. **ಸ್ಥಳದ ಗೌಪ್ಯತೆ:** ಕೇವಲ ನಿಮ್ಮ ಜಿಲ್ಲೆ ಅಥವಾ ತಾಲೂಕಿನ ಹೆಸರನ್ನು ಮಾತ್ರ ನಮೂದಿಸಿ; ಮನೆ ಅಥವಾ ನಿಖರ ಜಿಪಿಎಸ್ ನೀಡುವ ಅಗತ್ಯವಿಲ್ಲ.

### Marathi (मराठी क्षेत्रीय तपासणी सूची)
1. **पानाची निवड:** पानाचा संपूर्ण भाग स्पष्ट दिसेल अशा प्रकारे सपाट पृष्ठभागावर ठेवून फोटो घ्या.
2. **प्रकाश:** दिवसाच्या नैसर्गिक प्रकाशात स्थिर हाताने फोटो काढा. तीव्र दुपारचे ऊन टाळा.
3. **पानाची मागची बाजू:** तांबेरा (Leaf Rust) रोगाचे ठिपके पानाच्या खालच्या भागावर जास्त असतात; खालच्या बाजूचा फोटो नक्की घ्या.
4. **गोपनीयता:** फक्त आपल्या जिल्ह्याचे नाव नोंदवा; अचूक जीपीएस किंवा वैयक्तिक पत्ता देण्याची गरज नाही.
