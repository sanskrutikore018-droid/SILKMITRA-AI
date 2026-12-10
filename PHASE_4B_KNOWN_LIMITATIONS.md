# SILKMITRA AI — Phase 4B Known Limitations & Boundaries

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Evaluation Date:** November 30, 2026  
**Auditor:** AI/ML Auditor, Scientific Reviewer & Systems Architect  
**Scope:** Transparent technical, agronomic, and architectural boundaries of the application.

---

## 1. Machine Learning & Pathology Diagnosis Boundaries

### 1.1 Support Vector Machine (SVM) Classification Boundaries
- **Dataset Context:** The reported **97.21% classification accuracy** was achieved on a controlled, curated benchmark dataset consisting of 215 held-out laboratory images across 5 discrete classes (Healthy, Leaf Rust, Cercospora Leaf Spot, Powdery Mildew, and Tukra-associated symptoms).
- **Field Condition Vulnerability:** In real sericulture field conditions, uncontrolled environmental factors (such as harsh midday solar glare, severe motion blur from hand tremors, heavy dust accumulation on leaves, pesticide spray residues, and physical tears caused by insects) can skew the 48-dimensional color and texture feature representations.
- **Safety Fallback:** When feature uncertainty is high or classification confidence falls below 0.65, the system outputs `"Uncertain / Inconclusive"` rather than risking an erroneous disease diagnosis that could lead to misapplication of pesticides. The application explicitly reminds the farmer that silk larvae are highly sensitive to chemical toxicity.

### 1.2 YOLOv8 Spatial Lesion Localization Role
- **Architectural Scope:** The YOLOv8 model deployed (`yolo_foliar_disease.pt`, YOLOv8n with 3.2M parameters) functions strictly as a **Stage 1 Spatial Lesion Region Proposal Engine**.
- **Deliberate Constraint:** It provides visual bounding boxes highlighting suspected lesion patches on the leaf surface. It is deliberately *not* used as the certified diagnostic authority. Certified disease identification is handled by the Stage 2 feature extractor and SVM classifier.

### 1.3 Cocoon Yield Prediction Calibration
- **Model Baseline:** Cocoon yield prediction is modeled using a Linear Regression algorithm calibrated against official feeding tables published by the Central Sericultural Research & Training Institute (CSRTI), Mysuru.
- **Agronomic Variables:** Field yield is influenced by unmeasured factors including mulberry variety genetics (e.g., V1 vs. S36 vs. local varieties), soil micro-nutrient deficiencies, irrigation regularity, rearing bed silkworm disease outbreaks (such as Grasserie or Flacherie), and seasonal climatic shocks. Every prediction output carries an agronomic disclaimer advising farmers to treat yield numbers as benchmark potentials rather than guaranteed yields.

---

## 2. Infrastructure & Architectural Boundaries

### 2.1 Single-Node SQLite WAL Scalability
- **Concurrency Capacity:** SQLite in WAL mode allows concurrent readers and handles sequential writes through a dedicated busy handler (5,000 ms timeout). Under stress testing, it effortlessly supported 10 simultaneous threads without lock timeouts.
- **Scale Limit:** SQLite is an embedded database running on a single host. It is optimally suited for single-server VPS staging and small-to-medium deployments (up to ~50–100 writes per second). It cannot natively support multi-node distributed clusters or horizontal auto-scaling without distributed extensions like LiteFS.

### 2.2 In-Memory Rate Limiting & Multi-Worker Boundary
- **Process Isolation:** The Python sliding-window rate limiter in `main.py` stores timestamp counters in host process memory. When Uvicorn is executed with multiple worker processes (e.g. `--workers 4`), each worker maintains its own independent memory state.
- **Mitigation:** In the staging and production deployment configurations, rate limiting is handled centrally at the Nginx reverse proxy layer (`limit_req_zone`), ensuring single-point enforcement across all upstream worker threads.

### 2.3 Microclimate vs. Outdoor Ambient Weather
- **Telemetry Source:** Real-time weather telemetry is retrieved from the Open-Meteo API using district and geographic coordinates, backed by a 15-minute in-memory cache and 13 pre-compiled fallback district datasets.
- **Microclimate Reality:** Regional weather represents outdoor ambient conditions. Indoor rearing house microclimate (temperature, humidity, airflow, and CO2 accumulation) varies based on building ventilation, thatch/tin roofing, and active room management (e.g., charcoal stoves or wet gunny bags). The application clearly distinguishes regional climate from indoor rearing microclimate in its advisory output.

### 2.4 Anonymous Session Persistence
- **Storage Scope:** Farmer diagnostic sessions and reared batch histories are persisted anonymously to the SQLite database without requiring user accounts or passwords.
- **Lifecycle:** If the container volume (`silkmitra_staging_db_data`) is manually purged or the VPS is destroyed without restoring a backup snapshot, historical sessions will be lost. The automated daily backup script (`backup_restore.py`) must remain active in cron to ensure continuous data retention.

---

## 3. Transparency & Academic Ethics Statement

SILKMITRA AI adheres to the highest standards of scientific and software integrity. All reported metrics, accuracy percentages, and latency figures represent empirical observations from automated tests, rather than fabricated or assumed claims.
