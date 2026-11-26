'use client';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SericultureChronicle from '../components/SericultureChronicle';
import HowItWorks from '../components/HowItWorks';
import ImageUpload from '../components/ImageUpload';
import ImagePreview from '../components/ImagePreview';
import ClimateCard from '../components/ClimateCard';
import YieldPrediction from '../components/YieldPrediction';
import RearingRecommendation from '../components/RearingRecommendation';
import ExplanationPanel from '../components/ExplanationPanel';
import YoloVisualization from '../components/YoloVisualization';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import {
  checkBackendHealth,
  uploadAndAnalyzeLeaf,
  fetchClimateData,
  fetchYieldPrediction,
  fetchRecommendations,
  getApiBaseUrl
} from '../lib/api';

export default function Home() {
  const { lang, setLang, t, translateBackend } = useLanguage();

  // Backend connection status
  const [backendOnline, setBackendOnline] = useState(false);
  const [activePort, setActivePort] = useState('8001');

  // Image Upload state
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileError, setFileError] = useState(null);

  // Farm Parameters Form State
  const [leafQuantityKg, setLeafQuantityKg] = useState(1150);
  const [rearingSpaceSqft, setRearingSpaceSqft] = useState(450);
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

  // Result States
  const [leafResult, setLeafResult] = useState(null);
  const [climateResult, setClimateResult] = useState(null);
  const [yieldResult, setYieldResult] = useState(null);
  const [recommendationResult, setRecommendationResult] = useState(null);

  // Check backend health on mount and fetch initial climate for Ramanagara
  useEffect(() => {
    let isMounted = true;
    let pollInterval = null;

    const verifyHealth = async () => {
      try {
        const res = await checkBackendHealth();
        if (isMounted) {
          setBackendOnline(res.isOnline);
          if (res.port) setActivePort(res.port);
          if (res.isOnline) {
            fetchClimateData({ location: 'Ramanagara' })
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
        handleFetchClimate({ lat, lon });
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
    if (!selectedFile) {
      setLeafError("Please select or drop a mulberry leaf image first.");
      return;
    }
    setIsAnalyzingLeaf(true);
    setLeafError(null);
    try {
      const result = await uploadAndAnalyzeLeaf(selectedFile);
      setLeafResult(result);
    } catch (err) {
      console.error("Leaf analysis error:", err);
      setLeafError(err.message || "Failed to analyze leaf image.");
    } finally {
      setIsAnalyzingLeaf(false);
    }
  };

  // 2. Dedicated Climate Sync Action
  const handleFetchClimate = async (coords = null) => {
    setIsLoadingClimate(true);
    setClimateError(null);
    try {
      const result = await fetchClimateData({
        location: coords ? null : locationName,
        lat: coords?.lat ?? gpsCoords?.lat,
        lon: coords?.lon ?? gpsCoords?.lon
      });
      setClimateResult(result);
    } catch (err) {
      console.error("Climate retrieval error:", err);
      setClimateError(err.message || "Failed to retrieve climate data.");
    } finally {
      setIsLoadingClimate(false);
    }
  };

  // 3. Dedicated Yield Prediction & Rearing Guidance Action
  const handlePredictYieldOnly = async () => {
    setIsPredictingYield(true);
    setYieldError(null);
    try {
      const tempVal = climateResult?.data?.temperature_c ?? 25.0;
      const humVal = climateResult?.data?.relative_humidity_pct ?? 75.0;

      const yieldPayload = {
        mulberry_leaf_quantity_kg: parseFloat(leafQuantityKg) || 1000.0,
        rearing_space_sqft: rearingSpaceSqft ? parseFloat(rearingSpaceSqft) : null,
        leaf_freshness_index: leafResult
          ? Math.min(1.0, leafResult.vegetation_indices.green_leaf_coverage_ratio / 100 + 0.1)
          : 0.88,
        temperature_c: tempVal,
        humidity_pct: humVal,
        silkworm_breed: silkwormBreed
      };
      const yieldRes = await fetchYieldPrediction(yieldPayload);
      setYieldResult(yieldRes);

      // Recommendations
      const recomPayload = {
        mulberry_leaf_quantity_kg: parseFloat(leafQuantityKg) || null,
        rearing_space_sqft: rearingSpaceSqft ? parseFloat(rearingSpaceSqft) : null,
        temperature_c: tempVal,
        humidity_pct: humVal,
        leaf_coverage_ratio: leafResult?.vegetation_indices?.green_leaf_coverage_ratio
          ? leafResult.vegetation_indices.green_leaf_coverage_ratio / 100
          : null,
        target_breed: silkwormBreed
      };
      const recomRes = await fetchRecommendations(recomPayload);
      setRecommendationResult(recomRes);
    } catch (err) {
      console.error("Yield prediction error:", err);
      setYieldError(err.message || "Failed to generate yield prediction.");
    } finally {
      setIsPredictingYield(false);
    }
  };

  // 4. Run Complete Integrated Pipeline
  const handleRunCompleteAnalysis = async () => {
    setIsAnalyzingAll(true);
    try {
      if (selectedFile) {
        await handleAnalyzeLeafOnly();
      }
      await handleFetchClimate();
      await handlePredictYieldOnly();

      setTimeout(() => {
        document.getElementById('yield-prediction')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } catch (err) {
      console.error("Complete analysis error:", err);
    } finally {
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
              <strong style={{ color: '#FAF8F0' }}>FastAPI Backend Connecting: </strong>
              {t.workspace?.backendOffline || "Please ensure the FastAPI backend is running on port 8001."}
              <div style={{ fontSize: '0.8rem', marginTop: '4px', color: '#D4EDDA' }}>
                Command: <code>python -m uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload</code>
              </div>
            </div>
          </div>
        </div>
      )}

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
              SECTION 02 • MULBERRY LEAF ANALYSIS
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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
                    Chlorophyll reflectance, HSV spectrum & discoloration index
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
                  onReplace={(file) => handleImageSelected(file, null)}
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
                      Extracting Leaf Pigments...
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      Analyze Leaf Color & Health
                    </>
                  )}
                </button>
              </div>

              {leafError && (
                <div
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
                    <h3 style={{ fontSize: '1.2rem', color: '#FAF8F0' }}>Visual Features Computed</h3>
                    <span className="chip chip-success">Pillow & NumPy CV</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ background: 'rgba(7, 23, 14, 0.55)', padding: '14px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 700 }}>GREEN COVERAGE</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#8BC34A' }}>
                        {leafResult.vegetation_indices.green_leaf_coverage_ratio}%
                      </div>
                    </div>
                    <div style={{ background: 'rgba(7, 23, 14, 0.55)', padding: '14px', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 700 }}>EXG INDEX</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FAF8F0' }}>
                        {leafResult.vegetation_indices.excess_green_index > 0 ? `+${leafResult.vegetation_indices.excess_green_index}` : leafResult.vegetation_indices.excess_green_index}
                      </div>
                    </div>
                  </div>

                  {leafResult.dominant_colors && (
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '0.78rem', color: '#A4D49A', fontWeight: 700, marginBottom: '6px' }}>Dominant Pigments:</div>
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
                    <strong>Observation: </strong>
                    {leafResult.observations?.[0] || "Uniform chlorophyll distribution across leaf blade."}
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
                  <h4 style={{ color: '#FAF8F0', marginBottom: '6px' }}>Awaiting Leaf Image</h4>
                  <p style={{ fontSize: '0.86rem' }}>
                    Select an image on the left and click &ldquo;Analyze Leaf Color &amp; Health&rdquo; to compute chlorophyll indices.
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
              SECTION 03 • ENVIRONMENTAL CLIMATE ANALYSIS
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
                Select District / Station:
              </label>
              <select
                value={locationName}
                onChange={(e) => {
                  setLocationName(e.target.value);
                  setGpsCoords(null);
                  setGpsStatus('');
                  handleFetchClimate();
                }}
                style={{
                  padding: '10px 18px',
                  borderRadius: 'var(--radius-full)',
                  border: '1.5px solid rgba(164, 212, 154, 0.4)',
                  backgroundColor: 'rgba(7, 23, 14, 0.85)',
                  color: '#FAF8F0',
                  fontSize: '0.92rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {sericultureDistricts.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
              SECTION 04 • MULBERRY LEAF YIELD PREDICTION
            </div>
            <h2>{t.yieldSection?.heading || "Understand Your Mulberry Yield"}</h2>
            <p>{t.yieldSection?.supportingText || "Explore yield estimates using the data and models available in SILKMITRA AI."}</p>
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
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '24px',
                marginBottom: '26px'
              }}
            >
              {/* Leaf Biomass */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#FAF8F0' }}>
                  Available Mulberry Leaf (kg):
                </label>
                <input
                  type="number"
                  value={leafQuantityKg}
                  onChange={(e) => setLeafQuantityKg(e.target.value)}
                  placeholder="e.g. 1150"
                  min="10"
                  max="10000"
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
                  Total fresh leaf biomass estimated for the upcoming 25-30 day rearing cycle.
                </div>
              </div>

              {/* Bed Space */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#FAF8F0' }}>
                  Rearing Bed Floor Space (sq ft):
                </label>
                <input
                  type="number"
                  value={rearingSpaceSqft}
                  onChange={(e) => setRearingSpaceSqft(e.target.value)}
                  placeholder="e.g. 450"
                  min="10"
                  max="5000"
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
                  Bed tray area (standard benchmark is ~450 sq ft per 100 DFLs).
                </div>
              </div>

              {/* Silkworm Breed */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#FAF8F0' }}>
                  Silkworm Breed:
                </label>
                <select
                  value={silkwormBreed}
                  onChange={(e) => setSilkwormBreed(e.target.value)}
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
                  <option value="Crossbreed (PM x CSR2)">Crossbreed (PM x CSR2) — Hardy & Popular</option>
                  <option value="Bivoltine (FC1 x FC2)">Bivoltine (FC1 x FC2) — High Grade Silk</option>
                </select>
                <div style={{ fontSize: '0.76rem', color: '#A4D49A', marginTop: '4px' }}>
                  Target hybrid commercial strain.
                </div>
              </div>
            </div>

            {/* Trigger Button: Predict Yield & Recommendations */}
            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                onClick={handlePredictYieldOnly}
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
                    Executing Machine Learning Regression...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Calculate Cocoon Yield &amp; Rearing Capacity
                  </>
                )}
              </button>

              {yieldError && (
                <div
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

          {/* Yield Result Display */}
          <YieldPrediction yieldResult={yieldResult} t={t} />

          {/* Rearing Capacity & Explanations */}
          <RearingRecommendation recommendationResult={recommendationResult} t={t} />

          <ExplanationPanel
            recommendationResult={recommendationResult}
            leafResult={leafResult}
            t={t}
          />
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
