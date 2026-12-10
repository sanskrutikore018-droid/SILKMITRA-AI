'use client';
import { useState, useEffect, useRef } from 'react';
import SericultureAssistant from './SericultureAssistant';
import FarmerHistoryCompare from './FarmerHistoryCompare';
import { useLanguage } from '../context/LanguageContext';
import { fetchIntegratedDecision, recordFarmerHistory } from '../lib/api';

export default function FarmerDashboard({
  lang: propLang = 'en',
  t: propT = {},
  leafResult = null,
  climateResult = null,
  recommendationResult = null,
  yieldResult = null,
  farmParams = {},
  onRunAnalysis = null,
  isAnalyzing = false
}) {
  const { lang: contextLang, t: contextT, translateBackend } = useLanguage();
  const lang = propLang || contextLang || 'en';
  const t = propT && Object.keys(propT).length > 0 ? propT : contextT;

  const [activeTab, setActiveTab] = useState('action_plan'); // 'action_plan', 'assistant', 'history'
  const [decisionData, setDecisionData] = useState(null);
  const [isLoadingDecision, setIsLoadingDecision] = useState(false);
  const [checklistState, setChecklistState] = useState({});
  const lastDecisionKeyRef = useRef('');
  const lastSavedHistoryKeyRef = useRef('');

  // Debounced, abortable decision synthesis (prevents Strict Mode & cascading duplicate calls)
  useEffect(() => {
    const payload = {
      leaf_analysis: leafResult || null,
      climate_data: climateResult?.data || null,
      rearing_capacity: recommendationResult || null,
      yield_prediction: yieldResult || null,
      farm_params: farmParams || null
    };
    const stateKey = JSON.stringify({
      leaf: leafResult?.disease_diagnosis?.predicted_class || null,
      temp: climateResult?.data?.temperature_c || null,
      hum: climateResult?.data?.relative_humidity_pct || null,
      worms: yieldResult?.recommended_silkworm_count ?? recommendationResult?.recommended_silkworm_count ?? null,
      limiting: yieldResult?.limiting_factor ?? recommendationResult?.limiting_factor ?? null
    });

    if (lastDecisionKeyRef.current === stateKey) {
      return;
    }

    let isMounted = true;
    const controller = new AbortController();
    const timerId = setTimeout(async () => {
      setIsLoadingDecision(true);
      try {
        const resp = await fetchIntegratedDecision(payload, controller.signal);
        if (isMounted && resp?.success) {
          lastDecisionKeyRef.current = stateKey;
          setDecisionData(resp);
          // Auto-save integrated session only once per distinct analytical outcome
          if ((leafResult || recommendationResult || yieldResult) && lastSavedHistoryKeyRef.current !== stateKey) {
            lastSavedHistoryKeyRef.current = stateKey;
            recordFarmerHistory({
              session_type: 'integrated_dashboard',
              inputs_summary: {
                leaf_quantity_kg: farmParams.leafQuantityKg || 1100,
                rearing_space_sqft: farmParams.rearingSpaceSqft || 400,
                silkworm_breed: farmParams.silkwormBreed || 'Crossbreed (PM x CSR2)',
                location: farmParams.locationName || 'Ramanagara'
              },
              outcome_summary: {
                overall_status: resp.overall_status,
                leaf_condition: leafResult?.disease_diagnosis?.predicted_class || 'Not Scanned',
                leaf_confidence: leafResult?.disease_diagnosis?.confidence_score ?? null,
                temperature_c: climateResult?.data?.temperature_c ?? null,
                humidity_pct: climateResult?.data?.relative_humidity_pct ?? null,
                recommended_dfls: null,
                primary_bottleneck: yieldResult?.limiting_factor || recommendationResult?.limiting_factor || 'Balanced',
                recommended_silkworms_count: yieldResult?.recommended_silkworm_count ?? recommendationResult?.recommended_silkworm_count ?? null,
                limiting_resource: yieldResult?.limiting_factor || recommendationResult?.limiting_factor || null
              },
              notes: `Integrated dashboard audit (${resp.overall_status})`
            }).catch(() => {});
          }
        }
      } catch (err) {
        if (err?.name !== 'AbortError') {
          console.warn('Decision synthesis error:', err);
        }
      } finally {
        if (isMounted) setIsLoadingDecision(false);
      }
    }, 150);

    return () => {
      isMounted = false;
      clearTimeout(timerId);
      controller.abort();
    };
  }, [leafResult, climateResult, recommendationResult, yieldResult]);

  const toggleChecklist = (idx) => {
    setChecklistState((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  // Status badge styling
  const statusColor = decisionData?.status_color || '#8BC34A';
  const overallStatus = decisionData?.overall_status || 'Optimal';

  return (
    <div
      style={{
        backgroundColor: 'rgba(7, 23, 14, 0.95)',
        border: '1.5px solid rgba(164, 212, 154, 0.35)',
        borderRadius: 'var(--radius-lg)',
        padding: '32px',
        color: '#FAF8F0',
        marginBottom: '40px',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.4)'
      }}
    >
      {/* 1. Dashboard Header & Navigation Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: statusColor,
                boxShadow: `0 0 12px ${statusColor}`,
                display: 'inline-block'
              }}
            />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FAF8F0', margin: 0 }}>
              {t?.dashboard?.title || (lang === 'hi' ? 'किसान निर्णय सहायता डैशबोर्ड' : lang === 'kn' ? 'ರೈತರ ನಿರ್ಧಾರ ಬೆಂಬಲ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : lang === 'mr' ? 'शेतकरी निर्णय सहाय्यता डॅशबोर्ड' : 'Farmer Decision Support Dashboard')}
            </h2>
          </div>
          <p style={{ fontSize: '0.84rem', color: '#A4D49A', margin: 0 }}>
            {t?.dashboard?.subtitle || 'Unified Sericulture Intelligence • Leaf Health • Ambient Microclimate • Rearing Capacity'}
          </p>
        </div>

        {/* Tab Controls */}
        <div style={{ display: 'flex', gap: '8px', background: 'rgba(23, 77, 53, 0.45)', padding: '4px', borderRadius: 'var(--radius-full)', border: '1px solid rgba(164, 212, 154, 0.25)', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setActiveTab('action_plan')}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              backgroundColor: activeTab === 'action_plan' ? '#2F7651' : 'transparent',
              color: activeTab === 'action_plan' ? '#FFE29A' : '#D4EDDA',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            📋 {t?.dashboard?.tabActionPlan || (lang === 'hi' ? 'दैनिक कार्य योजना' : lang === 'kn' ? 'ದೈನಂದಿನ ಕಾರ್ಯ ಯೋಜನೆ' : lang === 'mr' ? 'दैनिक कृती आराखडा' : 'Daily Action Plan')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('assistant')}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              backgroundColor: activeTab === 'assistant' ? '#2F7651' : 'transparent',
              color: activeTab === 'assistant' ? '#FFE29A' : '#D4EDDA',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            💬 {t?.dashboard?.tabAssistant || (lang === 'hi' ? 'रेशम सखी AI' : lang === 'kn' ? 'ರೇಷ್ಮೆ AI' : lang === 'mr' ? 'रेशीम मित्र AI' : 'AI Assistant')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              backgroundColor: activeTab === 'history' ? '#2F7651' : 'transparent',
              color: activeTab === 'history' ? '#FFE29A' : '#D4EDDA',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            📊 {t?.dashboard?.tabHistory || (lang === 'hi' ? 'इतिहास व तुलना' : lang === 'kn' ? 'ಇತಿಹಾಸ' : lang === 'mr' ? 'इतिहास' : 'History & Compare')}
          </button>
        </div>
      </div>

      {/* TAB 1: DAILY ACTION PLAN */}
      {activeTab === 'action_plan' && (
        <div>
          {/* Executive Summary Banner */}
          <div
            style={{
              backgroundColor: 'rgba(4, 15, 9, 0.85)',
              borderLeft: `5px solid ${statusColor}`,
              borderRadius: 'var(--radius-sm)',
              padding: '20px 24px',
              marginBottom: '24px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
              <span style={{ fontSize: '0.78rem', color: '#A4D49A', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {t?.dashboard?.statusTitle || 'OVERALL FARM HEALTH STATUS'}
              </span>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: `${statusColor}22`,
                  color: statusColor,
                  border: `1px solid ${statusColor}55`
                }}
              >
                ● {translateBackend(overallStatus)}
              </span>
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#FAF8F0', lineHeight: 1.5 }}>
              {translateBackend(decisionData?.executive_summary || t?.dashboard?.analyzingParams || 'Analyzing current farm parameters across leaf health, ambient weather, and rearing capacity...')}
            </div>
          </div>

          {/* Quick Metrics Grid (4 Cards) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
              gap: '16px',
              marginBottom: '26px'
            }}
          >
            {/* 1. Leaf Health */}
            <div style={{ backgroundColor: 'rgba(23, 77, 53, 0.4)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(164, 212, 154, 0.25)' }}>
              <div style={{ fontSize: '0.74rem', color: '#A4D49A', fontWeight: 700, marginBottom: '6px' }}>
                {t?.dashboard?.cardLeafTitle || 'LEAF CONDITION'}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: leafResult ? (leafResult?.disease_diagnosis?.is_healthy ? '#8BC34A' : '#FFE29A') : 'rgba(250, 248, 240, 0.5)' }}>
                {leafResult ? translateBackend(leafResult?.disease_diagnosis?.predicted_class) : (t?.dashboard?.awaitingLeaf || 'Awaiting Leaf Scan')}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#D4EDDA', marginTop: '4px' }}>
                {leafResult ? `${translateBackend(leafResult?.image_quality?.lighting_status || 'Optimal Focus')} • 48-D SVM` : (t?.dashboard?.uploadLeafToAnalyze || 'Upload mulberry leaf to analyze')}
              </div>
            </div>

            {/* 2. Microclimate */}
            <div style={{ backgroundColor: 'rgba(23, 77, 53, 0.4)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(164, 212, 154, 0.25)' }}>
              <div style={{ fontSize: '0.74rem', color: '#A4D49A', fontWeight: 700, marginBottom: '6px' }}>
                {t?.dashboard?.cardClimateTitle || 'AMBIENT CLIMATE'}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: typeof climateResult?.data?.temperature_c === 'number' ? '#FAF8F0' : 'rgba(250, 248, 240, 0.5)' }}>
                {typeof climateResult?.data?.temperature_c === 'number' ? `${climateResult.data.temperature_c}°C • ${climateResult.data.relative_humidity_pct}%` : (t?.dashboard?.awaitingClimate || 'Awaiting Climate Sync')}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#D4EDDA', marginTop: '4px' }}>
                {climateResult?.data?.location_name ? `${translateBackend(climateResult.data.location_name)} • ${translateBackend(climateResult?.data?.rearing_suitability?.status || 'Synced')}` : (t?.dashboard?.syncingClimate || 'Syncing local microclimate')}
              </div>
            </div>

            {/* 3. Single Primary Rearing Capacity Summary */}
            <div style={{ backgroundColor: 'rgba(23, 77, 53, 0.4)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(164, 212, 154, 0.25)' }}>
              <div style={{ fontSize: '0.74rem', color: '#A4D49A', fontWeight: 700, marginBottom: '6px' }}>
                {t?.dashboard?.cardCapacityTitle || 'REARING CAPACITY'}
              </div>
              {(() => {
                const capSrc = yieldResult || recommendationResult;
                const count = capSrc?.recommended_silkworm_count ?? capSrc?.recommended_silkworms;
                const lim = capSrc?.limiting_factor ?? capSrc?.limiting_resource;
                return (
                  <>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: count !== null && count !== undefined ? '#8BC34A' : 'rgba(250, 248, 240, 0.5)' }}>
                      {count !== null && count !== undefined ? `${Math.trunc(Number(count)).toLocaleString()} ${t?.dashboard?.worms || 'silkworms'}` : (t?.dashboard?.awaitingCapacity || 'Awaiting Calculation')}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {lim ? `${t?.yieldSection?.limitingFactorLabel || 'Limiting:'} ${translateBackend(lim)}` : (t?.dashboard?.calculateCapacity || 'Calculate rearing capacity')}
                    </div>
                  </>
                );
              })()}
            </div>

            {/* 4. Resource Capacities Breakdown (Supporting Only — No Duplicate Primary Count) */}
            <div style={{ backgroundColor: 'rgba(23, 77, 53, 0.4)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(164, 212, 154, 0.25)' }}>
              <div style={{ fontSize: '0.74rem', color: '#A4D49A', fontWeight: 700, marginBottom: '6px' }}>
                {t?.dashboard?.cardYieldTitle || 'RESOURCE BREAKDOWN'}
              </div>
              {(() => {
                const capSrc = yieldResult || recommendationResult;
                const leafCap = capSrc?.leaf_limited_capacity;
                const spaceCap = capSrc?.space_limited_capacity;
                const breedCtx = capSrc?.breed_used || farmParams?.silkwormBreed;
                return (
                  <>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: leafCap !== null && leafCap !== undefined ? '#FFE29A' : 'rgba(250, 248, 240, 0.5)', lineHeight: 1.35 }}>
                      {leafCap !== null && leafCap !== undefined
                        ? `${t?.dashboard?.leafLabel || 'Leaf:'} ${Math.trunc(Number(leafCap)).toLocaleString()} • ${t?.dashboard?.spaceLabel || 'Space:'} ${spaceCap !== null && spaceCap !== undefined ? Math.trunc(Number(spaceCap)).toLocaleString() : '—'}`
                        : (t?.dashboard?.awaitingYield || 'Awaiting Breakdown')}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {breedCtx ? `${t?.yieldSection?.breed || 'Breed:'} ${translateBackend(breedCtx)}` : (t?.dashboard?.forecastYield || 'Leaf vs shed area limits')}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          {/* Immediate Action Checklist & Cross-Module Insights */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '22px' }}>
            {/* Immediate Action Items for Today */}
            <div style={{ backgroundColor: 'rgba(4, 15, 9, 0.8)', padding: '22px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(164, 212, 154, 0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <span style={{ fontSize: '1.1rem' }}>⚡</span>
                <h3 style={{ fontSize: '1.05rem', color: '#FFE29A', margin: 0 }}>
                  {t?.dashboard?.immediatePriority || 'Immediate Priority Actions for Today:'}
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(decisionData?.immediate_actions || [
                  t?.dashboard?.defaultFeedingAction || 'Proceed with scheduled feeding of your silkworm batch.',
                  t?.dashboard?.defaultHygieneAction || 'Maintain clean rearing bed conditions and remove uneaten stem residues.'
                ]).map((action, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: '#FAF8F0' }}>
                    <span style={{ color: '#8BC34A', fontWeight: 700 }}>▸</span>
                    <span>{translateBackend(action)}</span>
                  </div>
                ))}
              </div>

              {/* Farmer Interactive To-Do Checklist */}
              {decisionData?.farmer_checklist && decisionData.farmer_checklist.length > 0 && (
                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(164, 212, 154, 0.2)' }}>
                  <div style={{ fontSize: '0.8rem', color: '#A4D49A', fontWeight: 700, marginBottom: '10px' }}>
                    {t?.dashboard?.stageChecklist || 'STAGE-WISE FARM CHECKLIST:'}
                  </div>
                  {decisionData.farmer_checklist.map((chk, cidx) => (
                    <label
                      key={cidx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        marginBottom: '8px',
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        color: checklistState[cidx] ? '#8BC34A' : '#FAF8F0',
                        textDecoration: checklistState[cidx] ? 'line-through' : 'none'
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={!!checklistState[cidx]}
                        onChange={() => toggleChecklist(cidx)}
                        style={{ marginTop: '3px', cursor: 'pointer' }}
                      />
                      <span>{translateBackend(chk)}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Explainable Cross-Module Insights */}
            <div style={{ backgroundColor: 'rgba(4, 15, 9, 0.8)', padding: '22px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(164, 212, 154, 0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <span style={{ fontSize: '1.1rem' }}>🔗</span>
                <h3 style={{ fontSize: '1.05rem', color: '#FFE29A', margin: 0 }}>
                  {t?.dashboard?.crossModuleTitle || 'Cross-Module Agronomic Reasoning:'}
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {(decisionData?.cross_module_insights || [
                  {
                    source_modules: 'Leaf Quality -> Rearing Safety',
                    impact: t?.dashboard?.approvedFeeding || 'Approved for silkworm feeding',
                    reasoning: t?.dashboard?.leafQualityReasoning || 'Chlorophyll coverage and ExG index indicate nutritious foliage for silk gland accretion.'
                  },
                  {
                    source_modules: 'Microclimate -> Bed Spacing',
                    impact: t?.dashboard?.standardSpacing || 'Standard rearing spacing maintained',
                    reasoning: t?.dashboard?.microclimateReasoning || 'Ambient temperatures are within the 23-28°C physiological sweet spot for Bombyx mori.'
                  }
                ]).map((ins, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '10px 14px',
                      backgroundColor: 'rgba(23, 77, 53, 0.35)',
                      borderRadius: '6px',
                      borderLeft: '3px solid #8BC34A'
                    }}
                  >
                    <div style={{ fontSize: '0.74rem', color: '#A4D49A', fontWeight: 700, textTransform: 'uppercase' }}>
                      {translateBackend(ins.source_modules)}
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#FAF8F0', marginTop: '2px' }}>
                      {translateBackend(ins.impact)}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#D4EDDA', marginTop: '4px', lineHeight: 1.45 }}>
                      <em>{t?.dashboard?.why || 'Why:'} </em>{translateBackend(ins.reasoning)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Expert Escalation Warning if needed */}
              {decisionData?.expert_escalation_needed && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '12px 16px',
                    backgroundColor: 'rgba(217, 83, 79, 0.25)',
                    border: '1.5px solid rgba(217, 83, 79, 0.5)',
                    borderRadius: '8px',
                    fontSize: '0.84rem',
                    color: '#FFBABA'
                  }}
                >
                  <strong style={{ color: '#FAF8F0' }}>⚠️ {t?.dashboard?.extensionAlert || 'Extension Officer Alert:'} </strong>
                  {translateBackend(decisionData.expert_escalation_guidance)}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI KNOWLEDGE ASSISTANT */}
      {activeTab === 'assistant' && (
        <SericultureAssistant
          lang={lang}
          t={t}
          farmContext={{
            leaf_condition: leafResult?.disease_diagnosis?.predicted_class || null,
            temperature: climateResult?.data?.temperature_c,
            humidity: climateResult?.data?.relative_humidity_pct,
            recommended_silkworm_count: yieldResult?.recommended_silkworm_count ?? recommendationResult?.recommended_silkworm_count ?? null
          }}
        />
      )}

      {/* TAB 3: FARMER ANALYSIS HISTORY & COMPARISON */}
      {activeTab === 'history' && (
        <FarmerHistoryCompare lang={lang} t={t} />
      )}
    </div>
  );
}
