'use client';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ClimateCard from '../../components/ClimateCard';
import { useLanguage } from '../../context/LanguageContext';
import { checkBackendHealth, fetchClimateData } from '../../lib/api';

export default function ClimateAnalysisPage() {
  const { lang, setLang, t, translateBackend } = useLanguage();
  const [backendOnline, setBackendOnline] = useState(false);

  const [locationName, setLocationName] = useState('Ramanagara');
  const [gpsCoords, setGpsCoords] = useState(null);
  const [gpsStatus, setGpsStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [climateResult, setClimateResult] = useState(null);
  const [error, setError] = useState(null);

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
    { value: 'Erode', label: 'Erode (Tamil Nadu)' }
  ];

  const loadClimate = async (coords = null, loc = null) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchClimateData({
        location: coords ? null : (loc || locationName),
        lat: coords?.lat ?? gpsCoords?.lat,
        lon: coords?.lon ?? gpsCoords?.lon
      });
      setClimateResult(data);
    } catch (err) {
      console.error("Failed to load climate data:", err);
      setError(translateBackend(err.message) || t.climateSection?.fetchFailed || "Failed to retrieve live climate observations.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    checkBackendHealth().then((res) => {
      if (!active) return;
      setBackendOnline(res.isOnline);
      if (res.isOnline) {
        loadClimate(null, 'Ramanagara');
      }
    });
    return () => {
      active = false;
    };
  }, []);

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
        loadClimate({ lat, lon });
      },
      (err) => {
        console.warn("GPS error:", err);
        setGpsStatus(t.climateSection?.gpsError || "Location access was denied or timed out. Defaulting to selected district.");
        setGpsCoords(null);
      },
      { timeout: 7000 }
    );
  };

  return (
    <div style={{ backgroundColor: '#071B12', color: '#F4F4E9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar lang={lang} setLang={setLang} t={t} backendStatus={backendOnline} />

      <main style={{ flex: 1, paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div
              className="badge"
              style={{
                marginBottom: '14px',
                background: 'rgba(23, 77, 53, 0.65)',
                border: '1px solid rgba(164, 212, 154, 0.35)',
                color: '#D4EDDA'
              }}
            >
              {t.climateSection?.liveBadge || "LIVE METEOROLOGICAL MONITORING"}
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: 'clamp(2.4rem, 4.5vw, 3.4rem)',
                fontWeight: 600,
                color: '#F4F4E9',
                marginBottom: '16px'
              }}
            >
              {t.climateSection?.heading || "Environmental Microclimate Suitability"}
            </h1>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: '#BAC8B7', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {t.climateSection?.supportingText || "Real-time atmospheric temperature, relative humidity, and precipitation monitoring for healthy silkworm cocoon rearing."}
            </p>
          </div>

          {/* District & GPS Selector Bar */}
          <div
            className="glass-panel"
            style={{
              padding: '24px 32px',
              marginBottom: '35px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', flex: 1 }}>
              <label style={{ fontSize: '0.94rem', fontWeight: 600, color: '#F4F4E9' }}>
                {t.climateSection?.selectDistrict || "Select District / Station:"}
              </label>
              <select
                value={locationName}
                onChange={(e) => {
                  const val = e.target.value;
                  setLocationName(val);
                  setGpsCoords(null);
                  setGpsStatus('');
                  loadClimate(null, val);
                }}
                style={{
                  padding: '11px 20px',
                  borderRadius: '9999px',
                  border: '1.5px solid rgba(180, 220, 170, 0.4)',
                  backgroundColor: 'rgba(7, 27, 18, 0.85)',
                  color: '#F4F4E9',
                  fontSize: '0.94rem',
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                type="button"
                onClick={handleDetectGPS}
                className="btn btn-outline"
                style={{
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  fontSize: '0.88rem',
                  color: '#D4EDDA',
                  borderColor: 'rgba(180, 220, 170, 0.4)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6FBF62" strokeWidth="2.5">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                {gpsStatus || t.climateSection?.gpsButton || "Detect Farm GPS"}
              </button>

              <button
                type="button"
                onClick={() => loadClimate()}
                disabled={isLoading}
                className="btn btn-primary"
                style={{
                  padding: '10px 22px',
                  borderRadius: '9999px',
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: isLoading ? 'spin 1s linear infinite' : 'none' }}>
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                </svg>
                {isLoading ? (t.climateSection?.syncing || "Syncing...") : (t.climateSection?.refreshObservations || "Refresh Observations")}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                marginBottom: '24px',
                padding: '14px 20px',
                backgroundColor: 'rgba(217, 83, 79, 0.2)',
                border: '1px solid rgba(217, 83, 79, 0.4)',
                borderRadius: 'var(--radius-sm)',
                color: '#FFBABA',
                fontSize: '0.9rem'
              }}
            >
              {error}
            </div>
          )}

          {/* Genuine Climate Card Display */}
          <ClimateCard climateResult={climateResult} t={t} />

          {/* Sericulture Microclimate Guidance Chart */}
          <div
            className="glass-panel"
            style={{
              marginTop: '40px',
              padding: '32px',
              borderLeft: '4px solid #F7D070'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', color: '#F4F4E9', marginBottom: '14px' }}>
              {t.climateSection?.csbBenchmarksTitle || "Central Silk Board (CSB) Microclimate Benchmarks"}
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#BAC8B7', lineHeight: 1.6, marginBottom: '20px' }}>
              {t.climateSection?.csbBenchmarksDesc || "Silkworms (Bombyx mori) are delicate poikilothermic insects. Temperature and relative humidity directly regulate digestive enzyme secretions, larval growth rate, cocoon filament length, and mortality risks."}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '20px'
              }}
            >
              <div style={{ background: 'rgba(7, 27, 18, 0.75)', padding: '20px', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ color: '#6FBF62', fontWeight: 700, fontSize: '0.85rem', marginBottom: '6px' }}>
                  {t.climateSection?.optimalZone || "✓ OPTIMAL ZONE (23°C – 28°C)"}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#D4EDDA', lineHeight: 1.55 }}>
                  {t.climateSection?.optimalZoneDesc || "Fosters rapid leaf consumption, high cocoon shell ratio, and lowest disease incidence. Maintain humidity at 70% – 85% during young chawki stages and 70% – 75% during 5th instar."}
                </div>
              </div>

              <div style={{ background: 'rgba(7, 27, 18, 0.75)', padding: '20px', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ color: '#F7D070', fontWeight: 700, fontSize: '0.85rem', marginBottom: '6px' }}>
                  {t.climateSection?.suboptimalZone || "⚠ SUBOPTIMAL (20°C – 23°C / 28°C – 31°C)"}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#D4EDDA', lineHeight: 1.55 }}>
                  {t.climateSection?.suboptimalZoneDesc || "Sub-23°C slows metabolism and extends larval duration by 3-5 days. Above 28°C accelerates dehydration. Ensure proper cross-ventilation, wet gunny bags, or room cooling."}
                </div>
              </div>

              <div style={{ background: 'rgba(7, 27, 18, 0.75)', padding: '20px', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ color: '#D9534F', fontWeight: 700, fontSize: '0.85rem', marginBottom: '6px' }}>
                  {t.climateSection?.criticalStressZone || "✕ CRITICAL STRESS (>31°C or <18°C)"}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#D4EDDA', lineHeight: 1.55 }}>
                  {t.climateSection?.criticalStressZoneDesc || "High temperature combined with >85% humidity triggers grasserie and flacherie bacterial outbreaks. Immediate thermal mitigation and bed lime dusting are mandatory."}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer t={t} />

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

