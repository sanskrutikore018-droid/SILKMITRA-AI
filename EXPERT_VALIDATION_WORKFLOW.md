# SILKMITRA AI — EXPERT VALIDATION & PATHOLOGY CERTIFICATION WORKFLOW

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Document Type:** Clinical Protocol, Pathological Verification & Quality Assurance Standard  
**Stakeholders:** Central Sericultural Research & Training Institute (CSRTI), State Sericulture Departments, Extension Officers  
**Date:** November 27, 2026  

---

## 1. Executive Mandate

Artificial Intelligence models in agriculture must not operate as an unchecked black box. In sericulture, a misdiagnosis directly impacts silkworm larval viability, cocoon quality, and farmer livelihood.

The SILKMITRA AI Expert Validation Workflow bridges crowdsourced field imagery and machine learning datasets. **No field image collected through the mobile interface is ever used to retrain production models without certified review by a qualified sericulture pathologist or extension officer.**

---

## 2. Authorized Expert Roles & Credentials

```mermaid
flowchart TD
    Farmer["Farmer / Field Enumerator"] -->|Uploads Sample| Ingestion["Ingestion Gateway (SMPL_*)"]
    Ingestion --> Queue["Pending Review Queue (status: pending_review)"]
    
    subgraph Tier1 ["Tier 1: Extension Review"]
        Queue --> SEO["Sericulture Extension Officer (SEO)"]
        SEO --> Decision1{"Field Diagnosis Clear?"}
    end
    
    Decision1 -->|Yes| Certified["Certified as Ground Truth (status: verified_by_expert)"]
    Decision1 -->|No / Ambiguous| Tier2["Tier 2: Research Pathology Escalation"]
    
    subgraph Tier2Escalation ["Tier 2: CSRTI Mysore Escalation"]
        Tier2 --> SeniorPath["CSRTI Senior Plant Pathologist"]
        SeniorPath --> Microscopic["Microscopic / Culturing Verification"]
        Microscopic --> FinalDecision{"Final Consensus"}
    end
    
    FinalDecision -->|Confirmed| Certified
    FinalDecision -->|Unresolved| Disputed["Flagged as Disputed / Research Sample"]
    Decision1 -->|Blurry / Not Mulberry| Rejected["Rejected (status: rejected)"]
```

### Reviewer Qualification Tiers:
* **Tier 1: Sericulture Extension Officers (SEOs):**
  - Accredited officers of state sericulture directorates (Karnataka, Maharashtra, AP, TN).
  - Authorized to review standard field symptoms of Leaf Rust, Leaf Spot, and Tukra malformations.
* **Tier 2: Research Plant Pathologists (CSRTI / BSDB / Universities):**
  - Specialized mycologists and entomologists at CSRTI Mysore or state sericulture research stations.
  - Reviews disputed samples, atypical fungal sporulation, and emerging viral/bacterial blights.

---

## 3. Step-by-Step Verification Lifecycle

### Step 1: Accessing the Verification Queue
Authorized experts query unreviewed submissions via the backend endpoint:
```http
GET /api/v1/expert/samples?status=pending_review HTTP/1.1
Host: 127.0.0.1:8001
```
The endpoint returns metadata including `sample_id`, `district`, `mulberry_variety`, `farmer_reported_label`, and image URL.

### Step 2: Morphological & Pathological Inspection
The reviewing officer evaluates the image against certified taxonomic criteria:

| Target Diagnosis | Primary Diagnostic Criteria | Secondary Confirmation Criteria |
|---|---|---|
| **Healthy** | Intact chlorophyll green, uniform texture, no spots | Clear leaf veins, no edge chlorosis, no waxy mealybug residue |
| **Leaf Rust** (*Cerotelium fici*) | Brownish-orange raised pustules (uredinia) on lower surface | Chlorotic yellow flecks directly opposite on upper surface |
| **Cercospora Leaf Spot** (*Cercospora moricola*) | Circular to irregular necrotic spots with dark reddish margins | Grayish-white center; coalescing lesions causing shot-holes |
| **Powdery Mildew** (*Phyllactinia corylea*) | White, talcum-like powdery fungal mycelium on lower surface | Diffuse yellowing of lamina; coarse, brittle texture |
| **Tukra Symptoms** (*Maconellicoccus hirsutus*) | Apical leaf curling, crinkling, dwarfing, dark green thickening | Flattened shoot petiole; white waxy secretion at nodal buds |
| **Non-Mulberry Leaf** | Lamina shape, venation, or margins not conforming to *Morus* spp. | Rejection reason: `Non-Mulberry Leaf` |
| **Unusable Quality** | Extreme motion blur, out of focus, underexposed, or occluded | Rejection reason: `Unusable Image / Low Resolution` |

### Step 3: Submitting the Expert Diagnosis
The reviewing officer submits certification via the verification endpoint:
```http
POST /api/v1/expert/verify-sample HTTP/1.1
Host: 127.0.0.1:8001
Content-Type: application/json

{
  "sample_id": "SMPL_7a8b9c1d2e",
  "expert_id": "SEO_MANDYA_02",
  "verified_label": "Leaf Rust",
  "expert_notes": "Abaxial surface exhibits dense uredinia typical of Cerotelium fici. Leaf is unsafe for chawki larvae. Recommended 0.2% Carbendazim spray.",
  "status": "verified_by_expert"
}
```

---

## 4. Disputed Samples & Consensus Protocol

If an image displays overlapping or atypical symptoms (e.g., dual infection of Leaf Rust and Cercospora, or nutritional chlorosis mimicking early mildew):
1. **Initial Reviewer flags status as `disputed`**.
2. The sample is routed to a secondary independent pathologist.
3. If both experts concur on the primary pathogen, the diagnosis is confirmed.
4. If disagreement persists, the sample is archived into the **Agro-Informatics Edge Cases Corpus** and excluded from automated model retraining.

---

## 5. Farmer Notification & Safe Advisory Delivery

When a sample is verified by an extension officer:
1. The verification status updates in the farmer's history record.
2. The diagnosis reflects the expert-certified finding rather than heuristic model inferences.
3. Advisories delivered strictly follow Central Silk Board withholding periods:
   - *Healthy:* Safe for immediate feeding across all instars.
   - *Rust / Spot:* Spray recommended fungicide (0.2% Bavistin / Mancozeb); enforce mandatory 10–14 days withholding period.
   - *Tukra:* Do not feed infested leaves. Clip and burn affected apical shoots; spray 0.1% Dimethoate (Rogor) or release *Scymnus coccivora* predatory ladybird beetles.
