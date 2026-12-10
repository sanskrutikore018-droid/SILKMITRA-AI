'use client';
import YieldPrediction from './YieldPrediction';
import { useLanguage } from '../context/LanguageContext';

/**
 * RearingRecommendation Component
 * Delegates the primary silkworm capacity display cleanly to YieldPrediction
 * so there is always ONE single primary count across all pages, while showing
 * missing-input alerts cleanly when essential fields are omitted.
 */
export default function RearingRecommendation({ recommendationResult, t: propT }) {
  const { t: contextT, translateBackend } = useLanguage();
  const t = propT || contextT;

  if (!recommendationResult) return null;

  const {
    success,
    status,
    suggested_action,
    missing_information
  } = recommendationResult;

  if (!success) {
    return (
      <div
        id="recommendations-result"
        className="glass-panel"
        style={{
          borderLeft: '4px solid var(--color-amber)',
          marginBottom: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
          <h3 style={{ fontSize: '1.2rem', color: '#FAF8F0' }}>
            {t?.results?.recomCardTitle || "Silkworm Rearing Capacity"}
          </h3>
          <span className="chip chip-warning">{translateBackend(status)}</span>
        </div>

        <p style={{ fontSize: '0.94rem', color: '#FAF8F0', fontWeight: 600, marginBottom: '14px' }}>
          {translateBackend(suggested_action)}
        </p>

        {missing_information && missing_information.length > 0 && (
          <div
            style={{
              background: 'rgba(217, 154, 50, 0.15)',
              border: '1px solid rgba(217, 154, 50, 0.35)',
              borderRadius: 'var(--radius-sm)',
              padding: '16px 20px',
              marginBottom: '14px'
            }}
          >
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FFE29A', marginBottom: '6px' }}>
              {t?.results?.missingInfoTitle || "Missing Input Information"}:
            </div>
            <ul style={{ paddingLeft: '20px', fontSize: '0.86rem', color: '#FAF8F0', lineHeight: 1.55 }}>
              {missing_information.map((item, idx) => (
                <li key={idx}>{translateBackend(item)}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return <YieldPrediction yieldResult={recommendationResult} t={t} />;
}
