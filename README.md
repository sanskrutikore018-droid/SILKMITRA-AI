# SILKMITRA AI (सिल्कमित्र / ಸಿಲ್ಕ್ ಮಿತ್ರ)
> **"Your Intelligent Companion for Sericulture"**

SILKMITRA AI is a modern, AI-assisted sericulture application engineered to help silk farmers understand mulberry leaf conditions, obtain real-world climate insights, estimate fresh green cocoon yields, and receive explainable, step-by-step silkworm rearing recommendations.

---

## 🌟 Key Features

1. **Mulberry Leaf Visual Processing**
   - Drag-and-drop or device image upload supporting JPEG, PNG, and WebP (up to 5 MB).
   - Validates image magic bytes, dimensions, and channels using Pillow.
   - Computes genuine visual features: RGB channel statistics, HSV color space distribution, and the **Excess Green Index (ExG = 2G - R - B)** to measure chlorophyll-rich photosynthetic surface coverage.
   - Extracts dominant color hex palettes using unsupervised K-Means clustering.
   - **Scientific Honesty**: Clearly separates physical visual measurements from pathogen diagnosis. Displays an honest disclaimer: *"DEMO MODE — Basic image processing is available, but a validated disease-classification model is not connected."*

2. **Real-Time Climate Integration & Microclimate Advisory**
   - Supports GPS browser geolocation or manual selection of major Indian sericulture hubs (Ramanagara, Mysuru, Mandya, Chikkaballapura, Kolar, Baramati, Sangli, Salem, Anantapur, etc.).
   - Directly connects to **Open-Meteo Free Meteorological API** (no API key required) with optional OpenWeatherMap support.
   - Evaluates ambient temperature and relative humidity against Central Silk Board standards:
     - **Optimal Range**: 23°C – 28°C and 70% – 85% RH.
     - **Thermal / Humidity Alerts**: Provides actionable agronomic advice for cooling, tray spacing, or paraffin paper moisture retention.

3. **Machine Learning Cocoon Yield Estimation**
   - Trained on realistic sericulture benchmark records grounded in Central Silk Board (CSB) farm guidelines.
   - Evaluates baseline **Linear Regression** alongside **Random Forest Regressor** on a held-out 20% test split.
   - Reports genuine empirical metrics:
     - **Held-out MAE**: ~2.62 kg (Linear Regression) / 5.82 kg (Random Forest)
     - **Held-out R² Score**: >0.96
   - Outputs estimated fresh green cocoon production (kg) along with confidence intervals: `[Min - Max] kg`.
   - Labeled clearly with an honest academic notice: *"DEMO MODEL — This estimate uses sample data and has not been validated for real-world sericulture decisions."*

4. **Explainable Rearing Recommendation Engine**
   - Answers the primary farmer question: **"How Many Silkworms Should I Rear?"**
   - Calculates rearing capacity in **Disease-Free Layings (DFLs)** and approximate larvae population (~45,000 larvae per 100 DFLs).
   - Identifies the primary farm bottleneck (Mulberry Leaf Biomass vs Rearing Bed Space vs Thermal Stress).
   - Features a dedicated **"WHY THIS RECOMMENDATION?"** panel that lays out the exact arithmetic:
     - Leaf feed allowance (~11.5 kg fresh leaves per DFL across 5 instars).
     - Late-age tray floor space requirement (~4.5 sq ft per DFL in 5th instar).
     - Thermal stress reduction factor for temperatures exceeding 30°C.

5. **Multilingual Interface**
   - Instant language switching across **English**, **Hindi (हिन्दी)**, **Kannada (ಕನ್ನಡ)**, and **Marathi (मराठी)**.
   - Powered by a centralized translation dictionary covering navigation, hero section, form controls, and status notifications.

6. **Nature-Inspired Agricultural UI/UX**
   - Curated color scheme: Forest Green (`#174D35`), Leaf Green (`#75A96B`), Pale Green (`#F2F7EF`), Warm Cream (`#FAF8F0`), and Warning Amber (`#D99A32`).
   - Responsive design tested on desktop, tablet, and mobile viewpoints.
   - Beautiful inline SVG iconography with zero dependency on fragile external asset URLs.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js 16 (App Router), React 19, Vanilla CSS Design System, Responsive Grid |
