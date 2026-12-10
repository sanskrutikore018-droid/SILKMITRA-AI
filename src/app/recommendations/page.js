'use client';
import { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import RearingRecommendation from '../../components/RearingRecommendation';
import { useLanguage } from '../../context/LanguageContext';
import { checkBackendHealth, fetchRecommendations } from '../../lib/api';

export default function RecommendationsPage() {
  const { lang, setLang, t, translateBackend } = useLanguage();
  const [backendOnline, setBackendOnline] = useState(false);

  const [leafQuantityKg, setLeafQuantityKg] = useState(1100);
  const [rearingSpaceSqft, setRearingSpaceSqft] = useState(400);
  const [targetBreed, setTargetBreed] = useState('Crossbreed (PM x CSR2)');
  const [temperatureC, setTemperatureC] = useState(25.5);
  const [humidityPct, setHumidityPct] = useState(75.0);

  const [isLoading, setIsLoading] = useState(false);
  const [recommendationResult, setRecommendationResult] = useState(null);
  const [error, setError] = useState(null);
  const isSubmittingRef = useRef(false);

  const handleFetchRecommendations = async (signal = undefined) => {
    if (isSubmittingRef.current) return;
    const qty = parseFloat(leafQuantityKg);
    const space = rearingSpaceSqft !== '' && rearingSpaceSqft !== null ? parseFloat(rearingSpaceSqft) : null;
    const parsedTemp = temperatureC !== '' && temperatureC !== null ? parseFloat(temperatureC) : 25.0;
    const parsedHum = humidityPct !== '' && humidityPct !== null ? parseFloat(humidityPct) : 75.0;

    setRecommendationResult(null);

    if (Number.isNaN(qty) || qty <= 0 || qty > 100000) {
      setError(t.yieldSection?.invalidLeafQty || "Please enter a valid mulberry leaf quantity between 1 and 100,000 kg.");
      return;
    }
    if (space !== null && (Number.isNaN(space) || space <= 0 || space > 100000)) {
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
    setIsLoading(true);
    setError(null);
    try {
      const payload = {
        mulberry_leaf_quantity_kg: qty,
        rearing_space_sqft: space,
        temperature_c: parsedTemp,
        humidity_pct: parsedHum,
        leaf_coverage_ratio: 0.88,
        target_breed: targetBreed
      };
      const data = await fetchRecommendations(payload, signal && signal instanceof AbortSignal ? signal : undefined);
      setRecommendationResult(data);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        console.error("Failed to fetch recommendations:", err);
        setRecommendationResult(null);
        setError(translateBackend(err.message) || t.recommendationsSection?.fetchFailed || "Failed to generate rearing recommendations.");
      }
    } finally {
      isSubmittingRef.current = false;
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    checkBackendHealth().then((res) => {
      if (!active) return;
      setBackendOnline(res.isOnline);
      if (res.isOnline) {
        handleFetchRecommendations(controller.signal);
      }
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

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
              {t.recommendationsSection?.badge || "CENTRAL SILK BOARD DECISION SUPPORT"}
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
              {t.recommendationsSection?.heading || "Smart Rearing Guidance & Capacity"}
            </h1>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: '#BAC8B7', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {t.recommendationsSection?.supportingText || "Calculate the maximum silkworms for 1 cycle from available mulberry leaf harvest and shed floor area, pinpoint limiting resources, and view environmental guidance."}
            </p>
          </div>

          {/* Farm Inputs Strip */}
          <div
            className="glass-panel"
            style={{
              padding: '28px 32px',
              marginBottom: '35px'
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                gap: '18px',
                marginBottom: '22px'
              }}
            >
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '6px', color: '#F4F4E9' }}>
                  {t.yieldSection?.leafInputLabel || "Available Mulberry Leaf Harvest (kg):"}
                </label>
                <input
                  type="number"
                  min="1"
                  max="100000"
                  value={leafQuantityKg}
                  onChange={(e) => {
                    setLeafQuantityKg(e.target.value);
                    setRecommendationResult(null);
                    setError(null);
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(180, 220, 170, 0.35)',
                    backgroundColor: 'rgba(7, 27, 18, 0.75)',
                    color: '#F4F4E9',
                    fontSize: '0.94rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '6px', color: '#F4F4E9' }}>
                  {t.yieldSection?.spaceInputLabel || "Rearing Shed Floor Area (sq ft):"}
                </label>
                <input
                  type="number"
                  min="1"
                  max="100000"
                  value={rearingSpaceSqft}
                  onChange={(e) => {
                    setRearingSpaceSqft(e.target.value);
                    setRecommendationResult(null);
                    setError(null);
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(180, 220, 170, 0.35)',
                    backgroundColor: 'rgba(7, 27, 18, 0.75)',
                    color: '#F4F4E9',
                    fontSize: '0.94rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '6px', color: '#F4F4E9' }}>
                  {t.yieldSection?.breedLabel || "Breed:"}
                </label>
                <select
                  value={targetBreed}
                  onChange={(e) => {
                    setTargetBreed(e.target.value);
                    setRecommendationResult(null);
                    setError(null);
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid rgba(180, 220, 170, 0.35)',
                    backgroundColor: 'rgba(7, 27, 18, 0.85)',
                    color: '#F4F4E9',
                    fontSize: '0.9rem',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Crossbreed (PM x CSR2)">{t.yieldSection?.breedCrossbreed || "Crossbreed (PM x CSR2)"}</option>
                  <option value="Bivoltine (FC1 x FC2)">{t.yieldSection?.breedBivoltine || "Bivoltine (FC1 x FC2)"}</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '6px', color: '#F4F4E9' }}>
                  {t.yieldSection?.targetMicroclimate || "Temp / Humidity:"}
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="number"
                    value={temperatureC}
                    onChange={(e) => {
                      setTemperatureC(e.target.value);
                      setRecommendationResult(null);
                      setError(null);
                    }}
                    placeholder={t.yieldSection?.tempPlaceholder || "Temp °C"}
                    style={{
                      width: '50%',
                      padding: '10px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1.5px solid rgba(180, 220, 170, 0.35)',
                      backgroundColor: 'rgba(7, 27, 18, 0.75)',
                      color: '#F4F4E9',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                  <input
                    type="number"
                    value={humidityPct}
                    onChange={(e) => {
                      setHumidityPct(e.target.value);
                      setRecommendationResult(null);
                      setError(null);
                    }}
                    placeholder={t.yieldSection?.humidityPlaceholder || "Humidity %"}
                    style={{
                      width: '50%',
                      padding: '10px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1.5px solid rgba(180, 220, 170, 0.35)',
                      backgroundColor: 'rgba(7, 27, 18, 0.75)',
                      color: '#F4F4E9',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFetchRecommendations}
              disabled={isLoading}
              className="btn btn-primary"
              style={{
                padding: '12px 30px',
                borderRadius: '9999px',
                fontSize: '0.94rem'
              }}
            >
              {isLoading ? (t.common?.loading || "Recalculating...") : (t.recommendationsSection?.calculateButton || "Update Rearing Guidance")}
            </button>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                marginBottom: '24px',
                padding: '12px 18px',
                backgroundColor: 'rgba(217, 83, 79, 0.2)',
                border: '1px solid rgba(217, 83, 79, 0.4)',
                borderRadius: 'var(--radius-sm)',
                color: '#FFBABA',
                fontSize: '0.88rem'
              }}
            >
              {error}
            </div>
          )}

          {/* Single Source of Truth Capacity & Guidance Display */}
          <RearingRecommendation recommendationResult={recommendationResult} t={t} />
        </div>
      </main>

      <Footer t={t} />
    </div>
  );
}

