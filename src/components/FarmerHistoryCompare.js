'use client';
import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { fetchFarmerHistory, compareFarmerSessions } from '../lib/api';

export default function FarmerHistoryCompare({ lang: propLang, t: propT }) {
  const { lang: contextLang, t: contextT, translateBackend } = useLanguage();
  const lang = propLang || contextLang || 'en';
  const t = propT && Object.keys(propT).length > 0 ? propT : contextT;

  const [historyRecords, setHistoryRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSession1, setSelectedSession1] = useState('');
  const [selectedSession2, setSelectedSession2] = useState('');
  const [comparisonResult, setComparisonResult] = useState(null);
  const [isComparing, setIsComparing] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const loadHistory = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const resp = await fetchFarmerHistory(15);
      if (resp && resp.sessions) {
        setHistoryRecords(resp.sessions);
        if (resp.sessions.length >= 2) {
          setSelectedSession1(resp.sessions[0].session_id);
          setSelectedSession2(resp.sessions[1].session_id);
        }
      }
    } catch (err) {
      console.warn('Failed to load farmer history:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleRunComparison = async () => {
    if (!selectedSession1 || !selectedSession2) {
      setErrorMsg(t?.historySection?.errSelectTwo || 'Please select two distinct sessions to compare.');
      return;
    }
    if (selectedSession1 === selectedSession2) {
      setErrorMsg(t?.historySection?.errSelectDifferent || 'Please select two different sessions to evaluate comparison trajectory.');
      return;
    }
    setIsComparing(true);
    setErrorMsg(null);
    try {
      const comp = await compareFarmerSessions(selectedSession1, selectedSession2);
      setComparisonResult(comp);
    } catch (err) {
      console.error('Comparison error:', err);
      setErrorMsg(err.message || t?.historySection?.errCompareFailed || 'Failed to compare sessions.');
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '28px',
        backgroundColor: 'rgba(7, 23, 14, 0.85)',
        border: '1.5px solid rgba(164, 212, 154, 0.35)',
        borderRadius: 'var(--radius-md)',
        color: '#FAF8F0'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
              border: '1px solid #8BC34A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8BC34A'
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20v-6M6 20V10M18 20V4" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0', margin: 0 }}>
              {t?.historySection?.title || (lang === 'hi' ? 'किसान विश्लेषण इतिहास एवं तुलना' : lang === 'kn' ? 'ರೈತರ ವಿಶ್ಲೇಷಣೆ ಇತಿಹಾಸ ಮತ್ತು ಹೋಲಿಕೆ' : lang === 'mr' ? 'शेतकरी विश्लेषण इतिहास आणि तुलना' : 'Farmer Analysis History & Comparison')}
            </h3>
            <div style={{ fontSize: '0.78rem', color: '#A4D49A' }}>
              {t?.historySection?.subtitle || 'Anonymous Local Persistence • Zero GPS / PII Capture • Side-by-Side Parameter Trajectory'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={loadHistory}
          disabled={isLoading}
          className="btn btn-outline"
          style={{ padding: '6px 14px', fontSize: '0.78rem', borderRadius: 'var(--radius-full)' }}
        >
          {isLoading ? (t?.historySection?.refreshingBtn || 'Refreshing...') : (t?.historySection?.refreshBtn ? `🔄 ${t.historySection.refreshBtn}` : '🔄 Refresh History')}
        </button>
      </div>

      {/* History selector controls */}
      {historyRecords.length >= 2 ? (
        <div style={{ backgroundColor: 'rgba(4, 15, 9, 0.75)', padding: '18px', borderRadius: 'var(--radius-sm)', marginBottom: '20px', border: '1px solid rgba(164, 212, 154, 0.2)' }}>
          <div style={{ fontSize: '0.84rem', color: '#FFE29A', fontWeight: 600, marginBottom: '12px' }}>
            {t?.historySection?.compareTitle || 'Compare Two Historical Sessions:'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '14px', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', color: '#A4D49A', marginBottom: '4px' }}>
                {t?.historySection?.select1 || 'Session A (Earlier Record):'}
              </label>
              <select
                value={selectedSession1}
                onChange={(e) => setSelectedSession1(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(7, 23, 14, 0.95)',
                  border: '1px solid rgba(164, 212, 154, 0.35)',
                  color: '#FAF8F0',
                  fontSize: '0.82rem'
                }}
              >
                {historyRecords.map((s) => (
                  <option key={s.session_id} value={s.session_id}>
                    {s.timestamp} — {s.session_id} ({translateBackend(s.session_type)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', color: '#A4D49A', marginBottom: '4px' }}>
                {t?.historySection?.select2 || 'Session B (Recent Record):'}
              </label>
              <select
                value={selectedSession2}
                onChange={(e) => setSelectedSession2(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(7, 23, 14, 0.95)',
                  border: '1px solid rgba(164, 212, 154, 0.35)',
                  color: '#FAF8F0',
                  fontSize: '0.82rem'
                }}
              >
                {historyRecords.map((s) => (
                  <option key={s.session_id} value={s.session_id}>
                    {s.timestamp} — {s.session_id} ({translateBackend(s.session_type)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <button
                type="button"
                onClick={handleRunComparison}
                disabled={isComparing}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '10px 18px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  cursor: isComparing ? 'not-allowed' : 'pointer'
                }}
              >
                {isComparing ? (t?.historySection?.comparingBtn || 'Comparing...') : (t?.historySection?.compareBtn || 'Compare Sessions')}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-sm)', marginBottom: '18px', color: '#A4D49A', fontSize: '0.86rem' }}>
          {historyRecords.length === 1
            ? (t?.historySection?.oneSessionAvailable || '1 session record available on disk. Complete another leaf scan or rearing calculation to enable comparative analysis.')
            : (t?.historySection?.noSessions || 'No historical sessions recorded yet. Run leaf analysis or rearing recommendations to start tracking sessions.')}
        </div>
      )}

      {errorMsg && (
        <div style={{ marginBottom: '14px', padding: '10px 14px', backgroundColor: 'rgba(217, 83, 79, 0.2)', border: '1px solid rgba(217, 83, 79, 0.4)', borderRadius: 'var(--radius-sm)', color: '#FFBABA', fontSize: '0.84rem' }}>
          {errorMsg}
        </div>
      )}

      {/* Comparison Results Card */}
      {comparisonResult && comparisonResult.success && (
        <div style={{ backgroundColor: 'rgba(4, 15, 9, 0.9)', padding: '20px', borderRadius: 'var(--radius-sm)', border: '1.5px solid #8BC34A', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFE29A' }}>
              📊 {t?.historySection?.comparisonTrajectory || 'Comparison Trajectory:'} {comparisonResult.differences.date_interval}
            </span>
            <span className="chip chip-success" style={{ fontSize: '0.74rem' }}>
              {t?.historySection?.sideBySideAudit || 'Side-by-Side Audit'}
            </span>
          </div>

          <div style={{ padding: '10px 14px', backgroundColor: 'rgba(23, 77, 53, 0.4)', borderRadius: '6px', fontSize: '0.86rem', color: '#D4EDDA', marginBottom: '16px' }}>
            <strong>{t?.historySection?.summaryPrefix || 'Summary:'} </strong>{translateBackend(comparisonResult.summary_trajectory)}
          </div>

          {/* Comparison table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', color: '#FAF8F0' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(164, 212, 154, 0.3)', textAlign: 'left' }}>
                  <th style={{ padding: '8px', color: '#A4D49A' }}>{t?.historySection?.paramProvenance || 'Parameter & Provenance'}</th>
                  <th style={{ padding: '8px', color: '#FFE29A' }}>{t?.historySection?.sessionA || 'Session A'} ({comparisonResult.session_1.session_id})</th>
                  <th style={{ padding: '8px', color: '#8BC34A' }}>{t?.historySection?.sessionB || 'Session B'} ({comparisonResult.session_2.session_id})</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <td style={{ padding: '8px' }}>
                    <strong>{t?.historySection?.leafConditionRow || 'Leaf Foliar Condition'}</strong>
                    <div style={{ fontSize: '0.7rem', color: '#A4D49A' }}>{t?.historySection?.svmClassifier || 'AI 48-D SVM Classifier'}</div>
                  </td>
                  <td style={{ padding: '8px' }}>{comparisonResult.differences.leaf_health_comparison.condition.s1 ? translateBackend(comparisonResult.differences.leaf_health_comparison.condition.s1) : (t?.common?.na || 'N/A')}</td>
                  <td style={{ padding: '8px', fontWeight: 600 }}>{comparisonResult.differences.leaf_health_comparison.condition.s2 ? translateBackend(comparisonResult.differences.leaf_health_comparison.condition.s2) : (t?.common?.na || 'N/A')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <td style={{ padding: '8px' }}>
                    <strong>{t?.historySection?.leafBiomassRow || 'Available Leaf Biomass'}</strong>
                    <div style={{ fontSize: '0.7rem', color: '#A4D49A' }}>{t?.historySection?.farmerManualInput || 'Farmer Manual Input'}</div>
                  </td>
                  <td style={{ padding: '8px' }}>{comparisonResult.differences.inputs_comparison.leaf_quantity_kg.s1 ? `${comparisonResult.differences.inputs_comparison.leaf_quantity_kg.s1} kg` : (t?.common?.na || 'N/A')}</td>
                  <td style={{ padding: '8px', fontWeight: 600 }}>{comparisonResult.differences.inputs_comparison.leaf_quantity_kg.s2 ? `${comparisonResult.differences.inputs_comparison.leaf_quantity_kg.s2} kg` : (t?.common?.na || 'N/A')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <td style={{ padding: '8px' }}>
                    <strong>{t?.historySection?.rearingCapacityRow || 'Recommended Rearing Capacity'}</strong>
                    <div style={{ fontSize: '0.7rem', color: '#A4D49A' }}>{t?.historySection?.csbFormula || 'CSB Rearing Formula'}</div>
                  </td>
                  <td style={{ padding: '8px' }}>{comparisonResult.differences.rearing_comparison.recommended_dfls.s1 ? `${comparisonResult.differences.rearing_comparison.recommended_dfls.s1} ${t?.recommendationsSection?.dflsUnit || 'DFLs'}` : (t?.common?.na || 'N/A')}</td>
                  <td style={{ padding: '8px', fontWeight: 600 }}>{comparisonResult.differences.rearing_comparison.recommended_dfls.s2 ? `${comparisonResult.differences.rearing_comparison.recommended_dfls.s2} ${t?.recommendationsSection?.dflsUnit || 'DFLs'}` : (t?.common?.na || 'N/A')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <td style={{ padding: '8px' }}>
                    <strong>{t?.historySection?.cocoonYieldRow || 'Recommended Silkworm Population'}</strong>
                    <div style={{ fontSize: '0.7rem', color: '#A4D49A' }}>{t?.historySection?.yieldModelRow || 'User-Defined Rearing Capacity Formula'}</div>
                  </td>
                  <td style={{ padding: '8px' }}>
                    {comparisonResult.differences.rearing_capacity_prediction_comparison?.recommended_silkworms_count?.s1
                      ? `${Number(comparisonResult.differences.rearing_capacity_prediction_comparison.recommended_silkworms_count.s1).toLocaleString()} ${t?.dashboard?.worms || 'worms'}`
                      : comparisonResult.differences.yield_comparison?.estimated_cocoon_kg?.s1
                        ? `${comparisonResult.differences.yield_comparison.estimated_cocoon_kg.s1} kg (${t?.historySection?.legacyArchiveTag || 'Legacy Yield Archive'})`
                        : (t?.common?.na || 'N/A')}
                  </td>
                  <td style={{ padding: '8px', fontWeight: 600 }}>
                    {comparisonResult.differences.rearing_capacity_prediction_comparison?.recommended_silkworms_count?.s2
                      ? `${Number(comparisonResult.differences.rearing_capacity_prediction_comparison.recommended_silkworms_count.s2).toLocaleString()} ${t?.dashboard?.worms || 'worms'}`
                      : comparisonResult.differences.yield_comparison?.estimated_cocoon_kg?.s2
                        ? `${comparisonResult.differences.yield_comparison.estimated_cocoon_kg.s2} kg (${t?.historySection?.legacyArchiveTag || 'Legacy Yield Archive'})`
                        : (t?.common?.na || 'N/A')}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '8px' }}>
                    <strong>{t?.historySection?.climateRow || 'Ambient Temperature & Humidity'}</strong>
                    <div style={{ fontSize: '0.7rem', color: '#A4D49A' }}>{t?.historySection?.weatherApiRow || 'Open-Meteo Weather API'}</div>
                  </td>
                  <td style={{ padding: '8px' }}>
                    {comparisonResult.differences.climate_comparison.temperature_c.s1 ? `${comparisonResult.differences.climate_comparison.temperature_c.s1}°C, ${comparisonResult.differences.climate_comparison.humidity_pct.s1}% RH` : (t?.common?.na || 'N/A')}
                  </td>
                  <td style={{ padding: '8px', fontWeight: 600 }}>
                    {comparisonResult.differences.climate_comparison.temperature_c.s2 ? `${comparisonResult.differences.climate_comparison.temperature_c.s2}°C, ${comparisonResult.differences.climate_comparison.humidity_pct.s2}% RH` : (t?.common?.na || 'N/A')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recent session chips list */}
      {historyRecords.length > 0 && (
        <div>
          <div style={{ fontSize: '0.78rem', color: '#A4D49A', fontWeight: 600, marginBottom: '8px' }}>
            {t?.historySection?.recentRecords || 'Recent Persisted Anonymous Records'} ({historyRecords.length}):
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))', gap: '10px' }}>
            {historyRecords.slice(0, 6).map((rec) => (
              <div
                key={rec.session_id}
                style={{
                  padding: '10px 12px',
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(164, 212, 154, 0.2)',
                  borderRadius: '6px',
                  fontSize: '0.78rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFE29A', marginBottom: '4px' }}>
                  <strong>{rec.session_id}</strong>
                  <span style={{ color: '#A4D49A' }}>{translateBackend(rec.session_type)}</span>
                </div>
                <div style={{ color: '#FAF8F0', fontSize: '0.74rem' }}>{rec.timestamp}</div>
                {rec.notes && <div style={{ color: '#D4EDDA', marginTop: '4px', fontStyle: 'italic' }}>&ldquo;{translateBackend(rec.notes)}&rdquo;</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
