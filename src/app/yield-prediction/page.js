'use client';
import { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import YieldPrediction from '../../components/YieldPrediction';
import { useLanguage } from '../../context/LanguageContext';
import { checkBackendHealth, fetchRearingCapacity } from '../../lib/api';

export default function YieldPredictionPage() {
  const { lang, setLang, t, translateBackend } = useLanguage();
  const [backendOnline, setBackendOnline] = useState(false);

  const [leafQuantityKg, setLeafQuantityKg] = useState(1100);
  const [rearingSpaceSqft, setRearingSpaceSqft] = useState(400);
  const [silkwormBreed, setSilkwormBreed] = useState('Crossbreed (PM x CSR2)');
  const [temperatureC, setTemperatureC] = useState(25.5);
  const [humidityPct, setHumidityPct] = useState(75.0);

  const [isPredicting, setIsPredicting] = useState(false);
  const [capacityResult, setCapacityResult] = useState(null);
  const [error, setError] = useState(null);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    checkBackendHealth().then((res) => {
      if (!active) return;
      setBackendOnline(res.isOnline);
      if (res.isOnline) {
        handlePredict(controller.signal);
      }
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const handlePredict = async (signal = undefined) => {
    if (isSubmittingRef.current) return;

    const qty = parseFloat(leafQuantityKg);
    const space = parseFloat(rearingSpaceSqft);
    const parsedTemp = temperatureC !== '' && temperatureC !== null ? parseFloat(temperatureC) : 25.0;
    const parsedHum = humidityPct !== '' && humidityPct !== null ? parseFloat(humidityPct) : 75.0;

    setCapacityResult(null);

    if (Number.isNaN(qty) || qty <= 0 || qty > 100000) {
      setError(t.yieldSection?.invalidLeafQty || "Please enter a valid mulberry leaf quantity between 1 and 100,000 kg.");
      return;
    }
    if (Number.isNaN(space) || space <= 0 || space > 100000) {
      setError(t.yieldSection?.invalidFloorSpace || "Please enter a valid rearing shed floor area between 1 and 100,000 sq ft.");
      return;
    }
    if (!Number.isFinite(parsedTemp) || parsedTemp < 10 || parsedTemp > 45) {
      setError(t.yieldSection?.invalidTemperature || "Please enter a valid rearing room temperature between 10°C and 45°C.");
      return;
    }
    if (!Number.isFinite(parsedHum) || parsedHum < 20 || parsedHum > 100) {
      setError(t.yieldSection?.invalidHumidity || "Please enter a valid relative humidity between 20% and 100%.");
      return;
    }

    isSubmittingRef.current = true;
    setIsPredicting(true);
    setError(null);
    try {
      const payload = {
        mulberry_leaf_quantity_kg: qty,
        rearing_space_sqft: space,
        leaf_freshness_index: 0.88,
        temperature_c: parsedTemp,
        humidity_pct: parsedHum,
        silkworm_breed: silkwormBreed
      };
      const data = await fetchRearingCapacity(payload, signal && signal instanceof AbortSignal ? signal : undefined);
      setCapacityResult(data);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        console.error("Rearing capacity prediction failed:", err);
        setCapacityResult(null);
        setError(translateBackend(err.message) || t.yieldSection?.predictFailed || "Failed to calculate silkworm rearing capacity.");
      }
    } finally {
      isSubmittingRef.current = false;
      setIsPredicting(false);
    }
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
              {t.yieldSection?.badge || "AI-BASED SILKWORM REARING CAPACITY PREDICTION"}
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: 'clamp(2.2rem, 4.5vw, 3.3rem)',
                fontWeight: 600,
                color: '#F4F4E9',
                marginBottom: '16px'
              }}
            >
              {t.yieldSection?.heading || "How Many Silkworms Should I Rear?"}
            </h1>
            <p style={{ maxWidth: '660px', margin: '0 auto', color: '#BAC8B7', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {t.yieldSection?.supportingText || "Calculate the recommended number of silkworms to rear based on your available mulberry leaves, rearing bed floor space, and silkworm breed using Central Silk Board standards."}
            </p>
          </div>

          {/* Input Form Panel */}
          <div
            className="glass-panel"
            style={{
              padding: '36px',
              marginBottom: '35px'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', color: '#F4F4E9', marginBottom: '22px' }}>
              {t.yieldSection?.paramsHeading || "Farm Resources & Silkworm Breed Parameters"}
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '24px',
                marginBottom: '30px'
              }}
            >
              <div>
                <label htmlFor="leaf-qty-input" style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  {t.yieldSection?.leafInputLabel || "Available Mulberry Leaf Harvest (kg):"}
                </label>
                <input
                  id="leaf-qty-input"
                  type="number"
                  value={leafQuantityKg}
                  onChange={(e) => {
                    setLeafQuantityKg(e.target.value);
                    setCapacityResult(null);
                    setError(null);
                  }}
                  min="1"
                  max="100000"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(180, 220, 170, 0.35)',
                    backgroundColor: 'rgba(7, 27, 18, 0.75)',
                    color: '#F4F4E9',
                    fontSize: '1rem',
                    outline: 'none'
                  }}
                />
                <div style={{ fontSize: '0.76rem', color: '#A7C99A', marginTop: '4px' }}>
                  {t.yieldSection?.biomassHelp || "Total fresh mulberry leaf harvest available for 1 rearing cycle (1,100 kg reference baseline)."}
                </div>
              </div>

              <div>
                <label htmlFor="floor-space-input" style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  {t.yieldSection?.spaceInputLabel || "Rearing Shed Floor Area (sq ft):"}
                </label>
                <input
                  id="floor-space-input"
                  type="number"
                  value={rearingSpaceSqft}
                  onChange={(e) => {
                    setRearingSpaceSqft(e.target.value);
                    setCapacityResult(null);
                    setError(null);
                  }}
                  min="1"
                  max="100000"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(180, 220, 170, 0.35)',
                    backgroundColor: 'rgba(7, 27, 18, 0.75)',
                    color: '#F4F4E9',
                    fontSize: '1rem',
                    outline: 'none'
                  }}
                />
                <div style={{ fontSize: '0.76rem', color: '#A7C99A', marginTop: '4px' }}>
                  {t.yieldSection?.floorSpaceHelp || "Total available rearing shed floor area in sq ft (400 sq ft reference baseline)."}
                </div>
              </div>

              <div>
                <label htmlFor="breed-select" style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  {t.yieldSection?.breedLabel || "Silkworm Breed / Race:"}
                </label>
                <select
                  id="breed-select"
                  value={silkwormBreed}
                  onChange={(e) => {
                    setSilkwormBreed(e.target.value);
                    setCapacityResult(null);
                    setError(null);
                  }}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(180, 220, 170, 0.35)',
                    backgroundColor: 'rgba(7, 27, 18, 0.85)',
                    color: '#F4F4E9',
                    fontSize: '0.94rem',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Crossbreed (PM x CSR2)">{t.yieldSection?.breedCrossbreedFull || "Crossbreed (PM x CSR2) — Hardy multivoltine hybrid"}</option>
                  <option value="Bivoltine (FC1 x FC2)">{t.yieldSection?.breedBivoltineFull || "Bivoltine (FC1 x FC2) — High-grade commercial silk"}</option>
                  <option value="Bivoltine Double Hybrid (CSR2 x CSR4)">{t.yieldSection?.breedCsrFull || "Bivoltine Double Hybrid (CSR2 x CSR4) — High-yield hybrid"}</option>
                </select>
                <div style={{ fontSize: '0.76rem', color: '#A7C99A', marginTop: '4px' }}>
                  {t.yieldSection?.breedHelp || "Stored for record context; breed selection does not alter this active capacity formula."}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  {t.yieldSection?.targetMicroclimate || "Optional Microclimate Advisory (°C / % RH):"}
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="number"
                    value={temperatureC}
                    onChange={(e) => {
                      setTemperatureC(e.target.value);
                      setCapacityResult(null);
                      setError(null);
                    }}
                    placeholder={t.yieldSection?.tempPlaceholder || "Temp °C"}
                    style={{
                      width: '50%',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1.5px solid rgba(180, 220, 170, 0.35)',
                      backgroundColor: 'rgba(7, 27, 18, 0.75)',
                      color: '#F4F4E9',
                      fontSize: '0.94rem',
                      outline: 'none'
                    }}
                  />
                  <input
                    type="number"
                    value={humidityPct}
                    onChange={(e) => {
                      setHumidityPct(e.target.value);
                      setCapacityResult(null);
                      setError(null);
                    }}
                    placeholder={t.yieldSection?.humidityPlaceholder || "Humidity %"}
                    style={{
                      width: '50%',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1.5px solid rgba(180, 220, 170, 0.35)',
                      backgroundColor: 'rgba(7, 27, 18, 0.75)',
                      color: '#F4F4E9',
                      fontSize: '0.94rem',
                      outline: 'none'
                    }}
                  />
                </div>
                <div style={{ fontSize: '0.76rem', color: '#A7C99A', marginTop: '4px' }}>
                  {t.yieldSection?.roomMicroclimateHelp || "Rearing room temperature and humidity for thermal/moisture alerts."}
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                onClick={handlePredict}
                disabled={isPredicting}
                className="btn btn-primary"
                style={{
                  padding: '16px 42px',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  borderRadius: '9999px',
                  boxShadow: '0 8px 30px rgba(47, 118, 81, 0.55), 0 0 20px rgba(111, 191, 98, 0.4)',
                  cursor: isPredicting ? 'not-allowed' : 'pointer',
                  opacity: isPredicting ? 0.75 : 1
                }}
              >
                {isPredicting ? (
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
                    {t.yieldSection?.calculateButton || "Predict Silkworm Rearing Capacity"}
                  </>
                )}
              </button>

              {error && (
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
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Silkworm Rearing Capacity Result Display */}
          <YieldPrediction yieldResult={capacityResult} t={t} />

          {/* Scientific Basis & ML Status Notice */}
          <div
            style={{
              marginTop: '30px',
              padding: '20px 24px',
              backgroundColor: 'rgba(10, 28, 18, 0.7)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(164, 212, 154, 0.25)',
              fontSize: '0.84rem',
              color: '#BAC8B7',
              lineHeight: 1.6
            }}
          >
            <strong style={{ color: '#F7D070' }}>{t.yieldSection?.regressionNoticeTitle || "User-Defined Calculation & ML Readiness Notice: "}</strong>
            {t.yieldSection?.regressionNoticeDesc || "Recommendations follow the active user-defined calculation rule: floor(min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)). This rule is not yet independently validated with field cocoon harvest data, and no supervised ML model was trained on synthetic records."}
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
