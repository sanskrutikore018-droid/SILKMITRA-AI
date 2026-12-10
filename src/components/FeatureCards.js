'use client';

export default function FeatureCards({ t }) {
  const features = [
    {
      id: "leaf-analysis",
      title: t.features.leafTitle,
      desc: t.features.leafDesc,
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      ),
      tag: t.features?.tagCv || "Computer Vision",
      accent: "#8BC34A",
      href: "#leaf-analysis"
    },
    {
      id: "climate-analysis",
      title: t.features.climateTitle,
      desc: t.features.climateDesc,
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
        </svg>
      ),
      tag: t.features?.tagMeteo || "Live Meteorology",
      accent: "#64B5F6",
      href: "#climate-analysis"
    },
    {
      id: "yield-prediction",
      title: t.features.yieldTitle,
      desc: t.features.yieldDesc,
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="20" x2="12" y2="10" />
          <line x1="18" y1="20" x2="18" y2="4" />
          <line x1="6" y1="20" x2="6" y2="16" />
        </svg>
      ),
      tag: t.features?.tagMl || "Capacity Formula",
      accent: "#F7D070",
      href: "#yield-prediction"
    },
    {
      id: "rearing-guidance",
      title: t.features.recomTitle,
      desc: t.features.recomDesc,
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      tag: t.features?.tagAgronomy || "Explainable Agronomy",
      accent: "#A4D49A",
      href: "#leaf-analysis"
    }
  ];

  return (
    <section id="features" className="section" style={{ background: 'linear-gradient(180deg, #07170E 0%, #0D2818 100%)' }}>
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
            {t.features?.badge || "INTEGRATED CAPABILITIES"}
          </div>
          <h2>{t.features.title}</h2>
          <p>{t.features.subtitle}</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '24px'
          }}
        >
          {features.map((feat, idx) => (
            <a
              key={idx}
              href={feat.href}
              className="glass-panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                textDecoration: 'none',
                padding: '30px 24px'
              }}
            >
              {/* Top Accent Gradient Bar */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3.5px',
                  background: `linear-gradient(90deg, transparent, ${feat.accent}, transparent)`
                }}
              />

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px'
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, rgba(47, 118, 81, 0.5) 0%, rgba(10, 28, 18, 0.8) 100%)',
                      border: '1px solid rgba(164, 212, 154, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: feat.accent,
                      boxShadow: '0 6px 16px rgba(0,0,0,0.3)'
                    }}
                  >
                    {feat.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: feat.accent,
                      background: 'rgba(0, 0, 0, 0.35)',
                      border: `1px solid ${feat.accent}44`,
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)'
                    }}
                  >
                    {feat.tag}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: '#FAF8F0' }}>
                  {feat.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#C7D9CD',
                    lineHeight: 1.6
                  }}
                >
                  {feat.desc}
                </p>
              </div>

              <div
                style={{
                  marginTop: '24px',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(164, 212, 154, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: feat.accent
                }}
              >
                <span>{t.features?.exploreModule || "Explore Module"}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
