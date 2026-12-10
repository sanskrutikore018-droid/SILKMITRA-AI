'use client';
import { useLanguage } from '../context/LanguageContext';

export default function YieldPrediction({ yieldResult, t: propT }) {
  const { t: contextT, translateBackend } = useLanguage();
  const t = propT || contextT;

  if (!yieldResult) return null;

  const {
    success,
    recommended_silkworm_count,
    recommended_silkworms,
    leaf_limited_capacity,
    leaf_supported_silkworms,
    space_limited_capacity,
    space_supported_silkworms,
    limiting_factor,
    limiting_resource,
    limiting_resource_code,
    breed_used,
    inputs_summary,
    inputs_used,
    calculation_metadata,
    calculation_explanation,
    explanation,
    why_this_recommendation,
    climate_advisory,
    assumptions_and_limitations,
    limitations,
    disclaimer
  } = yieldResult;

  const primarySilkwormCount = recommended_silkworm_count ?? recommended_silkworms;
  const leafCapacity = leaf_limited_capacity ?? leaf_supported_silkworms;
  const spaceCapacity = space_limited_capacity ?? space_supported_silkworms;
  const limitingText = limiting_factor ?? limiting_resource;
  const activeBreed = breed_used ?? inputs_summary?.silkworm_breed ?? inputs_used?.target_breed ?? 'Crossbreed (PM x CSR2)';
  const explanationSteps = calculation_explanation ?? explanation ?? why_this_recommendation;
  const displayLeafKg = inputs_summary?.available_leaf_kg ?? inputs_used?.mulberry_leaf_quantity_kg;
  const displaySpaceSqft = inputs_summary?.rearing_space_sqft ?? inputs_used?.rearing_space_sqft;
  const activeLimitations = assumptions_and_limitations ?? limitations;
  const activeDisclaimer = disclaimer || "User-defined calculation rule: floor(min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)). Not yet independently validated with field harvest data.";

  if (!success || primarySilkwormCount === null || primarySilkwormCount === undefined) {
    return (
      <div
        className="glass-panel"
        style={{
          borderLeft: '4px solid var(--color-amber)',
          marginBottom: '20px'
        }}
      >
        <h3 style={{ fontSize: '1.2rem', color: '#FAF8F0', marginBottom: '8px' }}>
          {t?.yieldSection?.heading || "How Many Silkworms Should I Rear?"}
        </h3>
        <p style={{ fontSize: '0.94rem', color: '#D4EDDA' }}>
          {translateBackend(calculation_metadata?.ml_model_status || yieldResult?.suggested_action || t?.yieldSection?.awaitingInputsMsg || "Enter available mulberry leaf quantity (kg), rearing shed area (sq ft), and silkworm breed to compute capacity.")}
        </p>
      </div>
    );
  }

  const lowerLimiting = (limitingText || '').toLowerCase();
  const isLeafLimited = limiting_resource_code === 'leaf' || (lowerLimiting.includes('leaf') && !lowerLimiting.includes('aligned'));
  const isSpaceLimited = limiting_resource_code === 'space' || ((lowerLimiting.includes('space') || lowerLimiting.includes('area') || lowerLimiting.includes('shed')) && !lowerLimiting.includes('aligned'));

  return (
    <div
      id="yield-prediction-result"
      className="glass-panel"
      style={{
        borderLeft: '4px solid #8BC34A',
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
              background: 'linear-gradient(135deg, rgba(139, 195, 74, 0.35) 0%, rgba(23, 77, 53, 0.85) 100%)',
              border: '1px solid rgba(164, 212, 154, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8BC34A'
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0' }}>
              {t?.yieldSection?.featureTitle || "Silkworm Rearing Capacity"}
            </h3>
            <div style={{ fontSize: '0.82rem', color: '#A4D49A' }}>
              {t?.yieldSection?.modelArchitecture || "Calculation Engine:"} {translateBackend(calculation_metadata?.calculation_mode || "User-Defined Rearing Capacity Formula")}
            </div>
          </div>
        </div>

        <span className={`chip ${isSpaceLimited ? 'chip-warning' : 'chip-success'}`}>
          {t?.yieldSection?.limitingFactorLabel || "Limiting Factor:"} {translateBackend(limitingText)}
        </span>
      </div>

      {/* PRIMARY WHOLE-NUMBER SILKWORM CAPACITY DISPLAY */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(139, 195, 74, 0.18) 0%, rgba(13, 40, 24, 0.78) 100%)',
          border: '1.5px solid rgba(164, 212, 154, 0.45)',
          borderRadius: 'var(--radius-md)',
          padding: '32px 24px',
          textAlign: 'center',
          marginBottom: '20px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#F7D070', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {t?.yieldSection?.projectedHarvest || "MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)"}
        </div>

        <div
          data-testid="recommended-silkworms-value"
          style={{
            fontSize: 'clamp(2.8rem, 6vw, 4.2rem)',
            fontWeight: 800,
            color: '#FAF8F0',
            lineHeight: 1.08,
            margin: '12px 0 4px 0',
            textShadow: '0 4px 18px rgba(0,0,0,0.5)'
          }}
        >
          {Math.trunc(Number(primarySilkwormCount)).toLocaleString()}
        </div>

        <div
          data-testid="recommended-silkworms-unit"
          style={{
            fontSize: '1.15rem',
            fontWeight: 800,
            color: '#8BC34A',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '14px'
          }}
        >
          {t?.yieldSection?.silkwormsUnit || "INDIVIDUAL SILKWORMS"}
        </div>

        <div style={{ fontSize: '0.84rem', color: '#D4EDDA', marginTop: '8px', lineHeight: 1.6 }}>
          {t?.yieldSection?.inputBasis || "Input Summary:"}{' '}
          <strong style={{ color: '#FAF8F0' }}>{displayLeafKg} kg</strong> {t?.yieldSection?.freshLeafBiomass || "mulberry leaf"} •{' '}
          {displaySpaceSqft !== undefined && displaySpaceSqft !== null && (
            <>
              <strong style={{ color: '#FAF8F0' }}>{displaySpaceSqft} {t?.yieldSection?.sqftUnit || "sq ft"}</strong> {t?.yieldSection?.floorSpaceSummary || "shed area"} •{' '}
            </>
          )}
          {t?.yieldSection?.breed || "Breed:"} <strong style={{ color: '#FAF8F0' }}>{translateBackend(activeBreed)}</strong>
        </div>
        <div style={{ fontSize: '0.76rem', color: '#A4D49A', marginTop: '4px' }}>
          {t?.yieldSection?.breedNote || "Selected breed is stored for context; breed selection does not change this active calculation."}
        </div>
      </div>

      {/* Dual Resource Constraint Breakdown (Supporting Metrics Only) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
          gap: '14px',
          marginBottom: '18px'
        }}
      >
        <div
          style={{
            padding: '16px',
            borderRadius: 'var(--radius-sm)',
            background: isLeafLimited ? 'rgba(247, 208, 112, 0.12)' : 'rgba(7, 23, 14, 0.6)',
            border: isLeafLimited ? '1.5px solid rgba(247, 208, 112, 0.5)' : '1px solid rgba(164, 212, 154, 0.25)'
          }}
        >
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: isLeafLimited ? '#F7D070' : '#A4D49A', textTransform: 'uppercase', marginBottom: '6px' }}>
            {t?.yieldSection?.leafCapacityTitle || "Leaf-Supported Capacity"} {isLeafLimited ? `(${t?.yieldSection?.limitingTag || "Limiting"})` : ''}
          </div>
          <div data-testid="leaf-limited-capacity" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FAF8F0' }}>
            {Math.trunc(Number(leafCapacity)).toLocaleString()} {t?.dashboard?.worms || "silkworms"}
          </div>
          <div style={{ fontSize: '0.76rem', color: '#D4EDDA', marginTop: '4px' }}>
            {t?.yieldSection?.leafNormSummary || "Formula: (Leaf kg / 1,100) × 50,000"}
          </div>
        </div>

        {spaceCapacity !== null && spaceCapacity !== undefined && (
          <div
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-sm)',
              background: isSpaceLimited ? 'rgba(247, 208, 112, 0.12)' : 'rgba(7, 23, 14, 0.6)',
              border: isSpaceLimited ? '1.5px solid rgba(247, 208, 112, 0.5)' : '1px solid rgba(164, 212, 154, 0.25)'
            }}
          >
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: isSpaceLimited ? '#F7D070' : '#A4D49A', textTransform: 'uppercase', marginBottom: '6px' }}>
              {t?.yieldSection?.spaceCapacityTitle || "Space-Supported Capacity"} {isSpaceLimited ? `(${t?.yieldSection?.limitingTag || "Limiting"})` : ''}
            </div>
            <div data-testid="space-limited-capacity" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FAF8F0' }}>
              {Math.trunc(Number(spaceCapacity)).toLocaleString()} {t?.dashboard?.worms || "silkworms"}
            </div>
            <div style={{ fontSize: '0.76rem', color: '#D4EDDA', marginTop: '4px' }}>
              {t?.yieldSection?.spaceNormSummary || "Formula: (Shed Area sq ft / 400) × 50,000"}
            </div>
          </div>
        )}
      </div>

      {/* Step-by-Step Recommendation Explanation */}
      {explanationSteps && explanationSteps.length > 0 && (
        <div
          style={{
            marginBottom: '16px',
            padding: '16px 20px',
            background: 'rgba(7, 23, 14, 0.55)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(164, 212, 154, 0.25)'
          }}
        >
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FAF8F0', marginBottom: '10px' }}>
            {t?.yieldSection?.explanationTitle || "Explanation of the Recommendation:"}
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.84rem', color: '#D4EDDA', lineHeight: 1.6 }}>
            {explanationSteps.map((step, idx) => (
              <li key={idx} style={{ marginBottom: '6px' }}>{translateBackend(step)}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Optional Climate Advisory */}
      {climate_advisory && (
        <div
          style={{
            padding: '12px 16px',
            background: 'rgba(217, 154, 50, 0.14)',
            border: '1px solid rgba(247, 208, 112, 0.4)',
            borderRadius: 'var(--radius-sm)',
            color: '#FFE29A',
            fontSize: '0.82rem',
            lineHeight: 1.55,
            marginBottom: '16px'
          }}
        >
          <strong>{t?.yieldSection?.climateAdvisoryLabel || "🌡️ Microclimate Advisory:"} </strong>
          {translateBackend(climate_advisory)}
        </div>
      )}

      {/* User-Defined Formula & Validation Status Notice */}
      <div
        style={{
          padding: '14px 18px',
          background: 'rgba(47, 118, 81, 0.18)',
          border: '1.5px solid rgba(164, 212, 154, 0.35)',
          borderRadius: 'var(--radius-sm)',
          color: '#D4EDDA',
          fontSize: '0.82rem',
          lineHeight: 1.6,
          marginBottom: '16px'
        }}
      >
        <strong style={{ color: '#F7D070' }}>{t?.yieldSection?.experimentalNotice || "📘 USER-DEFINED CALCULATION NOTICE:"} </strong>
        {translateBackend(activeDisclaimer)}
      </div>

      {/* Assumptions & Limitations */}
      {activeLimitations && activeLimitations.length > 0 && (
        <div
          style={{
            padding: '12px 16px',
            background: 'rgba(0, 0, 0, 0.25)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.78rem',
            color: '#B0BEC5',
            lineHeight: 1.55
          }}
        >
          <strong style={{ color: '#ECEFF1' }}>{t?.yieldSection?.limitationsTitle || "Important Assumptions & Limitations:"}</strong>
          <ul style={{ margin: '6px 0 0 16px', padding: 0 }}>
            {activeLimitations.map((lim, idx) => (
              <li key={idx} style={{ marginBottom: '4px' }}>{translateBackend(lim)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
