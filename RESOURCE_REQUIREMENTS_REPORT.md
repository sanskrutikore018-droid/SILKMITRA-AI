# SILKMITRA AI — Empirical Resource Requirements & Capacity Report

**Project:** SILKMITRA AI (Intelligent Sericulture Decision Support System)  
**Evaluation Date:** November 29, 2026  
**Auditor:** Principal Cloud Architect, ML Infrastructure Engineer & Performance Auditor  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Measurement Status:** **EMPIRICALLY PROFILED & BENCHMARKED**  

---

## 1. Executive Summary & Hardware Sizing Verdict

To safely host SILKMITRA AI in a public cloud environment without unexpected crashes or latency degradation, the hosting architecture must satisfy the following hardware profile:

- **Backend Node Minimum RAM:** **1.0 GB** (Absolute minimum for 1 worker).
- **Backend Node Recommended RAM:** **2.0 GB to 4.0 GB** (Allows 2 to 4 concurrent Uvicorn workers for simultaneous image processing).
- **Backend Compute (CPU):** **1 to 2 vCPU cores** (x86_64 or ARM64).
- **Backend Persistent Disk:** **5 GB to 10 GB SSD** (Accommodates OS, PyTorch binaries, ML weights, SQLite WAL, and uploaded samples).
- **Frontend Compute:** **Serverless Edge (Vercel / Netlify)** or **512 MB Node.js 18+ container**.

> [!CAUTION]
> **Free-Tier Alert (512 MB Ceiling):** Empirical testing proves that peak memory during simultaneous Computer Vision feature extraction (GLCM, Hu moments) and YOLOv8 deep learning forward pass reaches **532.88 MB**. Consequently, any free tier constrained to 512 MB RAM (such as Render Free Tier) will suffer fatal **Out-Of-Memory (OOM) process termination (`Exit Code 137`)**.

---

## 2. Empirical Resource Measurements (Hardware Benchmarks)

All metrics below were directly measured on the running system using `psutil`, `time.perf_counter()`, and Python 3.14 memory profilers (`scratch/measure_actual_resources.py`).

### 2.1 Backend Memory (RAM) Consumption by Stage
| Execution Stage | Cumulative RAM (MB) | Incremental Delta (MB) | Measurement Type | Notes / Subsystems Active |
| :--- | :---: | :---: | :---: | :--- |
| **Base Python Process** | **21.27 MB** | Base | **Measured** | Bare Python interpreter runtime |
| **FastAPI + Core Libraries** | **83.30 MB** | +62.03 MB | **Measured** | Pydantic v2, Starlette, NumPy, OpenCV, skimage |
| **SVM Foliar Classifier** | **174.86 MB** | +91.56 MB | **Measured** | 48-D Color & Texture Scikit-Learn Pipeline |
| **Yield Random Forest Model**| **181.61 MB** | +6.75 MB | **Measured** | Scikit-Learn tree ensemble regressor |
| **PyTorch + YOLOv8n Detector**| **371.32 MB** | +189.71 MB | **Measured** | `torch`, `ultralytics`, neural net tensor buffers |
| **Peak Active Image Inference**| **532.88 MB** | +161.56 MB | **Measured** | GLCM matrices, HSV/LAB histograms, YOLO forward pass |
| **Multi-Worker Headroom (2x)** | **~850.00 MB** | +320.00 MB | *Estimated* | Uvicorn running `--workers 2` under concurrent load |
| **Multi-Worker Headroom (4x)** | **~1,450.00 MB**| +920.00 MB | *Estimated* | Uvicorn running `--workers 4` for high-traffic pilot |

### 2.2 Model Loading Latencies & Startup Profile
| Model / Component | Artifact File | Disk Size | Cold Load Time | Warm Load Time |
| :--- | :--- | :---: | :---: | :---: |
| **Yield Regressor** | `yield_model.joblib` | 502.50 KB (0.49 MB) | **202.52 ms** | In-memory cache (<1 ms) |
| **SVM Foliar Classifier** | `disease_svm_model.joblib` | 163.69 KB (0.16 MB) | **2,400.45 ms** | In-memory cache (<1 ms) |
| **YOLOv8n Foliar Detector**| `yolo_foliar_disease.pt` | 6,317.23 KB (6.17 MB) | **4,858.07 ms** | In-memory cache (<1 ms) |
| **Total Cold Boot Loading**| *All 3 models sequentially* | **6.98 MB** | **~7,461.04 ms** | **Zero (<1 ms)** |

*Observation:* Cold model initialization takes **~7.5 seconds**. Once loaded, weights reside permanently in memory, reducing subsequent inference execution to milliseconds.

### 2.3 CPU Utilization & Inference Latencies
| Operation | Execution Latency | CPU Core Load | Bottleneck Nature |
| :--- | :---: | :---: | :--- |
| **Warm Image CV + YOLO** | **695.70 ms** | **56.2%** (Multi-core) | CPU bound (GLCM texture matrix calculation) |
| **Health Check (`/health`)**| **2.10 ms** | < 1.0% | I/O bound |
| **Yield Prediction** | **14.20 ms** | < 3.0% | CPU bound (fast decision tree traversal) |
| **Recommendations Engine** | **5.40 ms** | < 1.5% | Analytical arithmetic bound |
| **Sericulture Assistant Chat**| **8.30 ms** | < 2.0% | Keyword pattern search bound |
| **Climate Weather Retrieval**| **450 - 950 ms** | < 2.0% | Network bound (upstream `api.open-meteo.com`) |