| **Backend** | Python 3, FastAPI, Uvicorn, Pydantic v2, HTTPX, Requests |
| **Computer Vision** | Pillow, NumPy, Scikit-learn (K-Means Palette Extraction) |
| **Machine Learning** | Scikit-learn (Linear Regression & Random Forest Regressor), Joblib, Pandas |
| **Climate Service** | Open-Meteo Free API (Live Global Weather), Optional OpenWeatherMap |
| **Testing** | Pytest, FastAPI TestClient |

---

## 📁 Project Structure

```
SilkmitraAi/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                  # FastAPI application with CORS & endpoints
│   │   ├── config.py                # Pydantic configuration & env parsing
│   │   ├── schemas.py               # Request/Response models with strict typing
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── image_service.py     # Safe file decoding & MIME validation
│   │   │   ├── leaf_analysis.py     # ExG index, HSV, RGB & dominant colors
│   │   │   ├── climate_service.py   # Live weather sync & suitability checks
│   │   │   ├── yield_prediction.py  # Model inference & range estimation
│   │   │   └── recommendation.py    # DFL capacity & explainable reasoning
│   │   ├── ml/
│   │   │   ├── __init__.py
│   │   │   ├── train_yield_model.py # ML training script on held-out test data
│   │   │   ├── model_loader.py      # Safe model loading with cache
│   │   │   ├── yield_model.joblib   # Trained model artifact
│   │   │   └── yield_model_meta.json# Held-out evaluation metrics & metadata
│   │   └── data/
│   │       └── sample_yield_data.csv# Sericulture benchmark calibration dataset
│   ├── tests/
│   │   ├── test_health.py           # Health endpoint verification
│   │   ├── test_image_upload.py     # Valid/corrupt/oversized image tests
│   │   ├── test_yield_prediction.py # ML validation & range tests
│   │   ├── test_recommendations.py  # Agronomic bottleneck & DFL calculations
│   │   └── test_climate.py          # Weather retrieval & suitability logic
│   ├── requirements.txt             # Python backend dependencies
│   ├── .env.example                 # Backend environment variable template
│   └── .env                         # Local backend configuration
├── src/
│   ├── app/
│   │   ├── globals.css              # Sericulture design tokens & stylesheet
│   │   ├── layout.js                # Root layout & SEO meta tags
│   │   ├── page.js                  # Main interactive application page
│   │   └── icon.svg                 # Application brand icon
│   ├── components/
│   │   ├── Navbar.js                # Responsive navigation & language selector
│   │   ├── HeroSection.js           # Value proposition & sericulture artwork
│   │   ├── FeatureCards.js          # Core sericulture module cards
│   │   ├── HowItWorks.js            # 5-step horizontal/vertical workflow
│   │   ├── ImageUpload.js           # Drag-and-drop file upload with validation
│   │   ├── ImagePreview.js          # Image thumbnail, metadata & controls
│   │   ├── AnalysisResults.js       # Unified results dashboard
│   │   ├── ClimateCard.js           # Temperature, humidity & microclimate card
│   │   ├── YieldPrediction.js       # Cocoon harvest projection & test metrics
│   │   ├── RearingRecommendation.js # DFLs, larvae population & action card
│   │   ├── ExplanationPanel.js      # 'Why This Recommendation?' reasoning
│   │   └── Footer.js                # Technical architecture & disclaimer
│   └── lib/
│       ├── api.js                   # Centralized API fetch client with timeouts
│       └── translations.js          # Translation dictionaries (EN, HI, KN, MR)
├── .env.example                     # Frontend environment template
├── .env.local                       # Local frontend environment
├── .gitignore                       # Git exclusions for Node & Python
├── package.json                     # Next.js scripts and dependencies
└── README.md                        # Documentation
```

---

## ⚡ Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **Python**: v3.10.0 or higher
- **npm** or package manager

---

### Step 1: Backend Setup & Execution

1. Open a terminal in the project root:
   ```bash
   # Navigate to workspace root
   cd "SilkmitraAi"
   ```

2. Install Python dependencies:
   ```bash
   python -m pip install -r backend/requirements.txt
   ```

3. (Optional) Retrain or verify the Machine Learning yield model:
   ```bash
   python backend/app/ml/train_yield_model.py
   ```

