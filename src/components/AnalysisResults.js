'use client';
import ClimateCard from './ClimateCard';
import YieldPrediction from './YieldPrediction';
import RearingRecommendation from './RearingRecommendation';
import ExplanationPanel from './ExplanationPanel';
import YoloVisualization from './YoloVisualization';
import { useLanguage } from '../context/LanguageContext';

export default function AnalysisResults({
  leafResult,
  climateResult,
  yieldResult,
  recommendationResult,
  imageSrc,
  t: propT
}) {
  const { t: contextT, translateBackend, lang } = useLanguage();
  const t = propT || contextT;

  const hasAnyResult = leafResult || climateResult || yieldResult || recommendationResult;

  if (!hasAnyResult) {
    return (
      <div
        className="glass-panel"
        style={{
          border: '1.5px dashed rgba(164, 212, 154, 0.35)',
          padding: '60px 24px',
          textAlign: 'center',
          color: '#D4EDDA'
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'rgba(23, 77, 53, 0.6)',
            border: '1px solid rgba(164, 212, 154, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto',
            color: '#8BC34A'
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <h4 style={{ fontSize: '1.2rem', color: '#FAF8F0', marginBottom: '8px', fontWeight: 700 }}>
          {t?.results?.title || "Analysis Results & Farm Intelligence"}
        </h4>
        <p style={{ fontSize: '0.94rem', maxWidth: '480px', margin: '0 auto', color: '#A4D49A' }}>
          {t?.results?.noResultsYet || "No analysis has been run yet. Select your district or upload a leaf photo and click 'Run Complete AI Analysis' above."}
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* 1. Mulberry Leaf Image Analysis Results Card */}
      {leafResult && leafResult.success && (
        <div
          id="leaf-analysis-result"
          className="glass-panel"
          style={{
            borderLeft: '4px solid #8BC34A'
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
              marginBottom: '18px',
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
                  background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
                  border: '1px solid rgba(164, 212, 154, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#8BC34A'
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0' }}>
                  {t?.results?.leafCardTitle || "Mulberry Foliage Visual Spectrum"}
                </h3>
                <div style={{ fontSize: '0.82rem', color: '#A4D49A' }}>
                  {t?.leafSection?.decodedRes || "Decoded Resolution"}: {leafResult.validation?.width} × {leafResult.validation?.height} px • Format: {leafResult.validation?.format}
                </div>
              </div>
            </div>

            <span className={`chip ${leafResult.disease_diagnosis ? (leafResult.disease_diagnosis.safe_for_silkworms ? 'chip-success' : 'chip-danger') : 'chip-warning'}`}>
              {translateBackend(leafResult.disease_diagnosis ? leafResult.disease_diagnosis.predicted_class : (leafResult.analysis_mode ? leafResult.analysis_mode.split('—')[0].trim() : 'DEMO MODE'))}
            </span>
          </div>

          {/* Genuine Scientific Methodology Notice */}
          <div
            style={{
              padding: '12px 18px',
              background: 'rgba(217, 154, 50, 0.12)',
              border: '1px solid rgba(217, 154, 50, 0.35)',
              borderRadius: 'var(--radius-sm)',
              color: '#FFE29A',
              fontSize: '0.84rem',
              marginBottom: '22px',
              lineHeight: 1.55
            }}
          >
            <strong>{t?.leafSection?.cvNotice || "Computer Vision Notice:"} </strong> {translateBackend(leafResult.analysis_mode)}
          </div>

          {/* Dedicated Two-Stage YOLO Foliar Lesion Spatial Localization Card */}
          {leafResult.yolo_detection && (
            <YoloVisualization
              imageSrc={imageSrc}
              yoloDetection={leafResult.yolo_detection}
              diseaseDiagnosis={leafResult.disease_diagnosis}
              auxiliaryFeatures={leafResult.auxiliary_features}
              t={t}
              translateBackend={translateBackend}
            />
          )}

          {/* Dedicated Mulberry Disease Diagnosis Card */}
          {leafResult.disease_diagnosis && (
            <div
              style={{
                marginBottom: '24px',
                padding: '22px',
                borderRadius: 'var(--radius-sm)',
                background: leafResult.disease_diagnosis.is_uncertain
                  ? 'linear-gradient(135deg, rgba(160, 100, 20, 0.85) 0%, rgba(80, 45, 10, 0.9) 100%)'
                  : leafResult.disease_diagnosis.safe_for_silkworms
                  ? 'linear-gradient(135deg, rgba(23, 77, 53, 0.75) 0%, rgba(7, 35, 20, 0.85) 100%)'
                  : 'linear-gradient(135deg, rgba(120, 30, 20, 0.75) 0%, rgba(55, 15, 12, 0.85) 100%)',
                border: leafResult.disease_diagnosis.is_uncertain
                  ? '1.5px solid rgba(255, 179, 0, 0.7)'
                  : leafResult.disease_diagnosis.safe_for_silkworms
                  ? '1.5px solid rgba(139, 195, 74, 0.55)'
                  : '1.5px solid rgba(239, 83, 80, 0.65)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)'
              }}
            >
              {/* Top Header of Diagnosis */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '14px',
                  marginBottom: '16px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: leafResult.disease_diagnosis.is_uncertain
                          ? '#FCD34D'
                          : leafResult.disease_diagnosis.safe_for_silkworms
                          ? '#A4D49A'
                          : '#FFCDD2'
                      }}
                    >
                      {t?.leafSection?.diseaseDiagnosisTitle || "Mulberry Foliage Disease Diagnosis"}
                    </span>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.15)',
                        color: '#FAF8F0'
                      }}
                    >
                      {t?.leafSection?.benchmarkAccuracy || "97.21% Accuracy"}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#FAF8F0', margin: 0 }}>
                    {translateBackend(leafResult.disease_diagnosis.predicted_class)}
                  </h4>
                  <div style={{ fontSize: '0.84rem', color: '#D4EDDA', fontStyle: 'italic', marginTop: '3px' }}>
                    {t?.leafSection?.causalPathogen || "Causal Pathogen:"} <strong>{translateBackend(leafResult.disease_diagnosis.pathogen)}</strong>
                  </div>
                </div>

                {/* Feeding Safety Badge */}
                <div>
                  {leafResult.disease_diagnosis.is_uncertain ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        background: 'rgba(217, 119, 6, 0.9)',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: '1px solid #FBBF24'
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FAF8F0" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF' }}>
                          INCONCLUSIVE — CONSULT EXPERT
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#FEF3C7' }}>
                          Do Not Feed Without Extension Verification
                        </div>
                      </div>
                    </div>
                  ) : leafResult.disease_diagnosis.safe_for_silkworms ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        background: 'rgba(46, 125, 50, 0.9)',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: '1px solid #81C784'
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FAF8F0" strokeWidth="2.5">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF' }}>
                          {t?.leafSection?.safeToFeed || "SAFE FOR SILKWORMS"}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#E8F5E9' }}>
                          {t?.leafSection?.safeInstars || "All Instars (Chawki & Late Age)"}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        background: 'rgba(198, 40, 40, 0.9)',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: '1px solid #EF5350'
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FAF8F0" strokeWidth="2.5">
                        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                      </svg>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF' }}>
                          {t?.leafSection?.unsafeToFeed || "HAZARDOUS FOR SILKWORMS"}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#FFEBEE' }}>
                          {t?.leafSection?.unsafeInstars || "Do Not Feed 1st–4th Instars"}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Treatment & Action Box */}
              <div
                style={{
                  padding: '14px 18px',
                  background: 'rgba(0, 0, 0, 0.35)',
                  borderRadius: '6px',
                  marginBottom: '16px',
                  borderLeft: `4px solid ${
                    leafResult.disease_diagnosis.is_uncertain
                      ? '#F59E0B'
                      : leafResult.disease_diagnosis.safe_for_silkworms
                      ? '#8BC34A'
                      : '#EF5350'
                  }`
                }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#A4D49A', marginBottom: '4px' }}>
                  {t?.leafSection?.treatmentAdvisory || "Pathological Treatment Advisory:"}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#FAF8F0', lineHeight: 1.55 }}>
                  {translateBackend(leafResult.disease_diagnosis.treatment_action)}
                </div>
              </div>

              {/* Explainable Symptoms Box */}
              {leafResult.disease_diagnosis.visible_symptom_information && (
                <div
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(0, 0, 0, 0.25)',
                    borderRadius: '6px',
                    marginBottom: '14px',
                    borderLeft: '4px solid #64B5F6'
                  }}
                >
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#90CAF9', marginBottom: '3px' }}>
                    Visual Reflectance & Explainable Features:
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#FAF8F0', lineHeight: 1.5 }}>
                    {translateBackend(leafResult.disease_diagnosis.visible_symptom_information)}
                  </div>
                </div>
              )}

              {/* Recommended Next Action Box */}
              {leafResult.disease_diagnosis.recommended_next_action && (
                <div
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(0, 0, 0, 0.25)',
                    borderRadius: '6px',
                    marginBottom: '16px',
                    borderLeft: '4px solid #81C784'
                  }}
                >
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#A5D6A7', marginBottom: '3px' }}>
                    Recommended Next Action:
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#FAF8F0', lineHeight: 1.5 }}>
                    {translateBackend(leafResult.disease_diagnosis.recommended_next_action)}
                  </div>
                </div>
              )}

              {/* Confidence & Probability Breakdown */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                  gap: '12px'
                }}
              >
                <div style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '12px', borderRadius: '6px' }}>
                  <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 700 }}>
                    {t?.leafSection?.diagnosticConfidence || "Confidence"}
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FAF8F0', marginTop: '2px' }}>
                    {(leafResult.disease_diagnosis.confidence_score * 100).toFixed(1)}%
                  </div>
                </div>

                {leafResult.disease_diagnosis.class_probabilities &&
                  Object.entries(leafResult.disease_diagnosis.class_probabilities).map(([cName, prob]) => (
                    <div key={cName} style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '12px', borderRadius: '6px' }}>
                      <div
                        style={{
                          fontSize: '0.72rem',
                          color: '#D4EDDA',
                          fontWeight: 600,
                          textOverflow: 'ellipsis',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {translateBackend(cName)}
                      </div>
                      <div
                        style={{
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          color: cName === leafResult.disease_diagnosis.predicted_class ? '#8BC34A' : '#BAC8B7',
                          marginTop: '2px'
                        }}
                      >
                        {(prob * 100).toFixed(1)}%
                      </div>
                      <div
                        style={{
                          width: '100%',
                          height: '5px',
                          background: 'rgba(255,255,255,0.12)',
                          borderRadius: '3px',
                          marginTop: '6px',
                          overflow: 'hidden'
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.round(prob * 100)}%`,
                            height: '100%',
                            background: cName === leafResult.disease_diagnosis.predicted_class ? '#8BC34A' : '#78909C',
                            borderRadius: '3px'
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>

              {/* Known Limitations Notice */}
              {leafResult.disease_diagnosis.known_limitations && leafResult.disease_diagnosis.known_limitations.length > 0 && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '12px 16px',
                    background: 'rgba(0, 0, 0, 0.2)',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    color: '#B0BEC5',
                    lineHeight: 1.5
                  }}
                >
                  <strong style={{ color: '#ECEFF1' }}>Model Boundaries & Sericulture Pathological Limitations:</strong>
                  <ul style={{ margin: '6px 0 0 16px', padding: 0 }}>
                    {leafResult.disease_diagnosis.known_limitations.map((lim, idx) => (
                      <li key={idx} style={{ marginBottom: '3px' }}>{lim}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Visual Measurements Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '14px',
              marginBottom: '22px'
            }}
          >
            {/* Green Surface Coverage */}
            <div
              style={{
                background: 'rgba(7, 23, 14, 0.55)',
                border: '1px solid rgba(164, 212, 154, 0.25)',
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#A4D49A', letterSpacing: '0.04em' }}>
                {t?.leafSection?.greenCoverage || "GREEN COVERAGE"}
              </div>
              <div
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  color: '#8BC34A',
                  margin: '4px 0'
                }}
              >
                {leafResult.vegetation_indices?.green_leaf_coverage_ratio}%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#D4EDDA' }}>
                {t?.leafSection?.chlorophyllSpectrum || "Chlorophyll Spectrum"}
              </div>
            </div>

            {/* Excess Green Index (ExG) */}
            <div
              style={{
                background: 'rgba(7, 23, 14, 0.55)',
                border: '1px solid rgba(164, 212, 154, 0.25)',
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#A4D49A', letterSpacing: '0.04em' }}>
                {t?.leafSection?.exgIndex || "EXG INDEX"}
              </div>
              <div
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  color: '#FAF8F0',
                  margin: '4px 0'
                }}
              >
                {leafResult.vegetation_indices?.excess_green_index > 0
                  ? `+${leafResult.vegetation_indices.excess_green_index}`
                  : leafResult.vegetation_indices?.excess_green_index}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#D4EDDA' }}>
                {t?.leafSection?.normalizedExg || "Normalized 2G - R - B"}
              </div>
            </div>

            {/* Discoloration / Non-green Ratio */}
            <div
              style={{
                background: 'rgba(7, 23, 14, 0.55)',
                border: '1px solid rgba(164, 212, 154, 0.25)',
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#A4D49A', letterSpacing: '0.04em' }}>
                {t?.leafSection?.nonGreenRatio || "NON-GREEN RATIO"}
              </div>
              <div
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  color: '#F7D070',
                  margin: '4px 0'
                }}
              >
                {leafResult.vegetation_indices?.estimated_non_green_ratio}%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#D4EDDA' }}>
                {t?.leafSection?.chlorosisShadow || "Chlorosis / Shadow"}
              </div>
            </div>

            {/* HSV Hue Center */}
            <div
              style={{
                background: 'rgba(7, 23, 14, 0.55)',
                border: '1px solid rgba(164, 212, 154, 0.25)',
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#A4D49A', letterSpacing: '0.04em' }}>
                {t?.leafSection?.hsvHueCenter || "HSV HUE CENTER"}
              </div>
              <div
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  color: '#FAF8F0',
                  margin: '4px 0'
                }}
              >
                {leafResult.color_statistics?.mean_hsv?.[0]}°
              </div>
              <div style={{ fontSize: '0.72rem', color: '#D4EDDA' }}>
                {t?.leafSection?.saturation || "Saturation:"} {leafResult.color_statistics?.mean_hsv?.[1]}%
              </div>
            </div>
          </div>

          {/* Extracted Dominant Color Swatches */}
          {leafResult.dominant_colors && leafResult.dominant_colors.length > 0 && (
            <div style={{ marginBottom: '22px' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#FAF8F0', marginBottom: '10px' }}>
                {t?.leafSection?.dominantSwatches || "Dominant Extracted Pigment Swatches:"}
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {leafResult.dominant_colors.map((col, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 14px',
                      background: 'rgba(7, 23, 14, 0.6)',
                      border: '1px solid rgba(164, 212, 154, 0.25)',
                      borderRadius: 'var(--radius-sm)'
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: '18px',
                        height: '18px',
                        borderRadius: '4px',
                        backgroundColor: col.hex,
                        border: '1px solid rgba(255,255,255,0.2)'
                      }}
                    />
                    <span style={{ fontSize: '0.82rem', fontFamily: 'monospace', fontWeight: 600, color: '#FAF8F0' }}>
                      {col.hex}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: '#A4D49A' }}>({col.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Computed Observations */}
          {leafResult.observations && leafResult.observations.length > 0 && (
            <div
              style={{
                padding: '16px 20px',
                background: 'rgba(23, 77, 53, 0.45)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(164, 212, 154, 0.3)'
              }}
            >
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FAF8F0', marginBottom: '8px' }}>
                {t?.leafSection?.cvObservations || "Computer Vision Observations:"}
              </div>
              <ul style={{ paddingLeft: '20px', fontSize: '0.86rem', color: '#D4EDDA', lineHeight: 1.65 }}>
                {leafResult.observations.map((obs, idx) => (
                  <li key={idx}>{translateBackend(obs)}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* 2. Climate Information Card */}
      <ClimateCard climateResult={climateResult} t={t} />

      {/* 3. Yield Estimation Card */}
      <YieldPrediction yieldResult={yieldResult} t={t} />

      {/* 4. Rearing Recommendations Card */}
      <RearingRecommendation recommendationResult={recommendationResult} t={t} />

      {/* 5. Explainable Reasoning Breakdown */}
      <ExplanationPanel
        recommendationResult={recommendationResult}
        leafResult={leafResult}
        t={t}
      />
    </div>
  );
}