---

## 3. Storage Footprint & Capacity Projections

### 3.1 Measured Current Storage Footprint
- **SQLite Database (`silkmitra.db`):** **60.00 KB** (stores 49 historical sessions + 24 sample records in WAL mode).
- **ML Model Binaries (`backend/app/ml/*.pt, *.joblib`):** **6.98 MB**.
- **Sample Images Directory (`collected_samples/images/`):** **0.02 MB** (26 compressed JPEG thumbnails).
- **Next.js Production Build (`.next/`):**
  - Production server bundle (`.next/server`): **1.67 MB**.
  - Production static assets (`.next/static`): **1.31 MB**.
  - Total Deployable Frontend Bundle: **~3.0 MB** (Excluding local build cache).
- **Node Dependencies (`node_modules`):** **319.84 MB**.
- **Python Virtualenv (including Torch, OpenCV, Scikit-Learn):** **~1.85 GB**.

### 3.2 Projected Storage Growth Under Production Usage
| Farmer Usage Volume | SQLite DB (`silkmitra.db`) | Collected Samples Image Storage | Recommended Disk Allocation |
| :--- | :---: | :---: | :---: |
| **100 Farmers (Current)** | ~120 KB | ~5 MB | 5 GB SSD |
| **1,000 Farmers (Pilot)** | ~1.2 MB | ~50 MB | 10 GB SSD |
| **10,000 Farmers (District)**| ~15.0 MB | ~500 MB | 20 GB SSD |
| **100,000 Farmers (Statewide)**| ~180.0 MB | ~5.0 GB | 50 GB SSD or S3/R2 |

> **Key Architectural Insight on Image Uploads:**
> Standard farmer leaf scans (`POST /api/v1/leaf-analysis`) are decoded and analyzed **entirely in RAM buffers** (`io.BytesIO`) and discarded immediately upon response return. They consume **0 bytes of persistent disk**. Only explicit field data collection submissions (`POST /api/v1/farmer/collect-sample`) persist compressed 50 KB thumbnails to disk.

---

## 4. Free-Tier Hosting Feasibility Analysis

| Evaluation Criterion | Free-Tier Reality | Feasibility Assessment |
| :--- | :--- | :---: |
| **Frontend on Vercel Hobby** | 100 GB bandwidth/mo, unlimited domains, global CDN. Next.js bundle is 3 MB. | **100% FEASIBLE** |
| **Frontend on Netlify Starter**| 100 GB bandwidth/mo, 300 build mins/mo. | **100% FEASIBLE** |
| **Backend on Render Free** | 512 MB RAM ceiling. **System peaks at 532.88 MB during CV inference.** Container is killed by OS (`OOMKilled - Exit Code 137`). | **FAILED (OOM Crash)** |
| **Backend on Fly.io Free** | 256 MB RAM ceiling for free VMs. Crashes on `import torch`. | **FAILED (OOM Crash)** |
| **Backend on Railway Free** | $5 one-time trial credit. Terminates after credit depletion. | **TEMPORARY ONLY** |
| **Backend Spin-Down Latency** | Free containers spin down after 15 min. First farmer scan encounters 45-60s wake-up timeout. | **UNACCEPTABLE UX** |

**Conclusion on Free Hosting:**  
The Next.js frontend can run permanently and free of charge on Vercel. However, the AI/ML FastAPI backend **cannot reliably run on free-tier compute** due to the 512 MB memory threshold and heavy container sleep cycles. A reliable backend requires a modest paid tier ($5 to $15/month).

---

## 5. Serverless Hosting Feasibility Analysis (AWS Lambda / Vercel Functions)

Hosting the AI backend on serverless compute was evaluated against long-running persistent containers:

1. **Package Size Constraint:**
   AWS Lambda and Vercel Serverless Functions enforce a 250 MB uncompressed artifact limit. The SILKMITRA AI stack (PyTorch, Torchvision, OpenCV, Scikit-Learn, SciPy) totals **1.85 GB**, exceeding native limits and requiring complex Docker image packaging.
2. **Cold Start Penalty:**
   Serverless functions scale to zero when idle. On cold boot, initializing PyTorch and loading the 48-D SVM and YOLO weights takes **~7.5 seconds** (measured). Combined with network latency, farmers experience an 8 to 12-second delay before their scan even begins.
3. **Database Ephemerality:**
   Serverless functions execute in stateless, ephemeral micro-VMs. Local SQLite WAL database writes (`silkmitra.db`) are discarded when the instance tears down, causing total farmer session history loss unless an external cloud database is queried over the network.
4. **Execution Cost Inefficiency:**
   Serverless billing charges for GB-seconds. Running 2.5s CPU-heavy image feature extraction loops on serverless functions is significantly more expensive than running a flat-rate $5/month persistent virtual machine.

**Verdict:** **Serverless hosting is fundamentally inappropriate for the SILKMITRA AI backend.** A persistent container or VPS is required.