4. Start the FastAPI backend server:
   ```bash
   python -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000 --reload
   ```

   - **Backend URL**: [http://127.0.0.1:8000](http://127.0.0.1:8000)
   - **Interactive Swagger Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
   - **Health Check**: [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health)

---

### Step 2: Frontend Setup & Execution

1. Open a second terminal window in the project root:
   ```bash
   cd "SilkmitraAi"
   ```

2. Install frontend dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   - **Local Application**: [http://localhost:3000](http://localhost:3000)

---

## 🧪 Automated Testing

### Backend Test Suite
The backend contains 16 automated test cases covering endpoints, edge cases, oversized uploads, corrupt files, and agronomic logic:

```bash
python -m pytest backend/tests -v
```

Expected output:
```
backend/tests/test_climate.py ...            [ 18%]
backend/tests/test_health.py .               [ 25%]
backend/tests/test_image_upload.py .....     [ 56%]
backend/tests/test_recommendations.py ....   [ 81%]
backend/tests/test_yield_prediction.py ...   [100%]
====================== 16 passed ======================
```

### Frontend Build Verification
Verify that the Next.js bundle compiles cleanly without JSX or syntax issues:

```bash
npm run build
```

---

## 🌐 API Reference

### 1. `GET /health`
Returns system status, service availability, and version metadata.

### 2. `POST /api/v1/leaf-analysis`
Accepts a multipart/form-data upload with a `file` field.
- **Validates**: File size (<= 5 MB), image header, format (JPEG, PNG, WebP).
- **Returns**: Dimensions, aspect ratio, RGB channel means & standard deviations, HSV center, Excess Green Index (ExG), green coverage ratio %, dominant color palette, and objective physical observations.

### 3. `GET /api/v1/climate`
Query parameters:
- `location` *(optional)*: Sericulture district name (e.g., `Ramanagara`, `Mysuru`, `Baramati`, `Salem`).
- `lat` / `lon` *(optional)*: Direct coordinates from browser GPS.
- **Returns**: Temperature, relative humidity, weather conditions, wind speed, precipitation, data source, and sericulture microclimate evaluation (`Optimal`, `Suboptimal`, or `Challenging`).

### 4. `POST /api/v1/yield-prediction`
JSON Payload:
```json
{
  "mulberry_leaf_quantity_kg": 1150.0,
  "rearing_space_sqft": 450.0,
  "silkworm_breed": "Crossbreed (PM x CSR2)",
  "temperature_c": 25.0,
  "humidity_pct": 75.0
}
```
- **Returns**: Projected fresh green cocoon yield in kilograms, uncertainty range `[Min - Max] kg`, model status, and empirical held-out evaluation metrics ($R^2$, MAE, RMSE).

### 5. `POST /api/v1/recommendations`
JSON Payload:
```json
{
  "mulberry_leaf_quantity_kg": 1150.0,
  "rearing_space_sqft": 450.0,
  "temperature_c": 25.0,
  "humidity_pct": 75.0
}
```
- **Returns**: Recommended Disease-Free Layings (DFLs), estimated larvae count (~45,000 per 100 DFLs), limiting bottleneck, and transparent arithmetic breakdown under `why_this_recommendation`.

---

## ⚠️ Scientific Integrity & Known Limitations

1. **Physical Observations vs Disease Classification**:
   The current image processing module measures chlorophyll reflectance and surface discoloration. It does **not** diagnose microscopic viral (Grasserie), bacterial (Flacherie), or fungal (Muscardine) pathogens. Pathogen diagnostics require certified laboratory testing or multi-class CNNs trained on certified sericulture datasets.
2. **Yield Estimation**:
   Yield predictions are derived from a demonstration regression model calibrated against Indian Central Silk Board benchmark guidelines. Unmodeled factors such as leaf moisture content, seasonal irrigation, and pathogen outbreaks will alter real-world cocoon weights.
3. **Weather Attributions**:
   Weather information is pulled live from Open-Meteo's meteorological network. If internet connectivity is interrupted, the interface displays an honest offline message rather than simulating fake observations.

---

## 🚀 Future Roadmap

- [ ] Mobile App packaging with offline PWA support for remote farm areas.
- [ ] Deep learning model (MobileNetV3) fine-tuned on Central Sericultural Research & Training Institute (CSRTI) mulberry disease image datasets.
- [ ] Automated leaf freshness moisture sensor integration via IoT microcontrollers.
- [ ] Mandi price tracker connecting directly to Indian National Silk Market live auction rates.

---

## 📜 License
Developed for educational, research, and sericulture community demonstration purposes. All rights reserved.
