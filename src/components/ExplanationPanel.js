'use client';
import { useLanguage } from '../context/LanguageContext';

export default function ExplanationPanel({ recommendationResult, leafResult, t: propT }) {
  const { t: contextT, translateBackend } = useLanguage();
  const t = propT || contextT;

  if (!recommendationResult) return null;

  const {
    why_this_recommendation,
    limitations,
    missing_information
  } = recommendationResult;

  return (
    <div
      className="glass-panel"
      style={{
        borderLeft: '4px solid #A4D49A',
        marginBottom: '24px'
      }}
    >
      {/* Title */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid rgba(164, 212, 154, 0.2)'
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
            border: '1px solid rgba(164, 212, 154, 0.3)',
            color: '#8BC34A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>

        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0' }}>
            {t?.results?.explanationTitle || "Transparent Agronomic Logic & Mathematical Steps"}
          </h3>
          <div style={{ fontSize: '0.82rem', color: '#A4D49A' }}>
            Transparent Agronomic Logic &amp; Mathematical Steps
          </div>
        </div>
      </div>

      {/* Step-by-Step Transparency */}
      {why_this_recommendation && why_this_recommendation.length > 0 && (
        <div style={{ marginBottom: '24px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            {why_this_recommendation.map((step, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  padding: '14px 18px',
                  background: 'rgba(7, 23, 14, 0.55)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(164, 212, 154, 0.25)'
                }}
              >
                <div
                  style={{
                    minWidth: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
                    border: '1px solid #8BC34A',
                    color: '#FAF8F0',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: '2px'
                  }}
                >
                  {idx + 1}
                </div>
                <div style={{ fontSize: '0.94rem', color: '#D4EDDA', lineHeight: 1.6 }}>
                  {translateBackend(step)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Missing Information Notice if any */}
      {missing_information && missing_information.length > 0 && (
        <div
          style={{
            padding: '16px 20px',
            background: 'rgba(217, 154, 50, 0.15)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(217, 154, 50, 0.35)',
            marginBottom: '20px'
          }}
        >
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FFE29A', marginBottom: '8px' }}>
            {t?.results?.missingInfoTitle || "Missing Input Information"}:
          </div>
          <ul style={{ paddingLeft: '20px', fontSize: '0.86rem', color: '#FAF8F0', lineHeight: 1.55 }}>
            {missing_information.map((item, idx) => (
              <li key={idx}>{translateBackend(item)}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Honest Scientific Notice & Limitations */}
      <div
        style={{
          padding: '18px 20px',
          background: 'rgba(23, 77, 53, 0.35)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(164, 212, 154, 0.25)'
        }}
      >
        <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FAF8F0', marginBottom: '8px' }}>
          {t?.results?.limitationsTitle || "Scientific Scope & Rearing Limitations"}:
        </div>
        <ul style={{ paddingLeft: '20px', fontSize: '0.84rem', color: '#A4D49A', lineHeight: 1.65 }}>
          {limitations &&
            limitations.map((lim, idx) => (
              <li key={idx}>{translateBackend(lim)}</li>
            ))}
          {leafResult?.limitations &&
            leafResult.limitations.map((lim, idx) => (
              <li key={`leaf-${idx}`}>{translateBackend(lim)}</li>
            ))}
        </ul>
      </div>
    </div>
  );
}
