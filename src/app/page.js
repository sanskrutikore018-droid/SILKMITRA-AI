'use client';
import { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SericultureChronicle from '../components/SericultureChronicle';
import HowItWorks from '../components/HowItWorks';
import ImageUpload from '../components/ImageUpload';
import ImagePreview from '../components/ImagePreview';
import ClimateCard from '../components/ClimateCard';
import YieldPrediction from '../components/YieldPrediction';
import YoloVisualization from '../components/YoloVisualization';
import FarmerDashboard from '../components/FarmerDashboard';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import {
  checkBackendHealth,
  uploadAndAnalyzeLeaf,
  fetchClimateData,
  fetchRearingCapacity
} from '../lib/api';

export default function Home() {
  const { lang, setLang, t, translateBackend } = useLanguage();

  // Backend connection status
  const [backendOnline, setBackendOnline] = useState(false);

  // Image Upload state
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileError, setFileError] = useState(null);

  // Farm Parameters Form State
  const [leafQuantityKg, setLeafQuantityKg] = useState(1100);
  const [rearingSpaceSqft, setRearingSpaceSqft] = useState(400);
  const [silkwormBreed, setSilkwormBreed] = useState('Crossbreed (PM x CSR2)');
  const [locationName, setLocationName] = useState('Ramanagara');
  const [gpsCoords, setGpsCoords] = useState(null);
  const [gpsStatus, setGpsStatus] = useState('');

  // Module Loading & Error States
  const [isAnalyzingLeaf, setIsAnalyzingLeaf] = useState(false);
  const [leafError, setLeafError] = useState(null);

  const [isLoadingClimate, setIsLoadingClimate] = useState(false);
  const [climateError, setClimateError] = useState(null);

  const [isPredictingYield, setIsPredictingYield] = useState(false);
  const [yieldError, setYieldError] = useState(null);

  const [isAnalyzingAll, setIsAnalyzingAll] = useState(false);

  // Synchronous re-entrancy guards prevent rapid double-clicks / duplicate concurrent calls
  const isAnalyzingLeafRef = useRef(false);
  const isFetchingClimateRef = useRef(false);
  const isPredictingRef = useRef(false);
  const isAnalyzingAllRef = useRef(false);

  // Result States
  const [leafResult, setLeafResult] = useState(null);
  const [climateResult, setClimateResult] = useState(null);
  const [yieldResult, setYieldResult] = useState(null);

  // Check backend health on mount and fetch initial climate for Ramanagara
  useEffect(() => {
    let isMounted = true;
    let pollInterval = null;
    const controller = new AbortController();

    const verifyHealth = async () => {
      try {
        const res = await checkBackendHealth();
        if (isMounted) {
          setBackendOnline(res.isOnline);
          if (res.isOnline) {
            fetchClimateData({ location: 'Ramanagara', signal: controller.signal })
              .then((data) => {
                if (isMounted) setClimateResult(data);
              })
              .catch(() => {});
            if (pollInterval) clearInterval(pollInterval);
          }
        }
      } catch {
        if (isMounted) setBackendOnline(false);
      }
    };

    verifyHealth();
    // If not online yet, retry every 4 seconds until connected
    pollInterval = setInterval(verifyHealth, 4000);

    return () => {
      isMounted = false;
      controller.abort();
      if (pollInterval) clearInterval(pollInterval);
    };
  }, []);

  // Handle Image Selection
  const handleImageSelected = (file, err) => {
    if (err) {
      setFileError(err);
      setSelectedFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      return;
    }
    setFileError(null);
    setSelectedFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const handleImageRemove = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setFileError(null);
    setLeafResult(null);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // Browser Geolocation
  const handleDetectGPS = () => {
    if (!navigator.geolocation) {
      setGpsStatus(t.climateSection?.gpsNotSupported || "Geolocation is not supported by your browser. Please select district manually.");
      return;
    }
    setGpsStatus(t.workspace?.detectingGps || "Detecting farm GPS coordinates...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        setGpsCoords({ lat, lon });
        setGpsStatus(`${t.climateSection?.gpsAcquired || "GPS Acquired:"} ${lat.toFixed(2)}°N, ${lon.toFixed(2)}°E`);
        // Refresh climate data with genuine coordinates
        handleFetchClimate({ coords: { lat, lon } });
      },
      (error) => {
        console.warn("GPS Permission or access error:", error);
        setGpsStatus(t.climateSection?.gpsError || "Location access was denied or timed out. Defaulting to selected district.");
        setGpsCoords(null);
      },
      { timeout: 7000 }
    );
  };

  // 1. Dedicated Leaf Analysis Action
  const handleAnalyzeLeafOnly = async () => {
    if (isAnalyzingLeafRef.current) return null;
    if (!selectedFile) {
      setLeafError(t.leafSection?.selectImageFirst || "Please select or drop a mulberry leaf image first.");
      return null;
    }
    isAnalyzingLeafRef.current = true;
    setIsAnalyzingLeaf(true);
    setLeafError(null);
    setLeafResult(null);
    try {
      const result = await uploadAndAnalyzeLeaf(selectedFile);
      setLeafResult(result);
      return result;
    } catch (err) {
      console.error("Leaf analysis error:", err);
      setLeafError(translateBackend(err.message) || t.leafSection?.analyzeFailed || "Failed to analyze leaf image.");
      return null;
    } finally {
      isAnalyzingLeafRef.current = false;
      setIsAnalyzingLeaf(false);
    }
  };

  // 2. Dedicated Climate Sync Action
  const handleFetchClimate = async ({ coords = null, locationOverride = null, clearGps = false } = {}) => {
    if (isFetchingClimateRef.current) return null;
    isFetchingClimateRef.current = true;
    setIsLoadingClimate(true);
    setClimateError(null);
    try {
      const targetLat = clearGps ? null : (coords?.lat ?? gpsCoords?.lat);
      const targetLon = clearGps ? null : (coords?.lon ?? gpsCoords?.lon);
      const result = await fetchClimateData({
        location: coords ? null : (locationOverride || locationName),
        lat: targetLat,
        lon: targetLon
      });
      setClimateResult(result);
      return result;
    } catch (err) {
      console.error("Climate retrieval error:", err);
      setClimateError(translateBackend(err.message) || t.climateSection?.fetchFailed || "Failed to retrieve climate data.");
      return null;
    } finally {
      isFetchingClimateRef.current = false;
      setIsLoadingClimate(false);
    }
  };

  // 3. Silkworm Rearing Capacity Prediction Action (Single Request, Single Source of Truth)
  const handlePredictYieldOnly = async ({ climateOverride = null, leafOverride = null } = {}) => {
    if (isPredictingRef.current) return;

    const qty = parseFloat(leafQuantityKg);
    const space = parseFloat(rearingSpaceSqft);

    // Clear stale prediction before validating or requesting
    setYieldResult(null);

    if (Number.isNaN(qty) || qty <= 0 || qty > 100000) {
      setYieldError(t.yieldSection?.invalidLeafQty || "Please enter a valid mulberry leaf quantity between 1 and 100,000 kg.");
      return;
    }
    if (Number.isNaN(space) || space <= 0 || space > 100000) {
      setYieldError(t.yieldSection?.invalidFloorSpace || "Please enter a valid rearing shed floor area between 1 and 100,000 sq ft.");
      return;
    }

    isPredictingRef.current = true;
    setIsPredictingYield(true);
    setYieldError(null);
    try {
      const activeClimate = climateOverride || climateResult;
      const activeLeaf = leafOverride || leafResult;
      const tempVal = activeClimate?.data?.temperature_c ?? 25.0;
      const humVal = activeClimate?.data?.relative_humidity_pct ?? 75.0;

      const capacityPayload = {
        mulberry_leaf_quantity_kg: qty,
        rearing_space_sqft: space,
        leaf_freshness_index: activeLeaf
          ? Math.min(1.0, activeLeaf.vegetation_indices.green_leaf_coverage_ratio / 100 + 0.1)
          : 0.88,
        temperature_c: tempVal,
        humidity_pct: humVal,
        silkworm_breed: silkwormBreed
      };

      const capacityRes = await fetchRearingCapacity(capacityPayload);
      setYieldResult(capacityRes);
    } catch (err) {
      console.error("Rearing capacity prediction error:", err);
      setYieldResult(null);
      setYieldError(translateBackend(err.message) || t.yieldSection?.predictFailed || "Failed to calculate silkworm rearing capacity.");
    } finally {
      isPredictingRef.current = false;
      setIsPredictingYield(false);
    }
  };

  // 4. Run Complete Integrated Pipeline
  const handleRunCompleteAnalysis = async () => {
    if (isAnalyzingAllRef.current || isPredictingRef.current) return;
    isAnalyzingAllRef.current = true;
    setIsAnalyzingAll(true);
    try {
      let freshLeaf = leafResult;
      if (selectedFile) {
        freshLeaf = await handleAnalyzeLeafOnly();
      }
      const freshClimate = await handleFetchClimate();
      await handlePredictYieldOnly({ climateOverride: freshClimate, leafOverride: freshLeaf });

      setTimeout(() => {
        document.getElementById('yield-prediction')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } catch (err) {
      console.error("Complete analysis error:", err);
    } finally {
      isAnalyzingAllRef.current = false;
      setIsAnalyzingAll(false);
    }
  };

  const sericultureDistricts = [
    { value: 'Ramanagara', label: 'Ramanagara (Karnataka — Silk City)' },
    { value: 'Mysuru', label: 'Mysuru (Karnataka)' },
    { value: 'Mandya', label: 'Mandya (Karnataka)' },
    { value: 'Chikkaballapura', label: 'Chikkaballapura (Karnataka)' },
    { value: 'Kolar', label: 'Kolar (Karnataka)' },
    { value: 'Bengaluru', label: 'Bengaluru Rural (Karnataka)' },
    { value: 'Baramati', label: 'Baramati (Maharashtra)' },
    { value: 'Sangli', label: 'Sangli (Maharashtra)' },
    { value: 'Pune', label: 'Pune (Maharashtra)' },
    { value: 'Anantapur', label: 'Anantapur (Andhra Pradesh)' },
    { value: 'Chittoor', label: 'Chittoor (Andhra Pradesh)' },
    { value: 'Salem', label: 'Salem (Tamil Nadu)' },
    { value: 'Erode', label: 'Erode (Tamil Nadu)' },
  ];

  return (
    <div style={{ backgroundColor: '#07170E', color: '#FAF8F0', minHeight: '100vh' }}>
      {/* 1. Floating Glass Navigation */}
      <Navbar lang={lang} setLang={setLang} t={t} backendStatus={backendOnline} />

      {/* 2. Living Mulberry Garden Hero Section */}
      <HeroSection t={t} backendStatus={backendOnline} />

      {/* Section 1: About SILKMITRA AI / Our Story */}
      <AboutSection t={t} />

      {/* Section 2: Vantara-Inspired Cinematic Sericulture Showcase (Journey from Leaf to Cocoon) */}
      <SericultureChronicle t={t} />

      {/* Backend Offline Notification Banner if applicable */}
      {!backendOnline && (
        <div className="container" style={{ paddingTop: '20px' }}>
          <div
            style={{
              backgroundColor: 'rgba(217, 154, 50, 0.15)',
              border: '1.5px solid rgba(217, 154, 50, 0.4)',
              borderRadius: 'var(--radius-md)',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              color: '#FFE29A',
              backdropFilter: 'blur(10px)'
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
              <strong style={{ color: '#FAF8F0' }}>{t.workspace?.fastApiConnecting || "FastAPI Backend Connecting:"} </strong>
              {t.workspace?.backendOffline || "Please ensure the FastAPI backend is running on port 8001."}
              {process.env.NODE_ENV !== 'production' && (
                <div style={{ fontSize: '0.8rem', marginTop: '4px', color: '#D4EDDA' }}>
                  Command: <code>python -m uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload</code>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          SECTION 3: INTELLIGENT SERICULTURE DECISION SUPPORT DASHBOARD
          ========================================================================= */}
      <section
        id="dashboard"
        className="section"
        style={{
          background: 'linear-gradient(180deg, #0D2818 0%, #07170E 100%)',
          position: 'relative',
          paddingTop: '40px'
        }}
      >
        <div className="container">
          <FarmerDashboard
            lang={lang}
            t={t}
            leafResult={leafResult}
            climateResult={climateResult}
            recommendationResult={null}
            yieldResult={yieldResult}
            farmParams={{
              leafQuantityKg,
              rearingSpaceSqft,
              silkwormBreed,
              locationName
            }}
            onRunAnalysis={handleRunCompleteAnalysis}
            isAnalyzing={isAnalyzingAll}
          />
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: INTERACTIVE LEAF ANALYSIS EXPERIENCE
          ========================================================================= */}
      <section
        id="leaf-analysis"
        className="section"
        style={{
          background: 'linear-gradient(180deg, #07170E 0%, #0D2818 100%)',
          position: 'relative'
        }}
      >
        <div className="container">
          <div className="botanical-divider">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            </svg>
          </div>

          <div className="section-header">
            <div
              className="badge"
              style={{
                marginBottom: '16px',
                background: 'rgba(23, 77, 53, 0.65)',
                border: '1px solid rgba(164, 212, 154, 0.35)',
                color: '#D4EDDA'
              }}
            >
              {t.leafSection?.badge || "SECTION 02 • MULBERRY LEAF ANALYSIS"}
            </div>
            <h2>{t.leafSection?.heading || "Let SILKMITRA Examine Your Mulberry Leaf"}</h2>
            <p>{t.leafSection?.supportingText || "Upload a clear image of a mulberry leaf to begin visual analysis."}</p>
          </div>

          {/* Master AI Pipeline Trigger */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '32px'
            }}
          >
            <button
              type="button"
              onClick={handleRunCompleteAnalysis}
              disabled={isAnalyzingAll}
              className="btn btn-primary"
              style={{
                padding: '14px 36px',
                borderRadius: 'var(--radius-full)',
                fontSize: '1rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 8px 24px rgba(47, 118, 81, 0.45), 0 0 20px rgba(139, 195, 74, 0.3)',
                cursor: isAnalyzingAll ? 'not-allowed' : 'pointer',
                opacity: isAnalyzingAll ? 0.75 : 1
              }}
            >
              {isAnalyzingAll ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  <span>{t.workspace?.analyzingButton || "Executing Complete AI Pipeline..."}</span>
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  <span>{t.workspace?.analyzeButton || "Run Complete AI Analysis"}</span>
                </>
              )}
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '30px',
              alignItems: 'start',
              marginBottom: '35px'
            }}
          >
            {/* Upload Area */}
            <div className="glass-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
                    border: '1px solid rgba(164, 212, 154, 0.3)',
                    color: '#8BC34A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: '#FAF8F0' }}>
                    {t.leafSection?.heading || "Mulberry Leaf Photograph"}
                  </h3>
                  <div style={{ fontSize: '0.78rem', color: '#A4D49A' }}>
                    {t.leafSection?.spectrumDesc || "Chlorophyll reflectance, HSV spectrum & discoloration index"}
                  </div>
                </div>
              </div>

              {!selectedFile ? (
                <ImageUpload
                  onImageSelected={handleImageSelected}
                  error={fileError}
                  t={t}
                />
              ) : (
                <ImagePreview
                  file={selectedFile}
                  previewUrl={previewUrl}
                  onRemove={handleImageRemove}
                  onReplace={(file, err) => handleImageSelected(file, err || null)}
                  t={t}
                />
              )}

              {/* Action Button: Analyze Leaf */}
              <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleAnalyzeLeafOnly}
                  disabled={isAnalyzingLeaf || !selectedFile}
                  className="btn btn-primary"
                  style={{
                    flex: 1,
                    padding: '14px 24px',
                    borderRadius: 'var(--radius-full)',
                    cursor: !selectedFile || isAnalyzingLeaf ? 'not-allowed' : 'pointer',
                    opacity: !selectedFile || isAnalyzingLeaf ? 0.6 : 1
                  }}
                >
                  {isAnalyzingLeaf ? (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}>
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      {t.leafSection?.extractingPigments || "Extracting Leaf Pigments..."}
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      {t.leafSection?.analyzeBtn || "Analyze Leaf Color & Health"}
                    </>
                  )}
                </button>
              </div>

              {leafError && (
                <div
                  role="alert"
                  style={{
                    marginTop: '12px',
                    padding: '10px 14px',
                    backgroundColor: 'rgba(217, 83, 79, 0.2)',
                    border: '1px solid rgba(217, 83, 79, 0.4)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFBABA',
                    fontSize: '0.84rem'
                  }}
                >
                  {leafError}
                </div>
              )}
            </div>

            {/* Leaf Analysis Live Results Card (if already analyzed) */}
            <div>
              {leafResult && leafResult.success ? (
                <>
                  {leafResult.yolo_detection && (
                    <YoloVisualization
                      imageSrc={previewUrl}
                      yoloDetection={leafResult.yolo_detection}
                      diseaseDiagnosis={leafResult.disease_diagnosis}
                      auxiliaryFeatures={leafResult.auxiliary_features}
                      t={t}
                      translateBackend={translateBackend}
                    />
                  )}
                  <div className="glass-panel" style={{ borderLeft: '4px solid #8BC34A' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '1.2rem', color: '#FAF8F0' }}>{t.leafSection?.visualFeaturesComputed || "Visual Features Computed"}</h3>
                    <span className="chip chip-success">{t.leafSection?.pillowCvChip || "Pillow & NumPy CV"}</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ background: 'rgba(7, 23, 14, 0.55)', padding: '14px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 700 }}>{t.leafSection?.greenCoverage || "GREEN COVERAGE"}</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#8BC34A' }}>
                        {leafResult.vegetation_indices.green_leaf_coverage_ratio}%
                      </div>
                    </div>
                    <div style={{ background: 'rgba(7, 23, 14, 0.55)', padding: '14px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 700 }}>{t.leafSection?.exgIndex || "EXG INDEX"}</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FAF8F0' }}>
                        {leafResult.vegetation_indices.excess_green_index > 0 ? `+${leafResult.vegetation_indices.excess_green_index}` : leafResult.vegetation_indices.excess_green_index}
                      </div>
                    </div>
                  </div>

                  {leafResult.dominant_colors && (
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '0.78rem', color: '#A4D49A', fontWeight: 700, marginBottom: '6px' }}>{t.leafSection?.dominantPigments || "Dominant Pigments:"}</div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {leafResult.dominant_colors.map((c, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px' }}>
                            <span style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: c.hex }} />
                            <span style={{ fontSize: '0.74rem', fontFamily: 'monospace' }}>{c.hex} ({c.percentage}%)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ fontSize: '0.82rem', color: '#D4EDDA', lineHeight: 1.5 }}>
                    <strong>{t.leafSection?.observationLabel || "Observation:"} </strong>
                    {translateBackend(leafResult.observations?.[0]) || (t.leafSection?.uniformChlorophyllDesc || "Uniform chlorophyll distribution across leaf blade.")}
                  </div>
                </div>
                </>
              ) : (
                <div
                  className="glass-panel"
                  style={{
                    border: '1.5px dashed rgba(164, 212, 154, 0.3)',
                    padding: '40px 24px',
                    textAlign: 'center',
                    color: '#A4D49A'
                  }}
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="1.8" style={{ margin: '0 auto 12px auto' }}>
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <h4 style={{ color: '#FAF8F0', marginBottom: '6px' }}>{t.leafSection?.awaitingImage || "Awaiting Leaf Image"}</h4>
                  <p style={{ fontSize: '0.86rem' }}>
                    {t.leafSection?.awaitingImageDesc || "Select an image on the left and click 'Analyze Leaf Color & Health' to compute chlorophyll indices."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: CLIMATE ANALYSIS EXPERIENCE
          ========================================================================= */}
      <section
        id="climate-analysis"
        className="section"
        style={{
          background: 'linear-gradient(180deg, #0D2818 0%, #07170E 100%)',
          position: 'relative'
        }}
      >
        <div className="container">
          <div className="botanical-divider">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
            </svg>
          </div>

          <div className="section-header">
            <div
              className="badge"
              style={{
                marginBottom: '16px',
                background: 'rgba(23, 77, 53, 0.65)',
                border: '1px solid rgba(164, 212, 154, 0.35)',
                color: '#D4EDDA'
              }}
            >
              {t.climateSection?.badge || "SECTION 03 • ENVIRONMENTAL CLIMATE ANALYSIS"}
            </div>
            <h2>{t.climateSection?.heading || "Environmental Climate Dashboard"}</h2>
            <p>{t.climateSection?.supportingText || "Live meteorological observations and microclimate suitability for sericulture."}</p>
          </div>

          {/* Location Selector Bar */}
          <div
            className="glass-panel"
            style={{
              padding: '20px 28px',
              marginBottom: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', flex: 1 }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FAF8F0' }}>
                {t.climateSection?.selectDistrict || "Select District / Station:"}
              </label>
              <select
                value={locationName}
                onChange={(e) => {
                  const newLoc = e.target.value;
                  setLocationName(newLoc);
                  setGpsCoords(null);
                  setGpsStatus('');
                  handleFetchClimate({ locationOverride: newLoc, clearGps: true });
                }}
                style={{
                  padding: '10px 18px',
                  borderRadius: 'var(--radius-full)',
                  border: '1.5px solid rgba(164, 212, 154, 0.4)',
                  backgroundColor: 'rgba(7, 23, 14, 0.85)',
                  color: '#FAF8F0',
                  fontSize: '0.92rem',
                  outline: 'none',
                  cursor: 'pointer',
                  maxWidth: '100%'
                }}
              >
                {sericultureDistricts.map((d) => (
                  <option key={d.value} value={d.value}>
                    {lang === 'en' ? d.label : translateBackend(d.value)}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleDetectGPS}
                className="btn btn-outline"
                style={{
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.86rem',
                  color: '#D4EDDA',
                  borderColor: 'rgba(164, 212, 154, 0.4)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  gap: '8px'
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2.5">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                {t.climateSection?.gpsButton || "Detect Farm GPS"}
              </button>
            </div>
          </div>

          {gpsStatus && (
            <div
              role="status"
              style={{
                marginBottom: '16px',
                padding: '10px 16px',
                backgroundColor: 'rgba(47, 118, 81, 0.25)',
                border: '1px solid rgba(164, 212, 154, 0.35)',
                borderRadius: 'var(--radius-sm)',
                color: '#D4EDDA',
                fontSize: '0.84rem'
              }}
            >
              {gpsStatus}
            </div>
          )}

          {climateError && (
            <div
              role="alert"
              style={{
                marginBottom: '16px',
                padding: '12px 16px',
                backgroundColor: 'rgba(217, 83, 79, 0.2)',
                border: '1px solid rgba(217, 83, 79, 0.4)',
                borderRadius: 'var(--radius-sm)',
                color: '#FFBABA',
                fontSize: '0.86rem'
              }}
            >
              {climateError}
            </div>
          )}

          {/* Genuine Climate Card Display */}
          <ClimateCard climateResult={climateResult} t={t} />
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: MULBERRY LEAF YIELD PREDICTION & REARING GUIDANCE
          ========================================================================= */}
      <section
        id="yield-prediction"
        className="section"
        style={{
          background: 'linear-gradient(180deg, #07170E 0%, #0D2818 100%)',
          position: 'relative'
        }}
      >
        <div className="container">
          <div className="botanical-divider">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="20" x2="12" y2="10" />
              <line x1="18" y1="20" x2="18" y2="4" />
              <line x1="6" y1="20" x2="6" y2="16" />
            </svg>
          </div>

          <div className="section-header">
            <div
              className="badge"
              style={{
                marginBottom: '16px',
                background: 'rgba(23, 77, 53, 0.65)',
                border: '1px solid rgba(164, 212, 154, 0.35)',
                color: '#D4EDDA'
              }}
            >
              {t.yieldSection?.badge || "SECTION 04 • SILKWORM REARING CAPACITY"}
            </div>
            <h2>{t.yieldSection?.heading || "How Many Silkworms Should I Rear?"}</h2>
            <p>{t.yieldSection?.supportingText || "Calculate the recommended silkworm population based on your available mulberry leaves, rearing floor space, and silkworm breed."}</p>
          </div>

          {/* Farm Inputs Panel for Yield Regression */}
          <div
            className="glass-panel"
            style={{
              padding: '32px',
              marginBottom: '35px'
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '24px',
                marginBottom: '26px'
              }}
            >
              {/* Leaf Biomass */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#FAF8F0' }}>
                  {t.yieldSection?.availableLeafLabel || "Available Mulberry Leaf (kg):"}
                </label>
                <input
                  type="number"
                  value={leafQuantityKg}
                  onChange={(e) => {
                    setLeafQuantityKg(e.target.value);
                    setYieldResult(null);
                    setYieldError(null);
                  }}
                  placeholder={t.yieldSection?.egLeafPlaceholder || "e.g. 1100"}
                  min="1"
                  max="100000"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(164, 212, 154, 0.35)',
                    backgroundColor: 'rgba(7, 23, 14, 0.75)',
                    color: '#FAF8F0',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    outline: 'none'
                  }}
                />
                <div style={{ fontSize: '0.76rem', color: '#A4D49A', marginTop: '4px' }}>
                  {t.yieldSection?.biomassHelp || "Total fresh mulberry leaf harvest available for 1 rearing cycle (1,100 kg reference baseline)."}
                </div>
              </div>

              {/* Bed Space */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#FAF8F0' }}>
                  {t.yieldSection?.floorSpaceLabel || "Rearing Shed Floor Area (sq ft):"}
                </label>
                <input
                  type="number"
                  value={rearingSpaceSqft}
                  onChange={(e) => {
                    setRearingSpaceSqft(e.target.value);
                    setYieldResult(null);
                    setYieldError(null);
                  }}
                  placeholder={t.yieldSection?.egSpacePlaceholder || "e.g. 400"}
                  min="1"
                  max="100000"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(164, 212, 154, 0.35)',
                    backgroundColor: 'rgba(7, 23, 14, 0.75)',
                    color: '#FAF8F0',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    outline: 'none'
                  }}
                />
                <div style={{ fontSize: '0.76rem', color: '#A4D49A', marginTop: '4px' }}>
                  {t.yieldSection?.floorSpaceHelp || "Total available rearing shed floor area in sq ft (400 sq ft reference baseline)."}
                </div>
              </div>

              {/* Silkworm Breed */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#FAF8F0' }}>
                  {t.yieldSection?.breedLabel || "Silkworm Breed:"}
                </label>
                <select
                  value={silkwormBreed}
                  onChange={(e) => {
                    setSilkwormBreed(e.target.value);
                    setYieldResult(null);
                    setYieldError(null);
                  }}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(164, 212, 154, 0.35)',
                    backgroundColor: 'rgba(7, 23, 14, 0.85)',
                    color: '#FAF8F0',
                    fontSize: '0.94rem',
                    fontFamily: 'inherit',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Crossbreed (PM x CSR2)">{t.yieldSection?.breedCrossbreed || "Crossbreed (PM x CSR2) — Hardy & Popular"}</option>
                  <option value="Bivoltine (FC1 x FC2)">{t.yieldSection?.breedBivoltine || "Bivoltine (FC1 x FC2) — High Grade Silk"}</option>
                  <option value="Bivoltine Double Hybrid (CSR2 x CSR4)">{t.yieldSection?.breedCsr || "Bivoltine Double Hybrid (CSR2 x CSR4)"}</option>
                </select>
                <div style={{ fontSize: '0.76rem', color: '#A4D49A', marginTop: '4px' }}>
                  {t.yieldSection?.breedHelp || "Stored for record context; breed selection does not alter this active capacity formula."}
                </div>
              </div>
            </div>

            {/* Trigger Button: Predict Silkworm Rearing Capacity */}
            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                onClick={() => handlePredictYieldOnly()}
                disabled={isPredictingYield}
                className="btn btn-primary"
                style={{
                  padding: '16px 42px',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full)',
                  boxShadow: '0 8px 30px rgba(47, 118, 81, 0.55), 0 0 20px rgba(139, 195, 74, 0.4)',
                  cursor: isPredictingYield ? 'not-allowed' : 'pointer',
                  opacity: isPredictingYield ? 0.75 : 1
                }}
              >
                {isPredictingYield ? (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}>
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    {t.yieldSection?.executingRegression || "Calculating Resource Capacity..."}
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    {t.yieldSection?.calculateBtn || "Predict Silkworm Rearing Capacity"}
                  </>
                )}
              </button>

              {yieldError && (
                <div
                  role="alert"
                  style={{
                    maxWidth: '560px',
                    margin: '16px auto 0 auto',
                    padding: '12px 18px',
                    backgroundColor: 'rgba(217, 83, 79, 0.2)',
                    border: '1px solid rgba(217, 83, 79, 0.4)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFBABA',
                    fontSize: '0.86rem'
                  }}
                >
                  {yieldError}
                </div>
              )}
            </div>
          </div>

          {/* Single Source of Truth Rearing Capacity Display (No Duplicate Cards) */}
          <YieldPrediction yieldResult={yieldResult} t={t} />
        </div>
      </section>

      {/* 8. How It Works Section */}
      <HowItWorks t={t} />

      {/* 9. Footer & About Section */}
      <Footer t={t} />

      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
