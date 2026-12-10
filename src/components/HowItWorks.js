'use client';

export default function HowItWorks({ t }) {
  const steps = [
    {
      number: "01",
      title: t.howItWorks?.step1Title || "Upload Leaf Image",
      desc: t.howItWorks?.step1Desc || "Provide a clear top-down photograph of your mulberry leaves. Supports JPEG, PNG, and WebP images up to 5 MB.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      )
    },
    {
      number: "02",
      title: t.howItWorks?.step2Title || "Image Processing & Enhancement",
      desc: t.howItWorks?.step2Desc || "Backend validation inspects image resolution, removes background noise, and prepares color channels across RGB and HSV spectra.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      )
    },
    {
      number: "03",
      title: t.howItWorks?.step3Title || "Feature Extraction (ExG & HSV)",
      desc: t.howItWorks?.step3Desc || "Extracts Excess Green Index (ExG = 2G - R - B), green leaf coverage ratio, and dominant pigment frequencies via Pillow & NumPy.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    },
    {
      number: "04",
      title: t.howItWorks?.step4Title || "Health & Quality Analysis",
      desc: t.howItWorks?.step4Desc || "Interprets chlorophyll density, flags discoloration or chlorosis risks, and confirms feeding suitability for young silkworms.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" className="section" style={{ background: 'linear-gradient(180deg, #0D2818 0%, #07170E 100%)', position: 'relative' }}>
      <div className="container">
        {/* Botanical Section Divider Motif */}
        <div className="botanical-divider">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          </svg>
        </div>

        <div className="section-header">
          <div
            className="badge"
            style={{
              marginBottom: '16px',
              background: 'rgba(23, 77, 53, 0.65)',
              border: '1px solid rgba(164, 212, 154, 0.35)',
              color: '#D4EDDA'
            }}
          >
            {t.howItWorks?.badge || "SECTION 05 • HOW SILKMITRA WORKS"}
          </div>
          <h2>{t.howItWorks?.title || "How SILKMITRA AI Works"}</h2>
          <p>{t.howItWorks?.subtitle || "A transparent botanical computer vision pipeline designed for sericulture precision."}</p>
        </div>

        {/* 4-Step Pipeline Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
            gap: '20px',
            marginBottom: '40px'
          }}
        >
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: '28px 22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                position: 'relative'
              }}
            >
              {/* Step Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px'
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, rgba(47, 118, 81, 0.6) 0%, rgba(13, 40, 24, 0.8) 100%)',
                    border: '1px solid rgba(164, 212, 154, 0.3)',
                    color: '#8BC34A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                  }}
                >
                  {step.icon}
                </div>
                <span
                  style={{
                    fontSize: '1.4rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    color: 'rgba(164, 212, 154, 0.35)'
                  }}
                >
                  {step.number}
                </span>
              </div>

              <h3
                style={{
                  fontSize: '1.15rem',
                  marginBottom: '10px',
                  color: '#FAF8F0'
                }}
              >
                {step.title}
              </h3>

              <p
                style={{
                  fontSize: '0.88rem',
                  color: '#C7D9CD',
                  lineHeight: 1.55
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Modular Architecture Callout Note */}
        <div
          className="glass-panel"
          style={{
            padding: '24px 30px',
            borderRadius: 'var(--radius-md)',
            borderLeft: '4px solid #F7D070',
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            backgroundColor: 'rgba(18, 42, 26, 0.65)'
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(247, 208, 112, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#F7D070',
              flexShrink: 0
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <div style={{ fontSize: '0.92rem', color: '#D4EDDA', lineHeight: 1.6 }}>
            <strong style={{ color: '#F7D070' }}>{t.howItWorks?.separateModulesTitle || "Separate Analytical Modules:"} </strong>
            {t.howItWorks?.separateModulesDesc || "Please note that Environmental Climate Analysis (fetching live Open-Meteo meteorological data) and Mulberry Cocoon Yield Prediction (utilizing benchmark-trained Scikit-Learn ML regression & Central Silk Board equations) function as independent analytical modules. You can query each module separately or synthesize them for end-to-end rearing intelligence."}
          </div>
        </div>
      </div>
    </section>
  );
}
