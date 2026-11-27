'use client';
import { useLanguage } from '../context/LanguageContext';

export default function YieldPrediction({ yieldResult, t: propT }) {
  const { t: contextT, translateBackend } = useLanguage();
  const t = propT || contextT;

  if (!yieldResult) return null;

  const {
    success,
    estimated_cocoon_yield_kg,
    yield_range_min_kg,
    yield_range_max_kg,
    units,
    model_name,
    model_status,
    evaluation_metrics,
    features_used,
    disclaimer
  } = yieldResult;

  if (!success || estimated_cocoon_yield_kg === null) {
    return (
      <div
        className="glass-panel"
        style={{
          borderLeft: '4px solid var(--color-amber)',
          marginBottom: '20px'
        }}
      >
        <h3 style={{ fontSize: '1.2rem', color: '#FAF8F0', marginBottom: '8px' }}>
          {t?.yieldSection?.heading || t?.results?.yieldCardTitle || "Understand Your Mulberry Yield"}
        </h3>
        <p style={{ fontSize: '0.94rem', color: '#D4EDDA' }}>
          {translateBackend(model_status || "Model is currently waiting for input leaf quantity (kg).")}
        </p>
      </div>
    );
  }

  return (
    <div
      id="yield-prediction-result"
      className="glass-panel"
      style={{
        borderLeft: '4px solid #E5B842',
        marginBottom: '24px'
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid rgba(164, 212, 154, 0.2)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(229, 184, 66, 0.4) 0%, rgba(23, 77, 53, 0.8) 100%)',
              border: '1px solid rgba(247, 208, 112, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#F7D070'
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="20" x2="12" y2="10" />
              <line x1="18" y1="20" x2="18" y2="4" />
              <line x1="6" y1="20" x2="6" y2="16" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0' }}>
              {t?.yieldSection?.heading || t?.results?.yieldCardTitle || "Understand Your Mulberry Yield"}
            </h3>
            <div style={{ fontSize: '0.82rem', color: '#A4D49A' }}>
              {t?.yieldSection?.modelArchitecture || "Model Architecture:"} {translateBackend(model_name)}
            </div>
          </div>
        </div>

        <span className="chip chip-warning">
          {translateBackend(model_status)}
        </span>
      </div>

      {/* Hero Cocoon Yield Figure */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(247, 208, 112, 0.15) 0%, rgba(13, 40, 24, 0.6) 100%)',
          border: '1.5px solid rgba(247, 208, 112, 0.35)',
          borderRadius: 'var(--radius-md)',
          padding: '28px',
          textAlign: 'center',
          marginBottom: '20px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#F7D070', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {t?.yieldSection?.projectedHarvest || "Projected Fresh Green Cocoon Harvest"}
        </div>

        <div
          style={{
            fontSize: 'clamp(2.6rem, 5.5vw, 3.8rem)',
            fontWeight: 800,
            color: '#FAF8F0',
            lineHeight: 1.1,
            margin: '10px 0',
            textShadow: '0 4px 18px rgba(0,0,0,0.5)'
          }}
        >
          {estimated_cocoon_yield_kg.toFixed(1)}{' '}
          <span style={{ fontSize: '1.4rem', fontWeight: 600, color: '#F7D070' }}>
            {units ? units.split(' ')[0] : 'kg'}
          </span>
        </div>

        <div style={{ fontSize: '0.96rem', color: '#D4EDDA', fontWeight: 600 }}>
          {t?.yieldSection?.predictionRange || "Statistical Prediction Range:"}{' '}
          <strong style={{ color: '#F7D070' }}>
            {yield_range_min_kg} - {yield_range_max_kg} {units ? units.split(' ')[0] : 'kg'}
          </strong>
        </div>

        <div style={{ fontSize: '0.8rem', color: '#A4D49A', marginTop: '8px' }}>
          {t?.yieldSection?.inputBasis || "Input Basis:"} {features_used?.leaf_quantity_kg} kg {t?.yieldSection?.freshLeafBiomass || "fresh leaf biomass"} • {t?.yieldSection?.breed || "Breed:"} {translateBackend(features_used?.breed || 'Crossbreed (PM x CSR2)')}
        </div>
      </div>

      {/* Held-out Empirical Evaluation Metrics */}
      {evaluation_metrics && (
        <div
          style={{
            marginBottom: '16px',
            padding: '16px 20px',
            background: 'rgba(7, 23, 14, 0.55)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(164, 212, 154, 0.25)'
          }}
        >
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#FAF8F0', marginBottom: '10px' }}>
            {t?.yieldSection?.benchmarkValidation || "Model Benchmark Validation (Held-out 20% Evaluation Split):"}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
              gap: '12px',
              fontSize: '0.84rem'
            }}
          >
            <div>
              <span style={{ color: '#A4D49A' }}>MAE: </span>
              <strong style={{ color: '#FAF8F0' }}>±{evaluation_metrics.held_out_mae_kg} kg</strong>
            </div>
            <div>
              <span style={{ color: '#A4D49A' }}>RMSE: </span>
              <strong style={{ color: '#FAF8F0' }}>{evaluation_metrics.held_out_rmse_kg} kg</strong>
            </div>
            <div>
              <span style={{ color: '#A4D49A' }}>R² Score: </span>
              <strong style={{ color: '#FAF8F0' }}>{evaluation_metrics.held_out_r2}</strong>
            </div>
            <div>
              <span style={{ color: '#A4D49A' }}>{t?.yieldSection?.testBatches || "Test Batches:"} </span>
              <strong style={{ color: '#FAF8F0' }}>{evaluation_metrics.test_samples}</strong>
            </div>
          </div>

          {/* Linear Regression Baseline Comparison */}
          {yieldResult.linear_regression_comparison && (
            <div
              style={{
                marginTop: '12px',
                paddingTop: '10px',
                borderTop: '1px solid rgba(164, 212, 154, 0.2)',
                fontSize: '0.78rem',
                color: '#D4EDDA'
              }}
            >
              <strong style={{ color: '#F7D070' }}>Benchmark Baseline:</strong> Linear Regression on same benchmark split achieved MAE ±{yieldResult.linear_regression_comparison.held_out_mae_kg} kg (R² {yieldResult.linear_regression_comparison.held_out_r2}).
            </div>
          )}
        </div>
      )}

      {/* Honest Scientific Benchmark Disclaimer */}
      <div
        style={{
          padding: '14px 18px',
          background: 'rgba(217, 154, 50, 0.15)',
          border: '1.5px solid rgba(217, 154, 50, 0.4)',
          borderRadius: 'var(--radius-sm)',
          color: '#FFE29A',
          fontSize: '0.82rem',
          lineHeight: 1.6,
          marginBottom: '16px'
        }}
      >
        <strong>⚠️ EXPERIMENTAL NOTICE: </strong> {disclaimer || "Experimental yield estimate – not validated on real farm production records."}
      </div>

      {/* Model Limitations List */}
      {yieldResult.limitations && yieldResult.limitations.length > 0 && (
        <div
          style={{
            padding: '12px 16px',
            background: 'rgba(0, 0, 0, 0.2)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.76rem',
            color: '#B0BEC5',
            lineHeight: 1.5
          }}
        >
          <strong style={{ color: '#ECEFF1' }}>Yield Model Limitations & Field Realities:</strong>
          <ul style={{ margin: '6px 0 0 16px', padding: 0 }}>
            {yieldResult.limitations.map((lim, idx) => (
              <li key={idx} style={{ marginBottom: '3px' }}>{lim}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
