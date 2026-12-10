'use client';
import { useState } from 'react';

/**
 * SericultureChronicle Component
 * Vantara-inspired cinematic showcase focusing strictly on silkworm life cycle,
 * mulberry cultivation, cocoon mountage, and silk filament reeling.
 */
export default function SericultureChronicle({ t }) {
  const [activeStage, setActiveStage] = useState(0);

  const fallbackStages = [
    {
      id: "chawki",
      chapter: "CHAPTER I",
      phase: "CHAWKI NURSERY (1ST – 2ND INSTAR)",
      title: "Tender Mulberry Nurture & Microclimate Care",
      image: "/images/silkworms-feeding-tray.jpg",
      alt: "5th-instar silkworm caterpillars feeding on fresh green mulberry leaves in rearing trays",
      lead: "In the neonatal chawki phase, delicate newly-hatched silkworms require tender, succulent mulberry leaves and rigorously controlled microclimates.",
      details: [
        { label: "Optimal Temperature", value: "27°C – 28°C" },
        { label: "Relative Humidity", value: "85% – 90%" },
        { label: "Leaf Cut Specification", value: "0.5 – 1.0 cm chopped tender leaves" },
        { label: "CSB Feeding Rate", value: "15 – 20 kg leaf / 100 DFLs" }
      ],
      description: "Careful temperature vigilance and paraffin paper bed covers prevent neonate dehydration. Healthy chawki rearing lays the physiological foundation for uniform molting and heavy cocoon yields."
    },
    {
      id: "voracious",
      chapter: "CHAPTER II",
      phase: "LATE AGE REARING (3RD – 5TH INSTAR)",
      title: "Foliage Metabolism & Exponential Growth",
      image: "/images/mulberry-plantation-dawn.jpg",
      alt: "Lush green sericulture mulberry plantation with neat rows under morning mist and dawn sunbeams",
      lead: "During the 5th instar, silkworm larvae consume over 85% of their total lifetime mulberry biomass in just seven days.",
      details: [
        { label: "Optimal Temperature", value: "24°C – 26°C" },
        { label: "Relative Humidity", value: "70% – 75%" },
        { label: "Biomass Requirement", value: "~1,150 kg fresh shoots / 100 DFLs" },
        { label: "Weight Multiplier", value: "10,000x increase from hatch" }
      ],
      description: "Shoot rearing racks with wide spacing allow optimal ventilation. High chlorophyll and leaf moisture (>70%) are critical to fuel the rapid expansion of the caterpillar's paired silk glands."
    },
    {
      id: "chandrike",
      chapter: "CHAPTER III",
      phase: "COCOON MOUNTAGE (SPINNING STAGE)",
      title: "The Art of Chandrike Spinning",
      image: "/images/silk-cocoons-chandrike.jpg",
      alt: "Pristine white and lustrous golden-yellow silk cocoons nestled on bamboo chandrike mountage",
      lead: "When silkworms turn golden-translucent, they cease feeding and mount traditional bamboo Chandrikes to spin protective cocoons.",
      details: [
        { label: "Spinning Duration", value: "48 – 72 continuous hours" },
        { label: "Figure-8 Motion", value: "Over 300,000 head movements" },
        { label: "Filament Length", value: "900 – 1,500 meters per cocoon" },
        { label: "Filament Protein", value: "Fibroin core (75%) + Sericin gum (25%)" }
      ],
      description: "The mature silkworm extrudes liquid silk from its spinneret, which solidifies into twin fibroin filaments upon contact with air, creating an architecturally flawless, breathable cocoon shell."
    },
    {
      id: "reeling",
      chapter: "CHAPTER IV",
      phase: "HARVEST & REELING (RAW SILK)",
      title: "Harvesting the Shimmering Natural Fiber",
      image: "/images/silk-threads-reeling.jpg",
      alt: "Artisanal silk reeling with shimmering raw golden and pearl silk filaments unspooling onto spools",
      lead: "Grade-A cocoons are harvested on the 6th to 8th day after spinning, sorted by shell ratio and unreeled into glistening raw silk hanks.",
      details: [
        { label: "Commercial Renditta", value: "5.5 – 7.5 kg fresh cocoon / 1 kg silk" },
        { label: "Tensile Strength", value: "Comparable to steel of equal diameter" },
        { label: "Luster & Reflectance", value: "Prismatic triangular fibroin cross-section" },
        { label: "Silk Grades", value: "3A to 4A International Standard" }
      ],
      description: "Floating in tempered basins, the sericin gum softens, allowing fine filaments from 6 to 8 cocoons to be combined into a single unified silk thread of extraordinary luster, strength, and softness."
    }
  ];

  const images = [
    "/images/silkworms-feeding-tray.jpg",
    "/images/mulberry-plantation-dawn.jpg",
    "/images/silk-cocoons-chandrike.jpg",
    "/images/silk-threads-reeling.jpg"
  ];

  const stages = (t?.sericultureChronicle?.stages && Array.isArray(t.sericultureChronicle.stages))
    ? t.sericultureChronicle.stages.map((st, idx) => ({
        ...st,
        image: images[idx] || fallbackStages[idx]?.image,
        alt: st.alt || fallbackStages[idx]?.alt || st.title
      }))
    : fallbackStages;

  const currentStage = stages[activeStage] || stages[0];

  return (
    <section
      id="sericulture-heritage"
      className="section"
      style={{
        background: 'linear-gradient(180deg, #071B12 0%, #041009 50%, #071B12 100%)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(229, 184, 66, 0.18)',
        borderBottom: '1px solid rgba(229, 184, 66, 0.18)'
      }}
    >
      {/* Background Gilded Vignette & Light Orbs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20%',
          right: '0',
          width: 'min(500px, 100vw)',
          height: '500px',
          background: 'radial-gradient(circle, rgba(229, 184, 66, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '0',
          width: 'min(500px, 100vw)',
          height: '500px',
          background: 'radial-gradient(circle, rgba(111, 191, 98, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header with Vantara-inspired Gilded Editorial Typography */}
        <div className="section-header" style={{ marginBottom: '55px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '9999px',
              background: 'rgba(229, 184, 66, 0.1)',
              border: '1px solid rgba(229, 184, 66, 0.35)',
              color: '#F7D070',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '16px'
            }}
          >
            {t.sericultureChronicle?.badge || "✦ THE SERICULTURE CHRONICLE"}
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: 'clamp(2.4rem, 4.2vw, 3.5rem)',
              fontWeight: 600,
              color: '#F4F4E9',
              letterSpacing: '-0.01em',
              lineHeight: 1.15,
              marginBottom: '16px'
            }}
          >
            {t.sericultureChronicle?.title || "From Mulberry Leaf to Golden Silk"}
          </h2>

          <p
            style={{
              maxWidth: '680px',
              margin: '0 auto',
              color: '#BAC8B7',
              fontSize: '1.05rem',
              lineHeight: 1.65
            }}
          >
            {t.sericultureChronicle?.subtitle || "Explore the four-stage metamorphosis of Bombyx mori. Every stage requires meticulous nutrition, microclimate precision, and traditional rearing craftsmanship."}
          </p>
        </div>

        {/* Stage Selector Pills (Vantara Style) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '40px'
          }}
        >
          {stages.map((st, idx) => (
            <button
              key={st.id || idx}
              type="button"
              onClick={() => setActiveStage(idx)}
              style={{
                padding: '10px 22px',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: activeStage === idx ? 700 : 500,
                color: activeStage === idx ? '#071B12' : '#F4F4E9',
                backgroundColor: activeStage === idx ? '#F7D070' : 'rgba(255, 255, 255, 0.05)',
                border: activeStage === idx ? '1px solid #F7D070' : '1px solid rgba(229, 184, 66, 0.25)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ fontSize: '0.72rem', opacity: activeStage === idx ? 0.9 : 0.6 }}>{st.chapter}</span>
              <span>{st.shortLabel || (st.id ? st.id.toUpperCase() : `STAGE ${idx + 1}`)}</span>
            </button>
          ))}
        </div>

        {/* Active Stage Hero Spotlight (Vantara Cinematic Two-Column Presentation) */}
        {stages[activeStage] && (
          <div
            className="glass-panel"
            style={{
              padding: '0',
              overflow: 'hidden',
              borderRadius: '24px',
              border: '1.5px solid rgba(229, 184, 66, 0.28)',
              background: 'rgba(11, 36, 24, 0.85)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(229, 184, 66, 0.1)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              alignItems: 'stretch'
            }}
          >
            {/* Left: Cinematic High-Resolution Sericulture Image */}
            <div
              style={{
                position: 'relative',
                minHeight: '440px',
                overflow: 'hidden'
              }}
            >
              <img
                src={stages[activeStage].image}
                alt={stages[activeStage].alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                className="chronicle-img"
              />
              {/* Dark subtle vignette over image edge */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent 60%, rgba(11, 36, 24, 0.95) 100%), linear-gradient(180deg, transparent 70%, rgba(11, 36, 24, 0.8) 100%)',
                  pointerEvents: 'none'
                }}
              />
              {/* Floating Stage Pill on Image */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '24px',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(7, 27, 18, 0.88)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(229, 184, 66, 0.4)',
                  color: '#F7D070',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>✦</span>
                <span>{stages[activeStage].chapter}</span>
              </div>
            </div>

            {/* Right: Rich Sericulture Content & CSB Benchmarks */}
            <div
              style={{
                padding: '44px 40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  fontSize: '0.76rem',
                  color: '#F7D070',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}
              >
                {stages[activeStage].phase}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: 'clamp(1.8rem, 2.8vw, 2.4rem)',
                  color: '#F4F4E9',
                  lineHeight: 1.2,
                  marginBottom: '16px'
                }}
              >
                {stages[activeStage].title}
              </h3>

              <p
                style={{
                  fontSize: '1rem',
                  color: '#D4EDDA',
                  lineHeight: 1.65,
                  marginBottom: '24px',
                  fontWeight: 500
                }}
              >
                {stages[activeStage].lead}
              </p>

              {/* Central Silk Board Metric Badges */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '12px',
                  marginBottom: '26px'
                }}
              >
                {stages[activeStage].details.map((d, i) => (
                  <div
                    key={i}
                    style={{
                      background: 'rgba(7, 27, 18, 0.8)',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1px solid rgba(180, 220, 170, 0.15)'
                    }}
                  >
                    <div style={{ fontSize: '0.72rem', color: '#A7C99A', fontWeight: 600, textTransform: 'uppercase' }}>
                      {d.label}
                    </div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#F4F4E9', marginTop: '3px' }}>
                      {d.value}
                    </div>
                  </div>
                ))}
              </div>

              <p
                style={{
                  fontSize: '0.88rem',
                  color: '#BAC8B7',
                  lineHeight: 1.65,
                  marginBottom: '26px'
                }}
              >
                {stages[activeStage].description}
              </p>

              {/* Action Buttons to explore corresponding module */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href="#leaf-analysis"
                  className="btn btn-primary"
                  style={{
                    padding: '12px 24px',
                    borderRadius: '9999px',
                    fontSize: '0.9rem'
                  }}
                >
                  {t.sericultureChronicle?.analyzeFeedCta || "Analyze Mulberry Feed"}
                </a>
                <a
                  href="#yield-prediction"
                  className="btn btn-outline"
                  style={{
                    padding: '12px 24px',
                    borderRadius: '9999px',
                    fontSize: '0.9rem',
                    color: '#F7D070',
                    borderColor: 'rgba(229, 184, 66, 0.35)'
                  }}
                >
                  {t.sericultureChronicle?.estimateHarvestCta || "Calculate Rearing Capacity ↗"}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .chronicle-img:hover {
          transform: scale(1.04);
        }
      `}</style>
    </section>
  );
}

