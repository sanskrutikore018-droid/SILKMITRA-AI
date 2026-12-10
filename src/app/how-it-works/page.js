'use client';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import HowItWorks from '../../components/HowItWorks';
import { useLanguage } from '../../context/LanguageContext';
import { checkBackendHealth } from '../../lib/api';

export default function HowItWorksPage() {
  const { lang, setLang, t } = useLanguage();
  const [backendOnline, setBackendOnline] = useState(false);

  useEffect(() => {
    let active = true;
    checkBackendHealth().then((res) => {
      if (active) setBackendOnline(res.isOnline);
    });
    return () => {
      active = false;
    };
  }, []);

  const detailedSteps = [
    {
      num: "01",
      title: t.howItWorks?.step1Title || "Leaf Image Acquisition",
      summary: t.howItWorks?.step1Desc || "Farmers capture a clear top-down photo of fresh mulberry leaves using a smartphone or camera.",
      detail: t.howItWorks?.step1Detail || "Supports JPEG, PNG, and WebP formats up to 5 MB."
    },
    {
      num: "02",
      title: t.howItWorks?.step2Title || "Pixel-Level Feature Extraction",
      summary: t.howItWorks?.step2Desc || "Non-invasive computer vision extracts Excess Green Index (ExG), green leaf coverage, and dominant color histograms.",
      detail: t.howItWorks?.step2Detail || "Executed via Pillow and NumPy algorithms on the FastAPI backend."
    },
    {
      num: "03",
      title: t.howItWorks?.step3Title || "Microclimate Synchronization",
      summary: t.howItWorks?.step3Desc || "Live atmospheric temperature, humidity, wind, and precipitation are retrieved via Open-Meteo satellite feeds.",
      detail: t.howItWorks?.step3Detail || "Farmers can query by district or enable browser GPS detection to assess real-time silkworm thermal stress."
    },
    {
      num: "04",
      title: t.howItWorks?.step4Title || "Silkworm Rearing Capacity Prediction",
      summary: t.howItWorks?.step4Desc || "Validates how many silkworms can be safely reared based on mulberry leaf biomass, rearing bed floor space, and silkworm breed.",
      detail: t.howItWorks?.step4Detail || "Inputs include estimated leaf biomass (kg), tray bed floor area (sq ft), silkworm breed, and ambient climate variables."
    },
    {
      num: "05",
      title: t.howItWorks?.step5Title || "Explainable Agronomic Guidance",
      summary: t.howItWorks?.step5Desc || "Central Silk Board (CSB) rearing equations compute exact Disease-Free Layings (DFLs) and larvae capacity.",
      detail: t.howItWorks?.step5Detail || "Identifies whether your upcoming batch is constrained primarily by leaf supply or rearing tray area."
    },
    {
      num: "06",
      title: t.howItWorks?.step6Title || "Actionable Rearing Support",
      summary: t.howItWorks?.step6Desc || "Clear, transparent results are presented to help farmers optimize feed, prevent disease, and maximize silk returns.",
      detail: t.howItWorks?.step6Detail || "Includes clear notices separating physical sensor observations from statistical machine learning approximations."
    }
  ];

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
              {t.howItWorks?.badge || "TRANSPARENT SYSTEM WORKFLOW"}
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
              {t.howItWorks?.title || "How SILKMITRA AI Works"}
            </h1>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: '#BAC8B7', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {t.howItWorks?.subtitle || "A 6-step transparent sericulture pipeline uniting botanical computer vision, live meteorology, and Central Silk Board agronomy."}
            </p>
          </div>

          {/* 6 Steps Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '24px',
              marginBottom: '40px'
            }}
          >
            {detailedSteps.map((st, i) => (
              <div
                key={i}
                className="glass-panel"
                style={{
                  padding: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderTop: '3px solid #6FBF62'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <span style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#6FBF62' }}>
                      {st.num}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#A7C99A', background: 'rgba(0,0,0,0.3)', padding: '3px 10px', borderRadius: '9999px' }}>
                      {t.howItWorks?.stepLabel || "Step"} {i + 1}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', color: '#F4F4E9', marginBottom: '10px' }}>
                    {st.title}
                  </h3>

                  <p style={{ fontSize: '0.92rem', color: '#D4EDDA', lineHeight: 1.55, marginBottom: '14px', fontWeight: 500 }}>
                    {st.summary}
                  </p>

                  <p style={{ fontSize: '0.84rem', color: '#BAC8B7', lineHeight: 1.6 }}>
                    {st.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Independent Module Architecture Notice */}
          <div
            className="glass-panel"
            style={{
              padding: '30px 36px',
              borderLeft: '4px solid #F7D070',
              backgroundColor: 'rgba(18, 42, 26, 0.65)'
            }}
          >
            <h3 style={{ fontSize: '1.2rem', color: '#F7D070', marginBottom: '10px' }}>
              {t.howItWorks?.modularArchitectureTitle || "Modular Architecture Notice"}
            </h3>
            <p style={{ fontSize: '0.94rem', color: '#D4EDDA', lineHeight: 1.65 }}>
              {t.howItWorks?.modularArchitectureDesc || "SILKMITRA AI is engineered with modular analytical separation. You can run Leaf Analysis solely with photographs, check Climate Observations without entering farm numbers, or calculate Yield & Rearing Capacity independently using your harvest estimates. When combined, these modules provide complete decision support from egg incubation through cocoon harvest."}
            </p>
          </div>
        </div>
      </main>

      <Footer t={t} />
    </div>
  );
}

