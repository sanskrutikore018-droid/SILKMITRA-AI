'use client';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import YieldPrediction from '../../components/YieldPrediction';
import { useLanguage } from '../../context/LanguageContext';
import { checkBackendHealth, fetchYieldPrediction } from '../../lib/api';

export default function YieldPredictionPage() {
  const { lang, setLang, t } = useLanguage();
  const [backendOnline, setBackendOnline] = useState(false);

  const [leafQuantityKg, setLeafQuantityKg] = useState(1150);
  const [rearingSpaceSqft, setRearingSpaceSqft] = useState(450);
  const [silkwormBreed, setSilkwormBreed] = useState('Crossbreed (PM x CSR2)');
  const [temperatureC, setTemperatureC] = useState(25.5);
  const [humidityPct, setHumidityPct] = useState(75.0);

  const [isPredicting, setIsPredicting] = useState(false);
  const [yieldResult, setYieldResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkBackendHealth().then((res) => {
      setBackendOnline(res.isOnline);
      if (res.isOnline) {
        // Run initial prediction
        handlePredict();
      }
    });
  }, []);

  const handlePredict = async () => {
    const qty = parseFloat(leafQuantityKg);
    if (!qty || qty <= 0) {
      setError("Please enter a valid mulberry leaf quantity (kg).");
      return;
    }
    setIsPredicting(true);
    setError(null);
    try {
      const payload = {
        mulberry_leaf_quantity_kg: qty,
        rearing_space_sqft: rearingSpaceSqft ? parseFloat(rearingSpaceSqft) : null,
        leaf_freshness_index: 0.88,
        temperature_c: parseFloat(temperatureC) || 25.0,
        humidity_pct: parseFloat(humidityPct) || 75.0,
        silkworm_breed: silkwormBreed
      };
      const data = await fetchYieldPrediction(payload);
      setYieldResult(data);
    } catch (err) {
      console.error("Prediction failed:", err);
      setError(err.message || "Failed to generate cocoon yield prediction.");
    } finally {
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
              {t.yieldSection?.badge || "SCIKIT-LEARN REGRESSION WORKBENCH"}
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
              {t.yieldSection?.heading || "Cocoon Harvest Yield Estimation"}
            </h1>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: '#BAC8B7', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {t.yieldSection?.supportingText || "Estimate fresh green cocoon harvest output (kg) based on available mulberry leaf biomass, tray floor space, and silkworm breed."}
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
              {t.yieldSection?.paramsHeading || "Farm Biomass & Rearing Parameters"}
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '24px',
                marginBottom: '30px'
              }}
            >
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  {t.yieldSection?.leafInputLabel || "Available Mulberry Leaf (kg):"}
                </label>
                <input
                  type="number"
                  value={leafQuantityKg}
                  onChange={(e) => setLeafQuantityKg(e.target.value)}
                  min="10"
                  max="10000"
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
                  Total estimated fresh shoot or leaf harvest for the 25-30 day rearing batch.
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  {t.yieldSection?.spaceInputLabel || "Rearing Bed Floor Space (sq ft):"}
                </label>
                <input
                  type="number"
                  value={rearingSpaceSqft}
                  onChange={(e) => setRearingSpaceSqft(e.target.value)}
                  min="10"
                  max="5000"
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
                  Floor area of shelf trays or shoot rearing beds (~450 sq ft per 100 DFLs).
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  {t.yieldSection?.breedLabel || "Silkworm Breed:"}
                </label>
                <select
                  value={silkwormBreed}
                  onChange={(e) => setSilkwormBreed(e.target.value)}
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
                  <option value="Crossbreed (PM x CSR2)">Crossbreed (PM x CSR2) — Hardy multivoltine hybrid</option>
                  <option value="Bivoltine (FC1 x FC2)">Bivoltine (FC1 x FC2) — High-grade commercial silk</option>
                </select>
                <div style={{ fontSize: '0.76rem', color: '#A7C99A', marginTop: '4px' }}>
                  Target commercial hybrid strain.
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: '#F4F4E9' }}>
                  Target Microclimate (°C / % RH):
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="number"
                    value={temperatureC}
                    onChange={(e) => setTemperatureC(e.target.value)}
                    placeholder="Temp °C"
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
                    onChange={(e) => setHumidityPct(e.target.value)}
                    placeholder="Humidity %"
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
                  Room rearing temperature and relative humidity.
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
                    {t.common?.loading || "Running ML Model Regression..."}
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    {t.yieldSection?.calculateButton || "Calculate Predicted Cocoon Harvest"}
                  </>
                )}
              </button>

              {error && (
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
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Genuine Yield Result Display */}
          <YieldPrediction yieldResult={yieldResult} t={t} />

          {/* Model Notice */}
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
            <strong style={{ color: '#F7D070' }}>Benchmark Regression Model Notice: </strong>
            Yield estimates are computed using a benchmark-trained Scikit-Learn linear regression model calibrated on published Central Silk Board sericulture agronomic standards. Factors such as disease outbreaks, severe silkworm flacherie, or leaf preservation quality may cause actual field harvest to deviate from theoretical estimates.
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

