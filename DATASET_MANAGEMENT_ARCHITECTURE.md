# SILKMITRA AI — DATASET MANAGEMENT ARCHITECTURE
## Data Engineering, Storage Topology, Ingestion Pipeline & Governance for Agro-Informatics

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Document Type:** Technical Architecture, Data Governance & Security Specification  
**Author Roles:** Principal Data Architect, Machine Learning Engineer, Security Lead  
**Date:** November 27, 2026  

---

## 1. System Overview & Architecture

The SILKMITRA AI Dataset Management Architecture establishes a secure, privacy-preserving, and version-controlled data engineering pipeline. It guarantees that real-world agricultural photographs submitted by farmers, researchers, and extension officers are safely ingested, scrubbed of sensitive metadata, organized into gold-standard partitions, and gated behind verified pathologist review before entering model training pipelines.

```mermaid
flowchart TD
    subgraph Capture ["Field Ingestion Tier"]
        FarmerApp["Farmer Mobile Client (Next.js)"]
        SurveyApp["Extension Officer Field Survey"]
    end

    subgraph Gateway ["API & Sanitization Tier"]
        API["POST /api/v1/farmer/collect-sample"]
        SizeGate["5MB Payload Size Gate"]
        FormatGate["PIL In-Memory Stream Decoder"]
        ExifScrub["EXIF GPS & Hardware Stripper"]
        Hasher["SHA-256 Cryptographic Hash Check"]
    end

    subgraph StorageTier ["Storage & Manifest Tier"]
        ImgStore["Images Directory (images/SMPL_*.jpg)"]
        Manifest["Collection Manifest (manifest.json)"]
    end

    subgraph VerificationTier ["Expert Review & Governance"]
        ReviewQueue["GET /api/v1/expert/samples?status=pending_review"]
        Pathologist["Certified Sericulture Pathologist Review"]
        CertifyAPI["POST /api/v1/expert/verify-sample"]
    end

    subgraph GoldDataset ["Validated Training Corpora"]
        GoldManifest["Gold-Standard Partition (v1.1)"]
        MLTrain["Experimental Retraining Pipeline"]
    end

    Capture --> API
    API --> SizeGate --> FormatGate --> ExifScrub --> Hasher
    Hasher --> ImgStore
    Hasher --> Manifest
    Manifest --> ReviewQueue
    ReviewQueue --> Pathologist
    Pathologist --> CertifyAPI
    CertifyAPI --> Manifest
    Manifest -->|Status: verified_by_expert| GoldManifest
    GoldManifest --> MLTrain
```

---

## 2. Ingestion Pipeline & Privacy Sanitization

### 2.1 API Ingestion Gate
- **Endpoint:** `POST /api/v1/farmer/collect-sample` (Implemented in `backend/app/main.py`)
- **Transport Security:** HTTPS/TLS encrypted multipart form-data.
- **Payload Ceiling:** Hard limit of 5,242,880 bytes (5 MB). Payloads exceeding this limit are aborted immediately with HTTP 413.

### 2.2 EXIF GPS Stripping & Memory Safety
Rural smartphone photographs often embed precise geographic coordinates (latitude, longitude, altitude) and camera serial numbers within EXIF tags.
To preserve farmer privacy:
1. The uploaded file is read directly into memory as a `bytes` buffer using `io.BytesIO`.
2. `PIL.Image.open()` verifies raster integrity.
3. A clean `PIL.Image` is reconstructed using raw pixel data, discarding the entire EXIF metadata dictionary:
   ```python
   with Image.open(io.BytesIO(image_bytes)) as img:
       clean_img = Image.new(img.mode, img.size)
       clean_img.putdata(list(img.getdata()))
       clean_img.convert("RGB").save(target_path, format="JPEG", quality=90)
   ```
4. The saved JPEG contains **zero GPS coordinates, zero device serial numbers, and zero timestamp metadata**.

### 2.3 Spatial Aggregation (District-Level Governance)
- Location is strictly recorded as `district` (e.g., "Mandya", "Ramanagara", "Pune", "Chamarajanagar").
- No village names, farm boundaries, survey numbers, or house numbers are accepted or stored.

---

## 3. Storage Hierarchy & Manifest Schema

### 3.1 Directory Topology
```
backend/app/data/
├── sample_yield_data.csv          [80-record synthetic benchmark baseline]
└── collected_samples/
    ├── manifest.json              [JSON registry tracking all collected samples]
    └── images/
        ├── SMPL_7a8b9c1d2e.jpg    [EXIF-scrubbed JPEG image]
        ├── SMPL_f4e3d2c1b0.jpg
        └── ...
```

### 3.2 Manifest Schema (`manifest.json`)
Every record adheres strictly to the Pydantic `CollectedSampleRecord` specification:

```json
{
  "sample_id": "SMPL_8f3a1c9e2b",
  "filename": "SMPL_8f3a1c9e2b.jpg",
  "farmer_reported_label": "Leaf Rust",
  "mulberry_variety": "V1",
  "district": "Mandya",
  "collection_date": "2026-11-27",
  "weather_condition": "Sunny, 26°C",
  "image_source": "Farmer Mobile Camera",
  "consent_given": true,
  "expert_verification_status": "pending_review",
  "verified_label": null,
  "expert_id": null,
  "expert_notes": null,
  "verification_date": null
}
```

---

## 4. Cryptographic Deduplication & Leakage Prevention

To prevent identical or burst-captured images from contaminating training/testing splits:
1. Every newly ingested image is hashed via SHA-256.
2. If an identical hash already exists in `manifest.json`, the duplicate upload is flagged with `duplicate_of: <sample_id>`.
3. Model training manifests automatically filter duplicate hashes using stratified sampling based strictly on unique image identities.

---

## 5. Dataset Release Lifecycle & Versioning

```mermaid
stateDiagram-v2
    [*] --> Ingested: Farmer Upload (SMPL_*)
    Ingested --> PendingReview: Stored in manifest.json (status: pending_review)
    PendingReview --> Verified: Pathologist Confirms Diagnosis (status: verified_by_expert)
    PendingReview --> Rejected: Low Quality / Non-Mulberry / Corrupted (status: rejected)
    PendingReview --> Disputed: Conflicting Symptoms (status: disputed)
    
    Verified --> GoldDataset_v1_1: Export to Curated Training Corpus
    Rejected --> Quarantine: Excluded from ML Datasets
    Disputed --> SecondaryReview: CSRTI Senior Pathologist Escalation
```

### Dataset Release Milestones:
* **Dataset v1.0 (Baseline):** 1,074 unique BSDB Rajshahi images (3 classes: Healthy, Leaf Rust, Leaf Spot). Current production baseline.
* **Dataset v1.1 (Target - Q1 2027):** Baseline v1.0 $+$ 300 expert-verified field images from Mandya and Ramanagara, introducing verified Tukra symptoms and Powdery Mildew.
* **Dataset v2.0 (Target - Q3 2027):** 2,500+ verified multi-variety images across Karnataka and Maharashtra with synchronized Open-Meteo weather logs and bounding-box lesion annotations.

---

## 6. Ethical Compliance, Licensing & Farmer Consent

1. **Non-Commercial Agricultural Research License:** All collected data is licensed under **Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)**.
2. **Informed Consent Notice:** Before uploading, the user interface presents an affirmative consent confirmation:
   *"By submitting this photograph, you consent to its non-commercial use by agricultural scientists to improve silkworm disease diagnostics. No personal or location information beyond your district is collected."*
3. **Right to Withdrawal:** A farmer may request sample removal by quoting their anonymized `sample_id` displayed in their local history.
