'use client';
import { useLanguage } from '../context/LanguageContext';

export default function ClimateCard({ climateResult, t: propT }) {
  const { t: contextT, translateBackend } = useLanguage();
  const t = propT || contextT;

  if (!climateResult) return null;

  const { success, data, message, provider_status } = climateResult;

  if (!success || !data) {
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
            {t?.results?.climateCardTitle || "Sericulture Microclimate Assessment"}
          </h3>
          <span className="chip chip-warning">
            {t?.climateSection?.source || "Provider Status"}: {translateBackend(provider_status || 'Unavailable')}
          </span>
        </div>
        <p style={{ fontSize: '0.94rem', color: '#D4EDDA', marginBottom: '8px' }}>
          {translateBackend(message || "Live climate data is currently unavailable. Using standard district approximations.")}
        </p>
      </div>
    );
  }

  const {
    location_name,
    temperature_c,
    relative_humidity_pct,
    weather_condition,
    wind_speed_kmh,
    precipitation_mm,
    source,
    retrieval_time,
    rearing_suitability
  } = data;

  const getStatusChip = (status) => {
    if (status === 'Optimal') {
      return <span className="chip chip-success">{t?.results?.optimal || "Optimal Microclimate"}</span>;
    }
    if (status === 'Suboptimal') {
      return <span className="chip chip-warning">{t?.results?.suboptimal || "Suboptimal Microclimate"}</span>;
    }
    return <span className="chip chip-error">{t?.results?.challenging || "Thermal / Humidity Stress"}</span>;
  };

  return (
    <div
      id="climate-analysis-result"
      className="glass-panel"
      style={{
        borderLeft: '4px solid #3E9154',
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
              <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: '#FAF8F0' }}>
              {t?.results?.climateCardTitle || "Sericulture Microclimate Assessment"}
            </h3>
            <div style={{ fontSize: '0.82rem', color: '#A4D49A' }}>
              {t?.climateSection?.station || "Station"}: <strong style={{ color: '#FAF8F0' }}>{translateBackend(location_name)}</strong> • {t?.climateSection?.source || "Source"}: {source?.includes('Fallback') ? (t?.climateSection?.sourceOffline || "District Historical Benchmark (Offline Fallback)") : source?.includes('Cached') ? (t?.climateSection?.sourceCached || "Cached Observations") : (t?.climateSection?.sourceLive || `${translateBackend(source)} (Open-Meteo)`)}
            </div>
          </div>
        </div>

        {rearing_suitability && getStatusChip(rearing_suitability.status)}
      </div>

      {/* Rapid Leaf Desiccation Risk Banner */}
      {rearing_suitability && rearing_suitability.rapid_drying_risk && (
        <div
          style={{
            padding: '12px 18px',
            background: 'rgba(239, 68, 68, 0.2)',
            border: '1.5px solid #EF4444',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '18px',
            color: '#FEE2E2',
            fontSize: '0.86rem',
            lineHeight: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5">
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
          <div>
            <strong>{t?.climateSection?.lowHumidityAlertTitle || "CRITICAL LOW HUMIDITY WARNING:"}</strong>{' '}
            {t?.climateSection?.lowHumidityAlertText || "Ambient relative humidity is below 60%. Outdoor dryness causes rapid foliar withering and feeding rejection. Protect chawki beds under paraffin paper and maintain rearing room humidity with wet gunny curtains!"}
          </div>
        </div>
      )}

      {/* Main Meteorological Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 135px), 1fr))',
          gap: '14px',
          marginBottom: '20px'
        }}
      >
        {/* Temperature Reading */}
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
            {t?.climateSection?.temperature || "TEMPERATURE"}
          </div>
          <div
            style={{
              fontSize: '1.8rem',
              fontWeight: 800,
              color: '#FAF8F0',
              margin: '4px 0'
            }}
          >
            {typeof temperature_c === 'number' ? `${temperature_c.toFixed(1)}°C` : (t?.common?.na || 'N/A')}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#8BC34A' }}>
            {t?.climateSection?.optimalTemp || "Optimal: 23° - 28°C"}
          </div>
        </div>

        {/* Humidity Reading */}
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
            {t?.climateSection?.humidity || "HUMIDITY"}
          </div>
          <div
            style={{
              fontSize: '1.8rem',
              fontWeight: 800,
              color: '#64B5F6',
              margin: '4px 0'
            }}
          >
            {typeof relative_humidity_pct === 'number' ? `${relative_humidity_pct.toFixed(0)}%` : (t?.common?.na || 'N/A')}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#8BC34A' }}>
            {t?.climateSection?.optimalHumidity || "Optimal: 70% - 85%"}
          </div>
        </div>

        {/* Weather Condition */}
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
            {t?.climateSection?.condition || "CONDITION"}
          </div>
          <div
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              color: '#FAF8F0',
              margin: '6px 0 2px 0'
            }}
          >
            {translateBackend(weather_condition || 'Clear Foliage')}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#D4EDDA' }}>
            {t?.climateSection?.precipitation || "Precipitation:"} {precipitation_mm ?? 0} mm
          </div>
        </div>

        {/* Wind Speed */}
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
            {t?.climateSection?.windSpeed || "WIND SPEED"}
          </div>
          <div
            style={{
              fontSize: '1.6rem',
              fontWeight: 800,
              color: '#FAF8F0',
              margin: '4px 0'
            }}
          >
            {typeof wind_speed_kmh === 'number' ? `${wind_speed_kmh} ${t?.climateSection?.kmhUnit || 'km/h'}` : (t?.climateSection?.calm || 'Calm')}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#D4EDDA' }}>
            {t?.climateSection?.naturalVentilation || "Natural Bed Ventilation"}
          </div>
        </div>
      </div>

      {/* Sericulture Microclimate Agronomic Advisory */}
      {rearing_suitability && rearing_suitability.advisory_notes && rearing_suitability.advisory_notes.length > 0 && (
        <div
          style={{
            padding: '16px 20px',
            background: 'rgba(23, 77, 53, 0.45)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(164, 212, 154, 0.3)',
            marginBottom: '16px'
          }}
        >
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FAF8F0', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#8BC34A' }} />
            {t?.climateSection?.microclimateAdvisory || "Microclimate Agronomic Analysis:"}
          </div>
          <ul style={{ paddingLeft: '20px', fontSize: '0.86rem', color: '#D4EDDA', lineHeight: 1.65 }}>
            {rearing_suitability.temperature_evaluation && (
              <li>{translateBackend(rearing_suitability.temperature_evaluation)}</li>
            )}
            {rearing_suitability.humidity_evaluation && (
              <li>{translateBackend(rearing_suitability.humidity_evaluation)}</li>
            )}
            {rearing_suitability.advisory_notes.map((note, idx) => (
              <li key={idx} style={{ color: '#FAF8F0', fontWeight: 600 }}>
                {translateBackend(note)}
              </li>
            ))}
          </ul>

          {/* Instar Differentiation Guidance */}
          <div
            style={{
              marginTop: '12px',
              paddingTop: '12px',
              borderTop: '1px solid rgba(164, 212, 154, 0.2)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: '10px'
            }}
          >
            <div style={{ background: 'rgba(0, 0, 0, 0.25)', padding: '10px 14px', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#81C784', textTransform: 'uppercase' }}>
                {t?.climateSection?.chawkiTitle || "Chawki (1st & 2nd Instar)"}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#FAF8F0', marginTop: '2px' }}>
                {t?.climateSection?.chawkiNorms || rearing_suitability.chawki_recommendation || "26-28°C • 80-85% RH (Tender chopped leaves under paraffin paper)"}
              </div>
            </div>
            <div style={{ background: 'rgba(0, 0, 0, 0.25)', padding: '10px 14px', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#64B5F6', textTransform: 'uppercase' }}>
                {t?.climateSection?.lateAgeTitle || "Late Age (4th & 5th Instar)"}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#FAF8F0', marginTop: '2px' }}>
                {t?.climateSection?.lateAgeNorms || rearing_suitability.late_age_recommendation || "24-26°C • 70-75% RH (Whole shoots with active cross-ventilation)"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Explicit Outdoor vs Indoor Rearing Room Disclaimer */}
      <div
        style={{
          padding: '10px 14px',
          background: 'rgba(0, 0, 0, 0.25)',
          borderRadius: '6px',
          fontSize: '0.76rem',
          color: '#A4D49A',
          lineHeight: 1.45,
          border: '1px solid rgba(164, 212, 154, 0.15)'
        }}
      >
        <strong>{t?.climateSection?.outdoorNoticeTitle || "Outdoor Ambient vs Rearing House Note:"}</strong>{' '}
        {t?.climateSection?.outdoorNoticeText || "Readings reflect regional meteorological observations. Inside the silkworm rearing house, microclimate must be proactively regulated using air circulation, wet gunny curtains, or room warmers to match instar thresholds."}
      </div>

      <div style={{ fontSize: '0.74rem', color: '#A4D49A', marginTop: '14px', textAlign: 'right' }}>
        {t?.climateSection?.liveTimestamp || "Live Meteorological Feed • Timestamp:"} {translateBackend(retrieval_time)}
      </div>
    </div>
  );
}
