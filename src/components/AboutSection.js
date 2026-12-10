'use client';

/**
 * AboutSection ("Our Story • The World of Sericulture")
 * Vantara-inspired editorial split layout replacing repetitive card grids
 * with documentary photography, generous negative space, and refined typography.
 */
export default function AboutSection({ t }) {
  return (
    <section
      id="our-story"
      className="section"
      style={{
        background: 'linear-gradient(180deg, #07170E 0%, #0A2215 50%, #07170E 100%)',
        position: 'relative',
        padding: '100px 0',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        {/* Botanical Section Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '18px'
          }}
        >
          <span style={{ width: '36px', height: '1.5px', backgroundColor: 'rgba(150, 186, 126, 0.6)' }} />
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#8BC34A'
            }}
          >
            {t.aboutSection?.badge || "CHAPTER 01 • OUR STORY"}
          </span>
          <span style={{ width: '36px', height: '1.5px', backgroundColor: 'rgba(150, 186, 126, 0.6)' }} />
        </div>

        {/* Editorial Headline */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 60px auto' }}>
          <h2
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
              lineHeight: 1.15,
              fontWeight: 600,
              color: '#F7F5EE',
              marginBottom: '18px'
            }}
          >
            {t.aboutSection?.titlePart1 || "Where Living Nature Meets"} <br />
            <span style={{ color: '#96BA7E' }}>{t.aboutSection?.titlePart2 || "Intelligent Agriculture"}</span>
          </h2>
          <p
            style={{
              fontSize: '1.08rem',
              color: '#C7D9CD',
              lineHeight: 1.7,
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            {t.aboutSection?.subtitle || "Sericulture is a delicate art spanning five millennia. SILKMITRA AI bridges the timeless intuition of Indian silk rearers with non-invasive computer vision and live meteorological intelligence."}
          </p>
        </div>

        {/* Editorial Split Composition */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '50px',
            alignItems: 'center',
            marginBottom: '65px'
          }}
        >
          {/* Left Column: Authentic Sericulture Documentary Photography */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1.5px solid rgba(164, 212, 154, 0.35)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(47, 118, 81, 0.25)',
                aspectRatio: '16/11'
              }}
            >
              <img
                src="/images/silkworms-feeding-tray.jpg"
                alt={t.aboutSection?.imageAlt || "5th-instar Bombyx mori silkworms feeding on fresh mulberry foliage in rearing trays"}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 60%, rgba(7, 23, 14, 0.85) 100%)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '20px',
                  right: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: '#FAF8F0',
                  fontSize: '0.8rem'
                }}
              >
                <span>{t.aboutSection?.imageCaption || "Bombyx mori — 5th Instar Feeding"}</span>
                <span style={{ color: '#8BC34A', fontWeight: 600 }}>{t.aboutSection?.imageLocation || "Ramanagara, Karnataka"}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Agronomic Context */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div
              style={{
                fontSize: '1.02rem',
                color: '#D5E4D2',
                lineHeight: 1.75
              }}
            >
              <p style={{ marginBottom: '16px' }}>
                {t.aboutSection?.narrativeP1 || "A single batch of 100 Disease-Free Layings (DFLs) demands over 1,150 kilograms of fresh, tender mulberry leaves and strictly controlled rearing room temperatures."}
              </p>
              <p style={{ marginBottom: '16px' }}>
                {t.aboutSection?.narrativeP2 || "Even minor miscalculations in leaf moisture or ambient temperature can trigger deadly silkworm diseases such as Flacherie or Muscardine, devastating an entire harvest."}
              </p>
              <p style={{ color: '#FAF8F0', fontWeight: 600 }}>
                {t.aboutSection?.narrativeP3 || "SILKMITRA AI safeguards this investment by continuously analyzing leaf chlorophyll reflectance, calculating rearing bed capacity, and streaming real-time climate alerts before stress occurs."}
              </p>
            </div>

            {/* Asymmetrical Data Metric Badges */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '16px',
                marginTop: '10px'
              }}
            >
              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: '16px',
                  background: 'rgba(16, 42, 26, 0.65)',
                  border: '1px solid rgba(164, 212, 154, 0.25)',
                  backdropFilter: 'blur(12px)'
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#8BC34A', fontFamily: 'var(--font-heading)' }}>
                  {t.aboutSection?.stat1Value || "10,000×"}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#BAC8B7', marginTop: '4px' }}>
                  {t.aboutSection?.stat1Label || "Weight increase from hatch to 5th-instar mature larva"}
                </div>
              </div>

              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: '16px',
                  background: 'rgba(16, 42, 26, 0.65)',
                  border: '1px solid rgba(164, 212, 154, 0.25)',
                  backdropFilter: 'blur(12px)'
                }}
              >
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#F7D070', fontFamily: 'var(--font-heading)' }}>
                  {t.aboutSection?.stat2Value || "900–1500m"}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#BAC8B7', marginTop: '4px' }}>
                  {t.aboutSection?.stat2Label || "Continuous silk fibroin filament spun per cocoon"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
