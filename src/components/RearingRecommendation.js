'use client';
import { useLanguage } from '../context/LanguageContext';

export default function RearingRecommendation({ recommendationResult, t: propT }) {
  const { t: contextT, translateBackend } = useLanguage();
  const t = propT || contextT;

  if (!recommendationResult) return null;

  const {
    success,
    status,
    recommended_capacity_dfls,
    estimated_larvae_count,
    suggested_action,
    primary_bottleneck,
    missing_information,
    climate_advisory
  } = recommendationResult;

  if (!success || recommended_capacity_dfls === null) {
    return (
      <div
        className="glass-panel"
        style={{
          borderLeft: '4px solid var(--color-amber)',
          marginBottom: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1.2rem', color: '#FAF8F0' }}>
            {t?.results?.recomCardTitle || "Central Silk Board Rearing Guidance"}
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

  const getBottleneckChip = (bottleneck) => {
    if (!bottleneck) return null;
    if (bottleneck.includes('Space') || bottleneck.includes('Overcrowd')) {
      return (
        <span className="chip chip-error">
          {t?.recommendationsSection?.traySpaceConstraint || "Limiting Constraint: Tray Space"}
        </span>
      );
    }
    if (bottleneck.includes('Leaf') || bottleneck.includes('Biomass') || bottleneck.includes('Availability')) {
      return (
        <span className="chip chip-info">
          {t?.recommendationsSection?.leafBiomassConstraint || "Limiting Constraint: Leaf Biomass"}
        </span>
      );
    }
    if (bottleneck.includes('Thermal') || bottleneck.includes('Temperature') || bottleneck.includes('Climate')) {
      return (
        <span className="chip chip-warning">
          {t?.recommendationsSection?.thermalClimateConstraint || "Limiting Constraint: Thermal Climate"}
        </span>
      );
    }
    return <span className="chip chip-warning">{translateBackend(bottleneck)}</span>;
  };

  return (
    <div
      id="recommendations-result"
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
              background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
              border: '1px solid rgba(164, 212, 154, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8BC34A'
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0' }}>
              {t?.results?.recomCardTitle || "Central Silk Board Rearing Guidance"}
            </h3>
            <div style={{ fontSize: '0.82rem', color: '#A4D49A' }}>
              {t?.recommendationsSection?.csbStandards || "Central Silk Board (CSB) Scientific Agronomy Standards"}
            </div>
          </div>
        </div>

        {getBottleneckChip(primary_bottleneck)}
      </div>

      {/* Recommended Capacity Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          marginBottom: '20px'
        }}
      >
        {/* DFLs Highlight */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(47, 118, 81, 0.4) 0%, rgba(13, 40, 24, 0.7) 100%)',
            border: '1.5px solid rgba(139, 195, 74, 0.4)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)'
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#8BC34A', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {t?.recommendationsSection?.recommendedBrushings || "RECOMMENDED BRUSHINGS"}
          </div>
          <div
            style={{
              fontSize: 'clamp(2.6rem, 4.5vw, 3.4rem)',
              fontWeight: 800,
              color: '#FAF8F0',
              lineHeight: 1.1,
              margin: '8px 0',
              textShadow: '0 2px 14px rgba(139, 195, 74, 0.5)'
            }}
          >
            {recommended_capacity_dfls}{' '}
            <span style={{ fontSize: '1.2rem', fontWeight: 600, color: '#8BC34A' }}>
              {t?.recommendationsSection?.dflsUnit || "DFLs"}
            </span>
          </div>
          <div style={{ fontSize: '0.8rem', color: '#D4EDDA' }}>
            {t?.recommendationsSection?.dflsDesc || "Disease-Free Layings (~450 eggs/DFL)"}
          </div>
        </div>

        {/* Larvae Count */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(23, 77, 53, 0.3) 0%, rgba(7, 23, 14, 0.7) 100%)',
            border: '1.5px solid rgba(164, 212, 154, 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)'
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#A4D49A', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {t?.recommendationsSection?.totalLarvae || "TOTAL ESTIMATED LARVAE"}
          </div>
          <div
            style={{
              fontSize: 'clamp(2.6rem, 4.5vw, 3.4rem)',
              fontWeight: 800,
              color: '#FAF8F0',
              lineHeight: 1.1,
              margin: '8px 0'
            }}
          >
            ~{estimated_larvae_count ? estimated_larvae_count.toLocaleString() : 'N/A'}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#D4EDDA' }}>
            {t?.recommendationsSection?.larvaeDesc || "Active 5th-instar caterpillars"}
          </div>
        </div>
      </div>

      {/* Suggested Action Box */}
      <div
        style={{
          padding: '18px 20px',
          background: 'rgba(7, 23, 14, 0.55)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(164, 212, 154, 0.25)',
          marginBottom: '16px'
        }}
      >
        <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#8BC34A', marginBottom: '6px' }}>
          {t?.recommendationsSection?.recommendedAction || "Recommended Agronomic Action:"}
        </div>
        <p style={{ fontSize: '0.96rem', color: '#FAF8F0', lineHeight: 1.6 }}>
          {translateBackend(suggested_action)}
        </p>
      </div>

      {/* Climate Advisory Callout if present */}
      {climate_advisory && (
        <div
          style={{
            padding: '14px 18px',
            background: 'rgba(23, 77, 53, 0.45)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(164, 212, 154, 0.3)',
            fontSize: '0.86rem',
            color: '#D4EDDA',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '16px'
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2">
            <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
          </svg>
          <span>
            <strong style={{ color: '#FAF8F0' }}>
              {t?.recommendationsSection?.climateAdvisoryTitle || "Climate Advisory:"}{' '}
            </strong>
            {translateBackend(climate_advisory)}
          </span>
        </div>
      )}

      {/* Breed Parameters & Instar Feeding Breakdown */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          marginBottom: '20px'
        }}
      >
        <div style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '12px 16px', borderRadius: '6px' }}>
          <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 700 }}>SILKWORM BREED</div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#FAF8F0', marginTop: '3px' }}>
            {recommendationResult.breed_used || 'Crossbreed (PM x CSR2)'}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '2px' }}>
            Norm: {recommendationResult.leaf_norm_per_dfl_kg || 11.5} kg leaf • {recommendationResult.space_norm_per_dfl_sqft || 4.5} sq ft/DFL
          </div>
        </div>

        <div style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '12px 16px', borderRadius: '6px' }}>
          <div style={{ fontSize: '0.72rem', color: '#81C784', fontWeight: 700 }}>CHAWKI STAGE (1st–2nd INSTAR)</div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#FAF8F0', marginTop: '3px' }}>
            {recommendationResult.chawki_leaf_kg !== null && recommendationResult.chawki_leaf_kg !== undefined
              ? `${recommendationResult.chawki_leaf_kg} kg leaf (4%)`
              : 'Approx 4% of total biomass'}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '2px' }}>
            High moisture tender chopped leaves under cover
          </div>
        </div>

        <div style={{ background: 'rgba(0, 0, 0, 0.3)', padding: '12px 16px', borderRadius: '6px' }}>
          <div style={{ fontSize: '0.72rem', color: '#FCD34D', fontWeight: 700 }}>LATE AGE (4th–5th INSTAR)</div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#FAF8F0', marginTop: '3px' }}>
            {recommendationResult.late_age_leaf_kg !== null && recommendationResult.late_age_leaf_kg !== undefined
              ? `${recommendationResult.late_age_leaf_kg} kg leaf (87%)`
              : 'Approx 87% of total biomass'}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '2px' }}>
            Peak feeding: 5th instar consumes 70% alone
          </div>
        </div>
      </div>

      {/* Mathematical Transparency: Why This Recommendation */}
      {recommendationResult.why_this_recommendation && recommendationResult.why_this_recommendation.length > 0 && (
        <div
          style={{
            padding: '16px 20px',
            background: 'rgba(7, 23, 14, 0.65)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(164, 212, 154, 0.25)',
            marginBottom: '16px'
          }}
        >
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#8BC34A', marginBottom: '8px', letterSpacing: '0.04em' }}>
            WHY THIS RECOMMENDATION? (CENTRAL SILK BOARD MATHEMATICAL AUDIT)
          </div>
          <ol style={{ paddingLeft: '20px', fontSize: '0.84rem', color: '#D4EDDA', lineHeight: 1.6, margin: 0 }}>
            {recommendationResult.why_this_recommendation.map((step, idx) => (
              <li key={idx} style={{ marginBottom: '6px' }}>
                {translateBackend(step)}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Limitations and Extension Advice */}
      {recommendationResult.limitations && recommendationResult.limitations.length > 0 && (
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
          <strong style={{ color: '#ECEFF1' }}>Sericulture Farm Operational Guidance:</strong>
          <ul style={{ margin: '6px 0 0 16px', padding: 0 }}>
            {recommendationResult.limitations.map((lim, idx) => (
              <li key={idx} style={{ marginBottom: '3px' }}>{lim}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
