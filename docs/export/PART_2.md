# SILKMITRA AI — Technical Export (Part 2 of 2)

### `src/components/SericultureChronicle.js`

```javascript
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
```

### `src/components/Silkworm.js`

```javascript
'use client';
import { useState } from 'react';

/**
 * Realistic Silkworm (Bombyx mori) Component
 * Anatomically detailed: segmented body, eye markings, spiracles, thoracic legs,
 * abdominal prolegs, and caudal horn with organic crawling peristalsis.
 */
export default function Silkworm({
  id = 1,
  style = {},
  scale = 1,
  rotation = 0,
  speedSeconds = 12,
  flip = false,
  tooltipText = "Silkworm (Bombyx mori) — 5th Instar Feeding on Mulberry"
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`silkworm-container silkworm-${id} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'absolute',
        transform: `rotate(${rotation}deg) scale(${scale}) scaleX(${flip ? -1 : 1})`,
        transformOrigin: 'center center',
        cursor: 'pointer',
        zIndex: 10,
        filter: isHovered
          ? 'drop-shadow(0 0 12px rgba(117, 169, 107, 0.75)) drop-shadow(0 8px 16px rgba(0,0,0,0.4))'
          : 'drop-shadow(0 6px 10px rgba(10, 30, 15, 0.35))',
        transition: 'filter 0.3s ease, transform 0.3s ease',
        ...style
      }}
      title={tooltipText}
    >
      {/* Interactive Botanical Tooltip */}
      {isHovered && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          left: '50%',
          transform: `translateX(-50%) translateY(-10px) scaleX(${flip ? -1 : 1})`,
          backgroundColor: 'rgba(10, 28, 18, 0.92)',
          color: '#FAF8F0',
          padding: '6px 12px',
          borderRadius: '8px',
          border: '1px solid rgba(164, 212, 154, 0.4)',
          fontSize: '0.74rem',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
          backdropFilter: 'blur(8px)',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          animation: 'tooltipFadeIn 0.2s ease-out'
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#8BC34A'
          }} />
          {tooltipText}
        </div>
      )}

      {/* SVG Silkworm Body */}
      <svg
        width="150"
        height="50"
        viewBox="0 0 150 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          display: 'block',
          animation: `silkwormCrawl ${speedSeconds}s ease-in-out infinite`
        }}
      >
        <defs>
          {/* Silkworm Velvet Cream Body Gradient */}
          <linearGradient id={`wormSkin-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFC" />
            <stop offset="40%" stopColor="#F5F5E8" />
            <stop offset="85%" stopColor="#E2E2CE" />
            <stop offset="100%" stopColor="#C9C9AC" />
          </linearGradient>

          {/* Underbody Shadow Gradient */}
          <linearGradient id={`wormShadow-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(240, 240, 220, 0)" />
            <stop offset="100%" stopColor="rgba(80, 85, 70, 0.45)" />
          </linearGradient>

          {/* Head Capsule Gradient */}
          <radialGradient id={`wormHead-${id}`} cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#A0693B" />
            <stop offset="60%" stopColor="#6C421E" />
            <stop offset="100%" stopColor="#43260F" />
          </radialGradient>
        </defs>

        {/* Prolegs (Pseudopods) on underside */}
        <g className="prolegs" fill="#D6D6BC" stroke="#B0B092" strokeWidth="0.8">
          {/* Abdominal Prolegs (Segments 6-9) */}
          <ellipse cx="68" cy="38" rx="3.5" ry="5" />
          <ellipse cx="82" cy="38" rx="3.5" ry="5" />
          <ellipse cx="96" cy="37" rx="3.5" ry="4.5" />
          <ellipse cx="110" cy="36" rx="3" ry="4" />
          {/* Anal Claspers at tail */}
          <ellipse cx="132" cy="33" rx="4" ry="4" />

          {/* Pointed Thoracic Legs (Segments 1-3) */}
          <path d="M 28 32 Q 26 38, 23 41" stroke="#6C421E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M 36 33 Q 35 39, 32 42" stroke="#6C421E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M 44 34 Q 44 40, 41 42" stroke="#6C421E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>

        {/* Segmented Silkworm Body */}
        <g className="segments">
          {/* Caudal Horn on 8th abdominal segment */}
          <path d="M 126 18 Q 130 10, 134 8 Q 131 12, 128 19 Z" fill="#6C421E" />

          {/* Segment 12 & 13 (Anal end) */}
          <ellipse cx="130" cy="27" rx="10" ry="8" fill={`url(#wormSkin-${id})`} />
          <ellipse cx="130" cy="27" rx="10" ry="8" fill={`url(#wormShadow-${id})`} />

          {/* Segment 11 */}
          <ellipse cx="121" cy="26" rx="9" ry="8.5" fill={`url(#wormSkin-${id})`} />
          <path d="M 121 17.5 C 122 26, 122 30, 120 34.5" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 10 */}
          <ellipse cx="111" cy="25" rx="9.5" ry="9" fill={`url(#wormSkin-${id})`} />
          <path d="M 111 16 C 112 25, 112 29, 110 34" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 9 */}
          <ellipse cx="100" cy="24.5" rx="10" ry="9.5" fill={`url(#wormSkin-${id})`} />
          <path d="M 100 15 C 101 24, 101 29, 99 34" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 8 */}
          <ellipse cx="88" cy="24" rx="10.5" ry="10" fill={`url(#wormSkin-${id})`} />
          <path d="M 88 14 C 89 24, 89 29, 87 34" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 7 */}
          <ellipse cx="76" cy="24" rx="10.5" ry="10" fill={`url(#wormSkin-${id})`} />
          <path d="M 76 14 C 77 24, 77 29, 75 34" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 6 */}
          <ellipse cx="64" cy="24" rx="10" ry="9.5" fill={`url(#wormSkin-${id})`} />
          <path d="M 64 14.5 C 65 24, 65 29, 63 33.5" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 5 (Thoracic/Abdominal transition) */}
          <ellipse cx="52" cy="24" rx="9.5" ry="9" fill={`url(#wormSkin-${id})`} />
          <path d="M 52 15 C 53 24, 53 28, 51 33" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 4 */}
          <ellipse cx="42" cy="24.5" rx="9" ry="8.5" fill={`url(#wormSkin-${id})`} />
          <path d="M 42 16 C 43 24, 43 28, 41 33" stroke="#C5C5A8" strokeWidth="1.2" fill="none" />

          {/* Segment 3 - Distinctive Crescent Eye-Spot Pattern */}
          <ellipse cx="32" cy="25" rx="8" ry="8" fill={`url(#wormSkin-${id})`} />
          {/* Crescent eye-spot marking */}
          <path d="M 31 19 Q 34 20, 33 23 Q 30 22, 31 19 Z" fill="#6A492B" opacity="0.85" />
          <circle cx="32.5" cy="21" r="0.8" fill="#FFF" />

          {/* Segment 2 */}
          <ellipse cx="23" cy="26" rx="7" ry="7" fill={`url(#wormSkin-${id})`} />
          {/* Subtle thoracic marking */}
          <circle cx="23" cy="21.5" r="1.2" fill="#805634" opacity="0.7" />

          {/* Segment 1 & Head Capsule */}
          <g className="worm-head" style={{ transformOrigin: '20px 27px' }}>
            {/* Neck fold */}
            <ellipse cx="16" cy="27" rx="5.5" ry="6" fill={`url(#wormSkin-${id})`} />
            {/* Dark sclerotized Head */}
            <circle cx="11" cy="27.5" r="5" fill={`url(#wormHead-${id})`} />
            {/* Mouthparts & antenna */}
            <circle cx="8" cy="29" r="1.5" fill="#321B0A" />
            <path d="M 8 26 L 6 24" stroke="#5A3516" strokeWidth="1" strokeLinecap="round" />
            <path d="M 8 30 L 6 32" stroke="#5A3516" strokeWidth="1" strokeLinecap="round" />
            {/* Head shine */}
            <circle cx="10" cy="25.5" r="1.2" fill="#E8B084" opacity="0.6" />
          </g>
        </g>

        {/* Lateral Spiracles (micro breathing pores along body) */}
        <g className="spiracles" fill="#856445" opacity="0.75">
          <circle cx="23" cy="27" r="0.7" />
          <circle cx="32" cy="26" r="0.7" />
          <circle cx="42" cy="25.5" r="0.7" />
          <circle cx="52" cy="25" r="0.7" />
          <circle cx="64" cy="25" r="0.7" />
          <circle cx="76" cy="25" r="0.7" />
          <circle cx="88" cy="25" r="0.7" />
          <circle cx="100" cy="25.5" r="0.7" />
          <circle cx="111" cy="26" r="0.7" />
          <circle cx="121" cy="27" r="0.7" />
        </g>

        {/* Dorsal Highlights */}
        <path
          d="M 24 20 Q 50 17, 85 17 Q 110 18, 126 21"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
          fill="none"
        />
      </svg>

      <style jsx>{`
        @keyframes silkwormCrawl {
          0% {
            transform: translateX(0px) scaleY(1);
          }
          15% {
            transform: translateX(4px) scaleY(0.96) scaleX(0.98);
          }
          30% {
            transform: translateX(10px) scaleY(1.05) scaleX(0.95);
          }
          50% {
            transform: translateX(18px) scaleY(0.98) scaleX(1.02);
          }
          70% {
            transform: translateX(26px) scaleY(1.04) scaleX(0.97);
          }
          85% {
            transform: translateX(34px) scaleY(0.97) scaleX(1.01);
          }
          100% {
            transform: translateX(40px) scaleY(1);
          }
        }

        .silkworm-container:hover .worm-head {
          animation: headWiggle 1.5s ease-in-out infinite alternate;
        }

        @keyframes headWiggle {
          0% { transform: rotate(-4deg); }
          100% { transform: rotate(5deg); }
        }

        @keyframes tooltipFadeIn {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(-10px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          svg {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
```

### `src/components/YieldPrediction.js`

```javascript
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
```

### `src/components/YoloVisualization.js`

```javascript
'use client';
import { useState } from 'react';

/**
 * SILKMITRA AI — Two-Stage Vision & YOLO Bounding-Box Visualizer
 *
 * Implements coordinate-normalized SVG overlays directly over uploaded photographs.
 * Fully localized across English, Hindi, Kannada, and Marathi via t.leafSection.
 */
export default function YoloVisualization({
  imageSrc,
  yoloDetection,
  diseaseDiagnosis,
  auxiliaryFeatures,
  t,
  translateBackend
}) {
  const [selectedBoxIndex, setSelectedBoxIndex] = useState(null);
  const [showAuxDetails, setShowAuxDetails] = useState(false);

  const ls = t?.leafSection || {};
  const boxes = yoloDetection?.detected_boxes || [];
  const candidateRegions = yoloDetection?.candidate_regions || [];
  const boxCount = yoloDetection?.box_count || boxes.length;
  const isHealthy = diseaseDiagnosis?.is_healthy ?? true;

  return (
    <div
      style={{
        marginTop: '24px',
        marginBottom: '24px',
        borderRadius: 'var(--radius-md, 12px)',
        background: 'linear-gradient(135deg, rgba(10, 32, 22, 0.85) 0%, rgba(5, 18, 12, 0.95) 100%)',
        border: '1.5px solid rgba(164, 212, 154, 0.35)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        overflow: 'hidden'
      }}
    >
      {/* Top Banner: Two-Stage Computer Vision Architecture */}
      <div
        style={{
          padding: '16px 22px',
          background: 'rgba(23, 77, 53, 0.55)',
          borderBottom: '1px solid rgba(164, 212, 154, 0.25)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              backgroundColor: '#8BC34A',
              color: '#071B12',
              fontWeight: 800,
              fontSize: '0.85rem'
            }}
          >
            2S
          </span>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FAF8F0', margin: 0 }}>
              {ls.twoStageTitle || "Two-Stage Vision Architecture"}
            </h4>
            <div style={{ fontSize: '0.74rem', color: '#A4D49A' }}>
              {ls.twoStageSubtitle || "Stage 1 (YOLO Spatial Localization) ➔ Stage 2 (SVM 48-D Clinical Pathology)"}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              background: 'rgba(255, 193, 7, 0.15)',
              color: '#FFE29A',
              border: '1px solid rgba(255, 193, 7, 0.4)'
            }}
          >
            {ls.roiExperimentalBadge || "Candidate Foliar Lesions (ROI) • Experimental Computer Vision Localization"}
          </span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              background: boxCount > 0 ? 'rgba(255, 152, 0, 0.2)' : 'rgba(139, 195, 74, 0.2)',
              color: boxCount > 0 ? '#FFB74D' : '#C8E6C9',
              border: `1px solid ${boxCount > 0 ? 'rgba(255, 152, 0, 0.5)' : 'rgba(139, 195, 74, 0.5)'}`
            }}
          >
            {boxCount > 0 ? `${boxCount} ${boxCount > 1 ? (ls.regionsLabel || 'Regions') : (ls.regionLabel || 'Region')}` : (ls.noFocalLesions || 'No Focal Lesions')}
          </span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              background: isHealthy ? 'rgba(76, 175, 80, 0.2)' : 'rgba(244, 67, 54, 0.2)',
              color: isHealthy ? '#81C784' : '#EF9A9A',
              border: `1px solid ${isHealthy ? '#4CAF50' : '#E57373'}`
            }}
          >
            SVM: {diseaseDiagnosis ? (translateBackend ? translateBackend(diseaseDiagnosis.predicted_class) : diseaseDiagnosis.predicted_class) : (ls.pending || 'Pending')}
          </span>
        </div>
      </div>

      <div style={{ padding: '22px' }}>
        {/* Main Side-by-Side: Image Overlay View & Detection Telemetry */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '24px',
            alignItems: 'start'
          }}
        >
          {/* Left: Responsive Annotated Image with Normalized SVG Bounding Boxes */}
          <div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#FAF8F0',
                marginBottom: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{ls.annotatedFoliar || "Annotated Foliar Image (Spatial ROI Overlay)"}</span>
              <span style={{ fontSize: '0.72rem', color: '#A4D49A' }}>
                {ls.boxNormalizedTip || "Boxes scaled via coordinate normalization"}
              </span>
            </div>

            <div
              style={{
                position: 'relative',
                width: '100%',
                borderRadius: '8px',
                overflow: 'hidden',
                backgroundColor: '#05140B',
                border: '1.5px solid rgba(164, 212, 154, 0.3)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)'
              }}
            >
              {/* Underneath: The actual uploaded leaf photograph */}
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={ls.yoloAlt || "Uploaded mulberry leaf with YOLO bounding box overlay"}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    objectFit: 'contain',
                    maxHeight: '380px',
                    margin: '0 auto'
                  }}
                />
              ) : (
                <div
                  style={{
                    height: '240px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#A4D49A',
                    fontSize: '0.86rem'
                  }}
                >
                  {ls.previewUnavailable || "Image preview unavailable"}
                </div>
              )}

              {/* Overneath: Normalized SVG Coordinate Layer (viewBox 0 0 1000 1000) */}
              {imageSrc && (
                <svg
                  viewBox="0 0 1000 1000"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'all'
                  }}
                >
                  {boxes.map((box, idx) => {
                    const norm = box.box_normalized || [];
                    if (norm.length !== 4) return null;

                    const [nx1, ny1, nx2, ny2] = norm;
                    const x = nx1 * 1000;
                    const y = ny1 * 1000;
                    const width = Math.max(12, (nx2 - nx1) * 1000);
                    const height = Math.max(12, (ny2 - ny1) * 1000);

                    const isSelected = selectedBoxIndex === idx;
                    const strokeColor = isSelected ? '#00E676' : '#FF9100';
                    const fillColor = isSelected ? 'rgba(0, 230, 118, 0.25)' : 'rgba(255, 145, 0, 0.18)';

                    return (
                      <g
                        key={idx}
                        onClick={() => setSelectedBoxIndex(isSelected ? null : idx)}
                        style={{ cursor: 'pointer' }}
                      >
                        {/* Bounding Box Rectangle */}
                        <rect
                          x={x}
                          y={y}
                          width={width}
                          height={height}
                          fill={fillColor}
                          stroke={strokeColor}
                          strokeWidth="3.5"
                          rx="4"
                          strokeDasharray={isSelected ? '6,3' : 'none'}
                        />

                        {/* Top-Left Class & Confidence Pill */}
                        <g transform={`translate(${x}, ${Math.max(22, y)})`}>
                          <rect
                            x="0"
                            y="-20"
                            width={Math.min(260, Math.max(130, width * 0.9))}
                            height="20"
                            fill="rgba(0, 0, 0, 0.85)"
                            stroke={strokeColor}
                            strokeWidth="1.2"
                            rx="3"
                          />
                          <text
                            x="6"
                            y="-6"
                            fill="#FFFFFF"
                            fontSize="11"
                            fontFamily="sans-serif"
                            fontWeight="bold"
                          >
                            #{idx + 1} {box.class_name?.slice(0, 14)} ({(box.confidence * 100).toFixed(0)}%)
                          </text>
                        </g>

                        {/* Corner Accents */}
                        <circle cx={x} cy={y} r="3" fill="#FFFFFF" />
                        <circle cx={x + width} cy={y} r="3" fill="#FFFFFF" />
                        <circle cx={x} cy={y + height} r="3" fill="#FFFFFF" />
                        <circle cx={x + width} cy={y + height} r="3" fill="#FFFFFF" />
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            {/* Interaction Tip */}
            {boxes.length > 0 && (
              <div
                style={{
                  marginTop: '8px',
                  fontSize: '0.74rem',
                  color: '#A4D49A',
                  textAlign: 'center'
                }}
              >
                {ls.clickBoxTip || "Tip: Click on any orange bounding box above to inspect its regional classification."}
              </div>
            )}
          </div>

          {/* Right: Stage 1 & Stage 2 Detailed Breakdown Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Stage 1 Card: YOLOv8 Spatial Localization */}
            <div
              style={{
                padding: '16px',
                borderRadius: '8px',
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 152, 0, 0.35)',
                borderLeft: '4px solid #FF9800'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#FFB74D', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {ls.stage1Title || "Stage 1: Spatial Localization (YOLOv8)"}
                </span>
                <span style={{ fontSize: '0.7rem', color: '#FFE0B2', background: 'rgba(255, 152, 0, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                  Ultralytics YOLOv8n (3.2M params)
                </span>
              </div>

              {boxCount > 0 ? (
                <div>
                  <div style={{ fontSize: '0.92rem', color: '#FAF8F0', marginBottom: '8px' }}>
                    {ls.identifiedPrefix || "Identified"} <strong>{boxCount} {boxCount > 1 ? (ls.regionsLabel || 'regions') : (ls.regionLabel || 'region')}</strong> {ls.identifiedSuffix || "on the foliage surface."}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#D4EDDA', lineHeight: 1.5, marginBottom: '10px' }}>
                    {ls.dominantVisual || "Dominant visual feature:"} <strong>{translateBackend ? translateBackend(yoloDetection.dominant_lesion || 'Candidate Lesion') : (yoloDetection.dominant_lesion || 'Candidate Lesion')}</strong> {ls.peakConfidence || "with peak confidence of"} <strong>{((yoloDetection.highest_confidence || 0) * 100).toFixed(1)}%</strong>.
                  </div>

                  {/* List of Localized Boxes */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '150px', overflowY: 'auto' }}>
                    {boxes.map((b, i) => {
                      const isSel = selectedBoxIndex === i;
                      const roi = candidateRegions[i];
                      return (
                        <div
                          key={i}
                          onClick={() => setSelectedBoxIndex(isSel ? null : i)}
                          style={{
                            padding: '6px 10px',
                            borderRadius: '5px',
                            background: isSel ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                            border: `1px solid ${isSel ? '#00E676' : 'rgba(255, 255, 255, 0.1)'}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            cursor: 'pointer',
                            fontSize: '0.76rem',
                            color: '#FAF8F0'
                          }}
                        >
                          <div>
                            <strong style={{ color: isSel ? '#00E676' : '#FFB74D' }}>{ls.regionLabel || 'Region'} #{i + 1}:</strong> {translateBackend ? translateBackend(b.class_name) : b.class_name}
                            {roi && (
                              <span style={{ marginLeft: '8px', color: '#A4D49A', fontStyle: 'italic' }}>
                                (➔ SVM: {translateBackend ? translateBackend(roi.svm_classified_class) : roi.svm_classified_class})
                              </span>
                            )}
                          </div>
                          <div style={{ color: '#FFE0B2', fontFamily: 'monospace' }}>
                            {(b.confidence * 100).toFixed(1)}%
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div style={{ padding: '8px 0', color: '#C8E6C9', fontSize: '0.84rem', lineHeight: 1.55 }}>
                  ✓ <strong>{ls.noFocalLesions || "No focal lesion clusters localized."}</strong> {ls.noFocalLesionsDesc || "The leaf surface is free of localized necrosis or pustule clusters above the detection threshold. The entire leaf blade was forwarded directly to Stage 2 for holistic 48-D spectrometry."}
                </div>
              )}

              <div style={{ marginTop: '10px', fontSize: '0.7rem', color: '#FFE082', borderTop: '1px solid rgba(255, 152, 0, 0.15)', paddingTop: '6px' }}>
                {ls.yoloNote || "Note: YOLO localizes spatial candidate boundaries only. Certified disease diagnosis is performed by the 48-D SVM pipeline below."}
              </div>
            </div>

            {/* Stage 2 Card: SVM 48-D Fine-Grained Agronomic Classifier */}
            <div
              style={{
                padding: '16px',
                borderRadius: '8px',
                background: 'rgba(0, 0, 0, 0.35)',
                border: isHealthy ? '1px solid rgba(76, 175, 80, 0.4)' : '1px solid rgba(244, 67, 54, 0.4)',
                borderLeft: `4px solid ${isHealthy ? '#4CAF50' : '#F44336'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: isHealthy ? '#A4D49A' : '#FFCDD2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {ls.stage2Title || "Stage 2: Clinical Classification (48-D SVM)"}
                </span>
                <span style={{ fontSize: '0.7rem', color: '#FAF8F0', background: 'rgba(255, 255, 255, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                  {ls.benchmarkAccuracy || "97.21% Accuracy"}
                </span>
              </div>

              {diseaseDiagnosis ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                    <h5 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FAF8F0', margin: 0 }}>
                      {translateBackend ? translateBackend(diseaseDiagnosis.predicted_class) : diseaseDiagnosis.predicted_class}
                    </h5>
                    <span style={{ fontSize: '0.8rem', color: '#A4D49A', fontWeight: 700 }}>
                      ({(diseaseDiagnosis.confidence_score * 100).toFixed(1)}% {ls.diagnosticConfidence || 'Confidence'})
                    </span>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: '#D4EDDA', fontStyle: 'italic', marginBottom: '8px' }}>
                    {ls.causalPathogen || "Pathogen:"} <strong>{translateBackend ? translateBackend(diseaseDiagnosis.pathogen) : diseaseDiagnosis.pathogen}</strong>
                  </div>

                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      background: isHealthy ? 'rgba(46, 125, 50, 0.3)' : 'rgba(198, 40, 40, 0.3)',
                      border: `1px solid ${isHealthy ? 'rgba(76, 175, 80, 0.5)' : 'rgba(239, 83, 80, 0.5)'}`,
                      fontSize: '0.8rem',
                      color: isHealthy ? '#E8F5E9' : '#FFEBEE',
                      lineHeight: 1.5
                    }}
                  >
                    <strong>{ls.silkwormSafety || "Silkworm Feeding Verdict"}: </strong>
                    {diseaseDiagnosis.safe_for_silkworms
                      ? (ls.safeToFeed || 'Approved for silkworm feeding across all instars (chawki and late age).')
                      : (ls.unsafeToFeed || 'HAZARDOUS FOR SILKWORMS. Do NOT feed infected foliage to 1st–4th instar silkworms.')}
                  </div>
                </div>
              ) : (
                <div style={{ fontSize: '0.82rem', color: '#D4EDDA' }}>
                  {ls.awaitingSvm || "Awaiting SVM feature classification..."}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Toggle Button for Auxiliary Computer Vision Descriptors */}
        {auxiliaryFeatures && (
          <div style={{ marginTop: '20px', borderTop: '1px solid rgba(164, 212, 154, 0.2)', paddingTop: '16px' }}>
            <button
              type="button"
              onClick={() => setShowAuxDetails(!showAuxDetails)}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(164, 212, 154, 0.3)',
                color: '#D4EDDA',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 600
              }}
            >
              <span>{showAuxDetails ? '▼' : '▶'} {ls.auxDescriptors || "Auxiliary Computer Vision Descriptors (LBP, Histograms, Morphology)"}</span>
            </button>

            {/* Collapsible Auxiliary Metrics Panel */}
            {showAuxDetails && (
              <div
                style={{
                  marginTop: '16px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                  gap: '14px',
                  animation: 'fadeIn 0.3s ease-in'
                }}
              >
                {/* 1. LBP Micro-Texture */}
                {auxiliaryFeatures.lbp_texture && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.lbpTextureTitle || "LBP Micro-Texture (P=8, R=1)"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {translateBackend ? translateBackend(auxiliaryFeatures.lbp_texture.interpretation) : auxiliaryFeatures.lbp_texture.interpretation}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.uniformityLabel || "Uniformity:"} {auxiliaryFeatures.lbp_texture.uniformity} • {ls.roughnessLabel || "Roughness:"} {auxiliaryFeatures.lbp_texture.roughness_index}
                    </div>
                  </div>
                )}

                {/* 2. Color Histograms */}
                {auxiliaryFeatures.color_histograms && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.colorHistTitle || "Multi-Channel Histograms"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {ls.peakHueLabel || "Peak Hue:"} {auxiliaryFeatures.color_histograms.peak_hue_deg}°
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.grBalanceLabel || "G/R Balance:"} {auxiliaryFeatures.color_histograms.green_red_balance} • {ls.hueEntropyLabel || "Hue Entropy:"} {auxiliaryFeatures.color_histograms.hue_entropy}
                    </div>
                  </div>
                )}

                {/* 3. Contour Morphology */}
                {auxiliaryFeatures.contour_morphology && auxiliaryFeatures.contour_morphology.contour_found && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.contourMorphTitle || "Contour Morphology"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {translateBackend ? translateBackend(auxiliaryFeatures.contour_morphology.shape_interpretation) : auxiliaryFeatures.contour_morphology.shape_interpretation}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.solidityLabel || "Solidity:"} {auxiliaryFeatures.contour_morphology.solidity} • {ls.compactnessLabel || "Compactness:"} {auxiliaryFeatures.contour_morphology.compactness}
                    </div>
                  </div>
                )}

                {/* 4. OpenCV Preprocessing Pipeline */}
                {auxiliaryFeatures.opencv_preprocessing && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px 14px', borderRadius: '6px', border: '1px solid rgba(164, 212, 154, 0.15)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#A4D49A', fontWeight: 800, textTransform: 'uppercase' }}>
                      {ls.opencvPreTitle || "OpenCV Preprocessing"}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#FAF8F0', marginTop: '4px', fontWeight: 700 }}>
                      {ls.otsuLabel || "Otsu Threshold:"} {auxiliaryFeatures.opencv_preprocessing.otsu_threshold}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#D4EDDA', marginTop: '4px' }}>
                      {ls.edgeDensityLabel || "Edge Density:"} {auxiliaryFeatures.opencv_preprocessing.edge_density} • {ls.leafPixelRatioLabel || "Leaf Pixel Ratio:"} {auxiliaryFeatures.opencv_preprocessing.leaf_pixel_ratio}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
```

### `src/context/LanguageContext.js`

```javascript
'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../lib/translations';
import { localizeBackendText, localizeBackendArray } from '../lib/localizeBackend';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English', native: 'English' },
  { code: 'hi', short: 'HI', label: 'हिंदी', native: 'हिंदी (Hindi)' },
  { code: 'kn', short: 'KN', label: 'ಕನ್ನಡ', native: 'ಕನ್ನಡ (Kannada)' },
  { code: 'mr', short: 'MR', label: 'मराठी', native: 'मराठी (Marathi)' }
];

const VALID_CODES = ['en', 'hi', 'kn', 'mr'];
const STORAGE_KEY = 'silkmitra_preferred_lang';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
  languages: SUPPORTED_LANGUAGES,
  translateBackend: (text) => text,
  translateBackendList: (list) => list
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [isInitialized, setIsInitialized] = useState(false);

  // Load persisted language safely on client mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(STORAGE_KEY);
      if (savedLang && VALID_CODES.includes(savedLang)) {
        setLangState(savedLang);
        if (typeof document !== 'undefined') {
          document.documentElement.lang = savedLang;
        }
      }
    } catch (e) {
      console.warn('Could not retrieve language from localStorage:', e);
    }
    setIsInitialized(true);
  }, []);

  const setLang = (newLang) => {
    const validLang = VALID_CODES.includes(newLang) ? newLang : 'en';
    setLangState(validLang);
    try {
      localStorage.setItem(STORAGE_KEY, validLang);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = validLang;
      }
    } catch (e) {
      console.warn('Could not persist language to localStorage:', e);
    }
  };

  const t = translations[lang] || translations.en;

  const translateBackend = (text) => {
    return localizeBackendText(text, lang);
  };

  const translateBackendList = (list) => {
    return localizeBackendArray(list, lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t,
        languages: SUPPORTED_LANGUAGES,
        translateBackend,
        translateBackendList,
        isInitialized
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Graceful fallback if used outside provider
    return {
      lang: 'en',
      setLang: () => {},
      t: translations.en,
      languages: SUPPORTED_LANGUAGES,
      translateBackend: (text) => text,
      translateBackendList: (list) => list,
      isInitialized: true
    };
  }
  return context;
}

export default LanguageContext;
```

### `src/lib/api.js`

```javascript
/**
 * Centralized API Client for SILKMITRA AI Frontend
 * Connects directly to the FastAPI backend endpoints (port 8001 / 8000).
 * Includes:
 *  - In-flight identical request deduplication (prevents React Strict Mode / double-click floods)
 *  - Client-side HTTP 429 cooldown tracking respecting Retry-After headers
 *  - Zero automatic retry storms
 */

let activeApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8001";

const inflightRequests = new Map();
const rateLimitCooldowns = new Map(); // scope -> unix epoch ms when next attempt is allowed

export class ApiRateLimitError extends Error {
  constructor(message, retryAfterSeconds = 60, scope = "default") {
    super(message);
    this.name = "ApiRateLimitError";
    this.status = 429;
    this.retryAfterSeconds = retryAfterSeconds;
    this.scope = scope;
  }
}

export function getApiBaseUrl() {
  return activeApiBaseUrl;
}

export function setApiBaseUrl(url) {
  activeApiBaseUrl = url;
}

export function getScopeCooldownRemainingSeconds(scope) {
  const until = rateLimitCooldowns.get(scope);
  if (!until) return 0;
  const remaining = Math.ceil((until - Date.now()) / 1000);
  if (remaining <= 0) {
    rateLimitCooldowns.delete(scope);
    return 0;
  }
  return remaining;
}

/**
 * Helper to execute fetch with timeout + optional external AbortSignal
 */
async function fetchWithTimeout(resource, options = {}, timeout = 12000) {
  const controller = new AbortController();
  const externalSignal = options.signal;

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }
  }

  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(resource, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    if (externalSignal) externalSignal.removeEventListener("abort", onExternalAbort);
    return response;
  } catch (error) {
    clearTimeout(id);
    if (externalSignal) externalSignal.removeEventListener("abort", onExternalAbort);
    if (error.name === "AbortError") {
      if (externalSignal?.aborted) {
        throw error;
      }
      throw new Error("Request timed out. The server took too long to respond.");
    }
    throw error;
  }
}

/**
 * Shared JSON request runner with cooldown respect & single-flight deduplication
 */
async function executeApiJson(url, options = {}, timeout = 10000, scope = "default", fallbackPrefix = "Server error") {
  const waitSec = getScopeCooldownRemainingSeconds(scope);
  if (waitSec > 0) {
    throw new ApiRateLimitError(
      `Too many requests for ${scope.replace("_", " ")}. Please wait ${waitSec} seconds before submitting more queries.`,
      waitSec,
      scope
    );
  }

  const method = (options.method || "GET").toUpperCase();
  const bodyKey = typeof options.body === "string" ? options.body : "";
  const dedupeKey = `${method}:${url}:${bodyKey}`;

  if (!options.signal && inflightRequests.has(dedupeKey)) {
    return inflightRequests.get(dedupeKey);
  }

  const requestPromise = (async () => {
    const res = await fetchWithTimeout(url, options, timeout);
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }

    if (res.status === 429) {
      const headerRetry = parseInt(res.headers.get("Retry-After") || "", 10);
      const bodyRetry = typeof data.retry_after_seconds === "number" ? data.retry_after_seconds : NaN;
      const retryAfter = Number.isFinite(bodyRetry)
        ? Math.max(1, bodyRetry)
        : Number.isFinite(headerRetry)
        ? Math.max(1, headerRetry)
        : 30;
      rateLimitCooldowns.set(scope, Date.now() + retryAfter * 1000);
      const msg =
        data.detail ||
        `Too many requests for ${scope.replace("_", " ")}. Please wait ${retryAfter} seconds before submitting more queries.`;
      throw new ApiRateLimitError(msg, retryAfter, scope);
    }

    if (!res.ok) {
      const detail = Array.isArray(data.detail)
        ? data.detail.map((d) => d.msg || JSON.stringify(d)).join("; ")
        : data.detail;
      throw new Error(detail || `${fallbackPrefix} (${res.status})`);
    }

    return data;
  })();

  if (!options.signal) {
    inflightRequests.set(dedupeKey, requestPromise);
    requestPromise.finally(() => {
      if (inflightRequests.get(dedupeKey) === requestPromise) {
        inflightRequests.delete(dedupeKey);
      }
    });
  }

  return requestPromise;
}

/**
 * 1. Health check with smart port fallback
 */
export async function checkBackendHealth() {
  const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const isCloudBase = activeApiBaseUrl.startsWith('https://');

  let candidateUrls = [activeApiBaseUrl];

  // Only probe local fallback ports in non-production local development
  if (process.env.NODE_ENV !== 'production' && !isHttps && !isCloudBase) {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
    candidateUrls.push(
      `http://${hostname}:8001`,
      "http://127.0.0.1:8001",
      "http://localhost:8001",
      `http://${hostname}:8000`,
      "http://127.0.0.1:8000"
    );
  }

  const uniqueCandidates = Array.from(new Set(candidateUrls));

  for (const baseUrl of uniqueCandidates) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}/health`, {}, 3000);
      if (res.ok) {
        const data = await res.json();
        activeApiBaseUrl = baseUrl;
        return { isOnline: true, data, port: new URL(baseUrl).port || "8001" };
      }
    } catch {
      // Try next candidate
    }
  }

  return { isOnline: false, error: "Backend server is unreachable on port 8001 or 8000." };
}

/**
 * 2. Upload and analyze mulberry leaf image
 */
export async function uploadAndAnalyzeLeaf(file) {
  if (!file) throw new Error("No image file provided.");

  const formData = new FormData();
  formData.append("file", file);

  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/leaf-analysis`,
    { method: "POST", body: formData },
    15000,
    "leaf_analysis",
    "Server error"
  );
}

/**
 * 3. Retrieve climate data
 */
export async function fetchClimateData({ location, lat, lon, signal = undefined }) {
  const params = new URLSearchParams();
  if (lat !== undefined && lat !== null && lon !== undefined && lon !== null) {
    params.append("lat", lat.toString());
    params.append("lon", lon.toString());
  } else if (location) {
    params.append("location", location);
  }

  const queryString = params.toString() ? `?${params.toString()}` : "";
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/climate${queryString}`,
    { signal },
    8000,
    "climate",
    "Climate service error"
  );
}

/**
 * 4. Silkworm Rearing Capacity Prediction
 */
export async function fetchRearingCapacity(payload, signal = undefined) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/rearing-capacity`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal
    },
    10000,
    "rearing_capacity",
    "Prediction error"
  );
}

/**
 * Backward-compatible alias for fetchRearingCapacity
 */
export async function fetchYieldPrediction(payload, signal = undefined) {
  return fetchRearingCapacity(payload, signal);
}

/**
 * 5. Silkworm Rearing Recommendations
 */
export async function fetchRecommendations(payload, signal = undefined) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/recommendations`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal
    },
    10000,
    "recommendations",
    "Recommendation error"
  );
}

/**
 * 6. Verified Sericulture Knowledge Base
 */
export async function fetchKnowledgeTopics({ category, search } = {}) {
  const params = new URLSearchParams();
  if (category) params.append("category", category);
  if (search) params.append("search", search);
  const qs = params.toString() ? `?${params.toString()}` : "";

  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/knowledge${qs}`,
    {},
    8000,
    "dashboard_sync",
    "Knowledge service error"
  );
}

/**
 * 7. Submit Field Leaf Sample for Pathologist Review
 */
export async function submitFieldSample(formData) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/collect-sample`,
    { method: "POST", body: formData },
    15000,
    "default",
    "Collection error"
  );
}

/**
 * 8. Anonymous Farmer History Tracking
 */
export async function recordFarmerHistory({ session_type, inputs_summary, outcome_summary, notes }) {
  const formData = new FormData();
  formData.append("session_type", session_type);
  formData.append("inputs_summary_json", JSON.stringify(inputs_summary));
  formData.append("outcome_summary_json", JSON.stringify(outcome_summary));
  if (notes) formData.append("notes", notes);

  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/history`,
    { method: "POST", body: formData },
    8000,
    "dashboard_sync",
    "History save error"
  );
}

export async function fetchFarmerHistory(limit = 10, session_type = null) {
  const params = new URLSearchParams();
  if (limit) params.append("limit", limit.toString());
  if (session_type) params.append("session_type", session_type);
  const qs = params.toString() ? `?${params.toString()}` : "";
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/history${qs}`,
    {},
    8000,
    "dashboard_sync",
    "History fetch error"
  );
}

export async function compareFarmerSessions(session_1, session_2) {
  const params = new URLSearchParams({ session_1, session_2 });
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/history/compare?${params.toString()}`,
    {},
    8000,
    "dashboard_sync",
    "Comparison failed"
  );
}

/**
 * 9. Sericulture AI Assistant Chat
 */
export async function askAssistant(message, language = "en", farm_context = null) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/assistant/chat`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, language, farm_context })
    },
    10000,
    "assistant",
    "Assistant error"
  );
}

/**
 * 10. Integrated Sericulture Decision Engine
 */
export async function fetchIntegratedDecision(payload, signal = undefined) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/decision-support`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal
    },
    10000,
    "dashboard_sync",
    "Decision Engine error"
  );
}
```

### `src/lib/localizeBackend.js`

```javascript
/**
 * SILKMITRA AI — Backend Response Localization Engine
 * Transparently translates backend messages, observations, climate advisories,
 * and agronomic explanations into Hindi, Kannada, and Marathi while preserving
 * all numeric measurements, scientific units, and agronomic precision.
 */

// Weather condition translations (case-insensitive lookup)
const WEATHER_CONDITIONS = {
  'clear': { hi: 'साफ़ मौसम', kn: 'ಸ್ವಚ್ಛ ಹವಾಮಾನ', mr: 'निरभ्र हवामान' },
  'clear sky': { hi: 'साफ़ आसमान', kn: 'ಸ್ವಚ್ಛ ಆಕಾಶ', mr: 'निरभ्र आकाश' },
  'sunny': { hi: 'धूप खिली हुई', kn: 'ಬಿಸಿಲಿನ ವಾತಾವರಣ', mr: 'सूर्यप्रकाश' },
  'mainly clear': { hi: 'मुख्यतः साफ़', kn: 'ಪ್ರಮುಖವಾಗಿ ಸ್ಪಷ್ಟ', mr: 'बहुतांशी स्वच्छ' },
  'partly cloudy': { hi: 'आंशिक रूप से बादल', kn: 'ಭಾಗಶಃ ಮೋಡ ಕವಿದ', mr: 'अंशतः ढगाळ' },
  'overcast': { hi: 'घने बादल', kn: 'ದಟ್ಟ ಮೋಡ ಕವಿದಿದೆ', mr: 'ढगाळ वातावरण' },
  'fog': { hi: 'कोहरा / धुंध', kn: 'ದಟ್ಟ ಮಂಜು', mr: 'धुके' },
  'depositing rime fog': { hi: 'घना कोहरा', kn: 'ದಟ್ಟ ಹಿಮ ಮಂಜು', mr: 'दाट धुके' },
  'rain': { hi: 'बारिश', kn: 'ಮಳೆ', mr: 'पाऊस' },
  'drizzle': { hi: 'हल्की बूंदाबांदी', kn: 'ತುಂತುರು ಮಳೆ', mr: 'रिमझिम पाऊस' },
  'light drizzle': { hi: 'हल्की बूंदाबांदी', kn: 'ತುಂತುರು ಮಳೆ', mr: 'रिमझिम पाऊस' },
  'moderate drizzle': { hi: 'मध्यम बूंदाबांदी', kn: 'ಮಧ್ಯಮ ತುಂತುರು ಮಳೆ', mr: 'मध्यम रिमझिम' },
  'dense drizzle': { hi: 'घनी बूंदाबांदी', kn: 'ದಟ್ಟ ತುಂತುರು ಮಳೆ', mr: 'दाट रिमझिम' },
  'slight rain': { hi: 'हल्की बारिश', kn: 'ಹಗುರ ಮಳೆ', mr: 'हलका पाऊस' },
  'moderate rain': { hi: 'मध्यम बारिश', kn: 'ಮಧ್ಯಮ ಮಳೆ', mr: 'मध्यम पाऊस' },
  'heavy rain': { hi: 'भारी बारिश', kn: 'ಭಾರಿ ಮಳೆ', mr: 'मुसळधार पाऊस' },
  'showers': { hi: 'वर्षा की बौछारें', kn: 'ಮಳೆಯ ಸಿಂಚನ', mr: 'पावसाच्या सरी' },
  'slight rain showers': { hi: 'हल्की वर्षा की बौछारें', kn: 'ಹಗುರ ಮಳೆಯ ಸಿಂಚನ', mr: 'पावसाच्या हलक्या सरी' },
  'moderate rain showers': { hi: 'मध्यम वर्षा की बौछारें', kn: 'ಮಧ್ಯಮ ಮಳೆಯ ಸಿಂಚನ', mr: 'पावसाच्या मध्यम सरी' },
  'violent rain showers': { hi: 'तेज मूसलाधार बौछारें', kn: 'ತೀವ್ರ ಮಳೆಯ ಸಿಂಚನ', mr: 'मुसळधार सरी' },
  'thunderstorm': { hi: 'गरज के साथ बारिश', kn: 'ಗುಡುಗು ಸಹಿತ ಮಳೆ', mr: 'वादळी पाऊस' },
  'clear foliage': { hi: 'अनुकूल पर्णसमूह', kn: 'ಅನುಕೂಲಕರ ಎಲೆಗಳು', mr: 'अनुकूल पाने' }
};

// Known exact string mappings
const EXACT_MAPPINGS = {
  // --- User-Defined Silkworm Rearing Capacity Formula Exact Mappings ---
  'User-Defined Rearing Capacity Formula': {
    hi: 'उपयोगकर्ता-परिभाषित पालन क्षमता सूत्र',
    kn: 'ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಸೂತ್ರ',
    mr: 'वापरकर्ता-निर्धारित संगोपन क्षमता सूत्र'
  },
  'Mulberry Leaf Harvest': {
    hi: 'शहतूत पत्ती की फसल',
    kn: 'ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಕೊಯ್ಲು',
    mr: 'तुती पाला उत्पादन'
  },
  'Rearing Shed Area': {
    hi: 'पालन शेड क्षेत्रफल',
    kn: 'ಸಾಕಣೆ ಶೆಡ್ ವಿಸ್ತೀರ್ಣ',
    mr: 'संगोपन शेड क्षेत्रफळ'
  },
  'Balanced (Leaf & Shed Area Aligned)': {
    hi: 'संतुलित (पत्ती व शेड क्षेत्र दोनों समान)',
    kn: 'ಸಮತೋಲಿತ (ಎಲೆ ಮತ್ತು ಶೆಡ್ ವಿಸ್ತೀರ್ಣ ಸಮವಾಗಿದೆ)',
    mr: 'संतुलित (पाला व शेड क्षेत्रफळ समप्रमाणात)'
  },
  'User-defined calculation rule: floor(min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)). Not yet independently validated with field harvest data.': {
    hi: 'उपयोगकर्ता-परिभाषित गणना नियम: floor(min((पत्ती किग्रा / 1,100) × 50,000, (शेड क्षेत्र वर्ग फुट / 400) × 50,000))। यह अभी तक क्षेत्रीय फसल डेटा के साथ स्वतंत्र रूप से सत्यापित नहीं है।',
    kn: 'ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಲೆಕ್ಕಾಚಾರ ನಿಯಮ: floor(min((ಎಲೆ ಕೆಜಿ / 1,100) × 50,000, (ಶೆಡ್ ವಿಸ್ತೀರ್ಣ ಚ.ಅಡಿ / 400) × 50,000)). ಕ್ಷೇತ್ರ ಕೊಯ್ಲು ದತ್ತಾಂಶದೊಂದಿಗೆ ಇನ್ನೂ ಸ್ವತಂತ್ರವಾಗಿ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.',
    mr: 'वापरकर्ता-निर्धारित गणना नियम: floor(min((पाला किलो / १,१००) × ५०,०००, (शेड क्षेत्र चौ.फूट / ४००) × ५०,०००)). हे क्षेत्रीय उत्पादन डेटासह अद्याप स्वतंत्रपणे प्रमाणित नाही.'
  },
  'User-Defined Calculation Rule: Computes floor(min((Leaf kg / 1100) × 50,000, (Shed Area sq ft / 400) × 50,000)).': {
    hi: 'उपयोगकर्ता-परिभाषित गणना नियम: floor(min((पत्ती किग्रा / 1100) × 50,000, (शेड क्षेत्र वर्ग फुट / 400) × 50,000)) की गणना करता है।',
    kn: 'ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಲೆಕ್ಕಾಚಾರ ನಿಯಮ: floor(min((ಎಲೆ ಕೆಜಿ / 1100) × 50,000, (ಶೆಡ್ ವಿಸ್ತೀರ್ಣ ಚ.ಅಡಿ / 400) × 50,000)) ಅನ್ನು ಲೆಕ್ಕಹಾಕುತ್ತದೆ.',
    mr: 'वापरकर्ता-निर्धारित गणना नियम: floor(min((पाला किलो / 1100) × 50,000, (शेड क्षेत्र चौ.फूट / 400) × 50,000)) ची गणना करते.'
  },
  'Validation Notice: This user-defined formula has NOT yet been independently validated with multi-farm field harvest data.': {
    hi: 'सत्यापन सूचना: यह उपयोगकर्ता-परिभाषित सूत्र अभी तक बहु-खेत फसल डेटा से स्वतंत्र रूप से सत्यापित नहीं किया गया है।',
    kn: 'ದೃಢೀಕರಣ ಸೂಚನೆ: ಈ ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಸೂತ್ರವನ್ನು ಇನ್ನೂ ಬಹು-ತೋಟದ ಕ್ಷೇತ್ರ ಕೊಯ್ಲು ದತ್ತಾಂಶದೊಂದಿಗೆ ಸ್ವತಂತ್ರವಾಗಿ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.',
    mr: 'प्रमाणीकरण सूचना: हे वापरकर्ता-निर्धारित सूत्र अद्याप अनेक शेतांतील प्रत्यक्ष उत्पादन डेटासह स्वतंत्रपणे प्रमाणित केलेले नाही.'
  },
  'Breed Independence: The selected silkworm breed does not alter this formula until breed-calibrated field data is collected.': {
    hi: 'नस्ल स्वतंत्रता: नस्ल-आधारित क्षेत्रीय डेटा एकत्र होने तक चयनित रेशमकीट नस्ल इस सूत्र को नहीं बदलती है।',
    kn: 'ತಳಿ ಸ್ವಾತಂತ್ರ್ಯ: ತಳಿ-ಆಧಾರಿತ ಕ್ಷೇತ್ರ ದತ್ತಾಂಶ ಸಂಗ್ರಹಿಸುವವರೆಗೆ ಆಯ್ಕೆಮಾಡಿದ ರೇಷ್ಮೆ ಹುಳು ತಳಿಯು ಈ ಸೂತ್ರವನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.',
    mr: 'जात स्वातंत्र्य: जात-आधारित क्षेत्रीय डेटा संकलित होईपर्यंत निवडलेली रेशीम कीटक जात या सूत्रात बदल करत नाही.'
  },
  'Assumes healthy, disease-free mulberry leaves; diseased or damaged leaves should be excluded from usable leaf harvest weight.': {
    hi: 'स्वस्थ, रोगमुक्त शहतूत पत्तियां मानी गई हैं; रोगग्रस्त या क्षतिग्रस्त पत्तियों को उपयोग योग्य वजन से बाहर रखा जाना चाहिए।',
    kn: 'ಆರೋಗ್ಯಕರ, ರೋಗಮುಕ್ತ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳನ್ನು ಪರಿಗಣಿಸಲಾಗಿದೆ; ರೋಗಪೀಡಿತ ಅಥವಾ ಹಾನಿಗೊಳಗಾದ ಎಲೆಗಳನ್ನು ಬಳಕೆಯ ತೂಕದಿಂದ ಹೊರಗಿಡಬೇಕು.',
    mr: 'निरोगी आणि रोगमुक्त तुती पाला गृहीत धरला आहे; रोगट किंवा खराब झालेला पाला वापरण्यायोग्य वजनातून वगळावा.'
  },
  'ML Status Notice: Rule-based calculation active (no synthetic ML model trained; pending genuine farmer dataset collection).': {
    hi: 'ML स्थिति सूचना: नियम-आधारित गणना सक्रिय है (कोई सिंथेटिक ML मॉडल प्रशिक्षित नहीं है; वास्तविक किसान डेटा संग्रह की प्रतीक्षा है)।',
    kn: 'ML ಸ್ಥಿತಿ ಸೂಚನೆ: ನಿಯಮ-ಆಧಾರಿತ ಲೆಕ್ಕಾಚಾರ ಸಕ್ರಿಯವಾಗಿದೆ (ಯಾವುದೇ ಕೃತಕ ML ಮಾದರಿಗೆ ತರಬೇತಿ ನೀಡಿಲ್ಲ; ನೈಜ ರೈತ ದತ್ತಾಂಶ ಸಂಗ್ರಹಣೆಗೆ ಬಾಕಿ ಇದೆ).',
    mr: 'ML स्थिती सूचना: नियम-आधारित गणना सक्रिय आहे (कोणतेही कृत्रिम ML मॉडेल प्रशिक्षित केलेले नाही; प्रत्यक्ष शेतकरी डेटा संकलनाची प्रतीक्षा आहे).'
  },
  'Rearing Shed Area was not specified; capacity reflects leaf-supported silkworms only.': {
    hi: 'पालन शेड क्षेत्र निर्दिष्ट नहीं था; क्षमता केवल पत्ती-समर्थित रेशमकीटों को दर्शाती है।',
    kn: 'ಸಾಕಣೆ ಶೆಡ್ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿಲ್ಲ; ಸಾಮರ್ಥ್ಯವು ಎಲೆ-ಆಧಾರಿತ ರೇಷ್ಮೆ ಹುಳುಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.',
    mr: 'संगोपन शेड क्षेत्रफळ नमूद केलेले नाही; क्षमता केवळ पाला-आधारित रेशीम अळ्या दर्शवते.'
  },
  'Insufficient Resource Scale: Provided leaf harvest or shed area yields 0 complete silkworms under this calculation rule.': {
    hi: 'अपर्याप्त संसाधन मात्रा: इस गणना नियम के तहत दी गई पत्ती या शेड क्षेत्र से 0 पूर्ण रेशमकीट प्राप्त होते हैं।',
    kn: 'ಅಸಮರ್ಪಕ ಸಂಪನ್ಮೂಲ ಪ್ರಮಾಣ: ಈ ಲೆಕ್ಕಾಚಾರ ನಿಯಮದ ಅಡಿಯಲ್ಲಿ ನೀಡಿದ ಎಲೆ ಅಥವಾ ಶೆಡ್ ವಿಸ್ತೀರ್ಣದಿಂದ 0 ಸಂಪೂರ್ಣ ರೇಷ್ಮೆ ಹುಳುಗಳು ಬರುತ್ತವೆ.',
    mr: 'अपुरी संसाधन मर्यादा: या गणना नियमानुसार दिलेल्या पाला किंवा शेड क्षेत्रफळातून ० पूर्ण रेशीम अळ्या मिळतात.'
  },
  'Climate conditions are within acceptable rearing thresholds.': {
    hi: 'जलवायु परिस्थितियाँ रेशमकीट पालन की स्वीकार्य सीमा के भीतर हैं।',
    kn: 'ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳು ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆಯ ಸ್ವೀಕಾರಾರ್ಹ ಮಿತಿಯೊಳಗಿವೆ.',
    mr: 'हवामान परिस्थिती रेशीम कीटक संगोपनाच्या स्वीकार्य मर्यादेत आहे.'
  },
  // --- Legacy & Shared Sericulture Exact Mappings ---
  'Rearing Bed Floor Space': {
    hi: 'पालन बेड / फर्श का स्थान',
    kn: 'ಸಾಕಣೆ ಹಾಸಿಗೆ ನೆಲದ ಜಾಗ',
    mr: 'संगोपन बेड / जागेची मर्यादा'
  },
  'Balanced (Leaf & Space Aligned)': {
    hi: 'संतुलित (पत्ती व स्थान दोनों पर्याप्त)',
    kn: 'ಸಮತೋಲಿತ (ಎಲೆ ಮತ್ತು ಜಾಗ ಹೊಂದಿಕೆಯಾಗಿದೆ)',
    mr: 'संतुलित (पाला आणि जागा दोन्ही समप्रमाणात)'
  },
  'Scientifically Validated CSB/CSRTI Rule-Based Capacity Engine': {
    hi: 'वैज्ञानिक रूप से सत्यापित CSB/CSRTI नियम-आधारित क्षमता इंजन',
    kn: 'ವೈಜ್ಞಾನಿಕವಾಗಿ ದೃಢೀಕರಿಸಿದ CSB/CSRTI ನಿಯಮ-ಆಧಾರಿತ ಸಾಮರ್ಥ್ಯ ಎಂಜಿನ್',
    mr: 'वैज्ञानिकदृष्ट्या प्रमाणित CSB/CSRTI नियम-आधारित क्षमता इंजिन'
  },
  'Bivoltine Double Hybrid (CSR2 x CSR4)': {
    hi: 'बाइवोल्टाइन डबल हाइब्रिड (CSR2 x CSR4)',
    kn: 'ಬೈವೋಲ್ಟೈನ್ ಡಬಲ್ ಹೈಬ್ರಿಡ್ (CSR2 x CSR4)',
    mr: 'बायव्होल्टाईन डबल हायब्रीड (CSR2 x CSR4)'
  },
  'Scientifically grounded Central Silk Board (CSB) / CSRTI Mysuru resource-capacity recommendation (rule-based calculation, not trained on farmer ML records). Confirm final DFL brushing counts with your local Sericulture Extension Officer (SEO).': {
    hi: 'केंद्रीय रेशम बोर्ड (CSB) / CSRTI मैसूरु के वैज्ञानिक मानकों पर आधारित संसाधन-क्षमता सिफारिश (नियम-आधारित गणना, किसान ML रिकॉर्ड पर प्रशिक्षित नहीं)। अंतिम डीएफएल ब्रशिंग की पुष्टि अपने स्थानीय रेशम विस्तार अधिकारी (SEO) से करें।',
    kn: 'ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) / CSRTI ಮೈಸೂರು ವೈಜ್ಞಾನಿಕ ಮಾನದಂಡಗಳ ಆಧಾರಿತ ಸಾಮರ್ಥ್ಯ ಶಿಫಾರಸು (ನಿಯಮ-ಆಧಾರಿತ ಲೆಕ್ಕಾಚಾರ, ML ದತ್ತಾಂಶದ ಮೇಲೆ ತರಬೇತಿ ಪಡೆದಿಲ್ಲ). ಅಂತಿಮ DFL ಪ್ರಮಾಣವನ್ನು ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಯೊಂದಿಗೆ (SEO) ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    mr: 'केंद्रीय रेशीम मंडळ (CSB) / CSRTI म्हैसूरच्या वैज्ञानिक मानकांवर आधारित संसाधन-क्षमता शिफारस (नियम-आधारित गणना, शेतकरी ML नोंदींवर प्रशिक्षित नाही). अंतिम DFL प्रमाण स्थानिक रेशीम विस्तार अधिकाऱ्यांकडून (SEO) निश्चित करा.'
  },
  'Insufficient Resource Scale: Provided leaf or floor space is below the minimum needed to support 1 complete-cycle silkworm under CSB standards.': {
    hi: 'अपर्याप्त संसाधन मात्रा: दी गई पत्ती या स्थान CSB मानकों के अनुसार 1 पूर्ण-चक्र रेशमकीट के पालन के लिए न्यूनतम सीमा से कम है।',
    kn: 'ಅಸಮರ್ಪಕ ಸಂಪನ್ಮೂಲ ಪ್ರಮಾಣ: ನೀಡಿರುವ ಎಲೆ ಅಥವಾ ಸ್ಥಳವು CSB ಮಾನದಂಡಗಳ ಅಡಿಯಲ್ಲಿ 1 ಪೂರ್ಣ-ಚಕ್ರ ರೇಷ್ಮೆ ಹುಳುವನ್ನು ಸಾಕಲು ಅಗತ್ಯವಿರುವ ಕನಿಷ್ಠ ಮಿತಿಗಿಂತ ಕಡಿಮೆಯಿದೆ.',
    mr: 'अपुरी संसाधन मर्यादा: दिलेला पाला किंवा जागा CSB मानकांनुसार 1 पूर्ण-चक्र रेशीम अळी संगोपनासाठी आवश्यक किमान मर्यादेपेक्षा कमी आहे.'
  },
  'Assumes standard 450 active hatched larvae per Disease-Free Laying (DFL) (~85–90% effective hatching from ~500 eggs/DFL; CSB/CSRTI field range is 400–450 active larvae per DFL).': {
    hi: 'प्रति रोगमुक्त अंडा (DFL) मानक 450 सक्रिय लार्वा माने गए हैं (~500 अंडों से ~85–90% हैचिंग; CSB/CSRTI क्षेत्रीय सीमा 400–450 सक्रिय लार्वा/DFL है)।',
    kn: 'ಪ್ರತಿ DFL ಗೆ ಪ್ರಮಾಣಿತ 450 ಸಕ್ರಿಯ ಮರಿ ಹುಳುಗಳನ್ನು ಪರಿಗಣಿಸಲಾಗಿದೆ (~500 ಮೊಟ್ಟೆಗಳಿಂದ ~85–90% ಮರಿಗಳ ಹೊರಬರುವಿಕೆ; CSB/CSRTI ಕ್ಷೇತ್ರ ವ್ಯಾಪ್ತಿ 400–450 ಹುಳುಗಳು/DFL).',
    mr: 'प्रति रोगमुक्त अंडीपुंज (DFL) मानक 450 सक्रिय अळ्या गृहीत धरल्या आहेत (~500 अंड्यांपैकी ~85–90% उबवण; CSB/CSRTI क्षेत्रीय प्रमाण 400–450 अळ्या/DFL आहे).'
  },
  'Floor space limit evaluates peak 5th-instar bed expansion (~70% of lifelong feed occurs in the 5th instar); additional vertical rack space can relieve space bottlenecks.': {
    hi: 'फर्श स्थान सीमा चरम 5वीं अवस्था के बेड विस्तार पर आधारित है (जीवनभर के ~70% पत्तों की खपत 5वीं अवस्था में होती है); अतिरिक्त ऊर्ध्वाधर रैक स्थान की कमी को दूर कर सकते हैं।',
    kn: 'ನೆಲದ ಜಾಗದ ಮಿತಿಯು 5ನೇ ಹಂತದ ಗರಿಷ್ಠ ಹಾಸಿಗೆ ವಿಸ್ತರಣೆಯನ್ನು ಆಧರಿಸಿದೆ (ಜೀವಿತಾವಧಿಯ ~70% ಎಲೆ 5ನೇ ಹಂತದಲ್ಲಿ ಬಳಕೆಯಾಗುತ್ತದೆ); ಹೆಚ್ಚುವರಿ ಲಂಬ ರ್ಯಾಕ್‌ಗಳು ಜಾಗದ ಕೊರತೆಯನ್ನು ನೀಗಿಸಬಲ್ಲವು.',
    mr: 'जागेची मर्यादा ही ५ व्या अवस्थेतील सर्वाधिक बेड विस्तारावर आधारित आहे (आयुष्यभरातील ~70% पाला ५ व्या अवस्थेत लागतो); अतिरिक्त उभ्या रॅकमुळे जागेची कमतरता कमी करता येते.'
  },
  'Assumes healthy, disease-free mulberry leaves with normal moisture content (65–75%); diseased or wilted foliage reduces effective carrying capacity.': {
    hi: 'सामान्य नमी (65–75%) वाली स्वस्थ, रोगमुक्त शहतूत पत्तियों को आधार माना गया है; रोगग्रस्त या मुरझाई पत्तियां वास्तविक पालन क्षमता को कम कर देती हैं।',
    kn: 'ಸಾಮಾನ್ಯ ತೇವಾಂಶ (65–75%) ಹೊಂದಿರುವ ಆರೋಗ್ಯಕರ, ರೋಗಮುಕ್ತ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳನ್ನು ಆಧಾರವಾಗಿ ಪರಿಗಣಿಸಲಾಗಿದೆ; ರೋಗಪೀಡಿತ ಅಥವಾ ಬಾಡಿದ ಎಲೆಗಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.',
    mr: 'सामान्य ओलावा (65–75%) असलेला निरोगी व रोगमुक्त तुती पाला गृहीत धरला आहे; रोगट किंवा कोमेजलेला पाला प्रत्यक्ष संगोपन क्षमता कमी करतो.'
  },
  'ML Status Notice: Computed via verified CSB/CSRTI rule-based capacity equations (not a supervised ML model), because no genuine labelled farm rearing-capacity dataset exists yet.': {
    hi: 'ML स्थिति सूचना: यह गणना सत्यापित CSB/CSRTI नियम-आधारित समीकरणों द्वारा की गई है (सुपरवाइज्ड ML मॉडल नहीं), क्योंकि वास्तविक लेबलयुक्त किसान पालन-क्षमता डेटासेट अभी उपलब्ध नहीं है।',
    kn: 'ML ಸ್ಥಿತಿ ಸೂಚನೆ: ಈ ಲೆಕ್ಕಾಚಾರವು ದೃಢೀಕರಿಸಿದ CSB/CSRTI ನಿಯಮ-ಆಧಾರಿತ ಸಮೀಕರಣಗಳಿಂದಾಗಿದೆ (ML ಮಾದರಿಯಲ್ಲ), ಏಕೆಂದರೆ ನೈಜ ರೈತ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ದತ್ತಾಂಶ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ.',
    mr: 'ML स्थिती सूचना: ही गणना प्रमाणित CSB/CSRTI नियम-आधारित सूत्रांनी केली आहे (पर्यवेक्षित ML मॉडेल नाही), कारण प्रत्यक्ष प्रमाणित शेतकरी संगोपन-क्षमता डेटासेट अद्याप उपलब्ध नाही.'
  },
  // --- Extended Sericulture Mappings for 100% i18n Coverage ---
  'Calculations follow Central Silk Board (CSB) standards: ~11.5 kg leaf and ~4.5 sq ft per DFL for PM x CSR2 crossbreed (shoot rearing).': {
    hi: 'गणना केंद्रीय रेशम बोर्ड (सीएसबी) मानकों का पालन करती है: पीएम x सीएसआर2 संकर (शाखा पालन) हेतु प्रति डीएफएल ~11.5 किग्रा पत्ती और ~4.5 वर्ग फुट।',
    kn: 'ಲೆಕ್ಕಾಚಾರಗಳು ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಮಾನದಂಡಗಳನ್ನು ಅನುಸರಿಸುತ್ತವೆ: PM x CSR2 ಮಿಶ್ರತಳಿಗೆ (ಕಡ್ಡಿ ಸಾಕಣೆ) ಪ್ರತಿ DFL ಗೆ ~11.5 ಕೆಜಿ ಎಲೆ ಮತ್ತು ~4.5 ಚದರ ಅಡಿ.',
    mr: 'गणना केंद्रीय रेशीम मंडळ (CSB) मानकांनुसार आहे: PM x CSR2 संकर (फांदी संगोपन) साठी प्रति DFL ~11.5 किलो पाला आणि ~4.5 चौरस फूट.'
  },
  'Bivoltine hybrids require ~13.5 kg leaf and ~5.0 sq ft per DFL; adjust inputs accordingly.': {
    hi: 'बाइवोल्टाइन संकरों को प्रति डीएफएल ~13.5 किग्रा पत्ती और ~5.0 वर्ग फुट की आवश्यकता होती है; तदनुसार इनपुट समायोजित करें।',
    kn: 'ಬೈವೋಲ್ಟೈನ್ ಮಿಶ್ರತಳಿಗಳಿಗೆ ಪ್ರತಿ DFL ಗೆ ~13.5 ಕೆಜಿ ಎಲೆ ಮತ್ತು ~5.0 ಚದರ ಅಡಿ ಅಗತ್ಯವಿದೆ; ಅದಕ್ಕೆ ತಕ್ಕಂತೆ ಲೆಕ್ಕಹಾಕಿ.',
    mr: 'बायव्होल्टाईन संकरासाठी प्रति DFL ~13.5 किलो पाला आणि ~5.0 चौरस फूट आवश्यक आहे; त्यानुसार प्रमाण ठरवा.'
  },
  'Chawki stage (1st-2nd instar) accounts for ~4% total leaf; late age (4th-5th instar) requires ~87%.': {
    hi: 'चाकी अवस्था (1-2 चरण) में कुल पत्ती का ~4% उपयोग होता है; बड़ी उम्र (4-5 चरण) में ~87% की आवश्यकता होती है।',
    kn: 'ಚಾಕಿ ಹಂತಕ್ಕೆ (1-2 ನೇ ಹಂತ) ಒಟ್ಟು ಎಲೆಯ ~4% ಸಾಕು; ದೊಡ್ಡ ಹುಳುಗಳಿಗೆ (4-5 ನೇ ಹಂತ) ~87% ಎಲೆ ಬೇಕಾಗುತ್ತದೆ.',
    mr: 'चाकी अवस्थेत (1-2 री अवस्था) एकूण पाल्याच्या ~4% पाला लागतो; मोठ्या अळ्यांसाठी (4-5 वी अवस्था) ~87% पाला आवश्यक असतो.'
  },
  'Temperature and humidity extremes will reduce effective rearing capacity below theoretical calculations.': {
    hi: 'अत्यधिक तापमान और कम/अधिक आर्द्रता प्रभावी पालन क्षमता को सैद्धांतिक गणना से कम कर देगी।',
    kn: 'ವಿಪರೀತ ತಾಪಮಾನ ಮತ್ತು ತೇವಾಂಶದ ಏರುಪೇರು ನೈಜ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಸೈದ್ಧಾಂತಿಕ ಲೆಕ್ಕಾಚಾರಕ್ಕಿಂತ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
    mr: 'अति तापमान आणि विषम आर्द्रतेमुळे प्रत्यक्ष संगोपन क्षमता सिद्धांतापेक्षा कमी होते.'
  },
  'Estimates are based on standard CSB production benchmarks under optimal rearing conditions.': {
    hi: 'अनुमान अनुकूल पालन स्थितियों के तहत मानक सीएसबी उत्पादन बेंचमार्क पर आधारित हैं।',
    kn: 'ಅಂದಾಜುಗಳು ಅತ್ಯುತ್ತಮ ಸಾಕಣೆ ಪರಿಸ್ಥಿತಿಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ CSB ಉತ್ಪಾದನಾ ಮಾನದಂಡಗಳನ್ನು ಆಧರಿಸಿವೆ.',
    mr: 'अंदाज अनुकूल संगोपन परिस्थितीमध्ये मानक CSB उत्पादन निकषांवर आधारित आहेत.'
  },
  'Actual cocoon yield heavily depends on silkworm breed vitality, seasonal temperatures, and disease prevention.': {
    hi: 'वास्तविक कोकून पैदावार रेशमकीट नस्ल की क्षमता, मौसमी तापमान और रोग की रोकथाम पर बहुत अधिक निर्भर करती है।',
    kn: 'ನೈಜ ಗೂಡಿನ ಇಳುವರಿಯು ರೇಷ್ಮೆ ಹುಳು ತಳಿಯ ಶಕ್ತಿ, ಕಾಲೋಚಿತ ತಾಪಮಾನ ಮತ್ತು ರೋಗ ನಿಯಂತ್ರಣದ ಮೇಲೆ ಹೆಚ್ಚು ಅವಲಂಬಿತವಾಗಿದೆ.',
    mr: 'प्रत्यक्ष कोष उत्पादन रेशीम अळीची ताकद, मोसमी तापमान आणि रोग नियंत्रणावर मोठ्या प्रमाणावर अवलंबून असते.'
  },
  'Flacherie, grasserie, or muscardine outbreaks during the 5th instar can cause significant crop loss.': {
    hi: '5वें चरण के दौरान फ्लेचरी, ग्रासरी या मस्कार्डिन के प्रकोप से फसल को भारी नुकसान हो सकता है।',
    kn: '5 ನೇ ಹಂತದಲ್ಲಿ ಫ್ಲಾಚೆರಿ, ಗ್ರಾಸ್ಸೆರಿ ಅಥವಾ ಮಸ್ಕಾರ್ಡಿನ್ ರೋಗಗಳು ಬಂದರೆ ಗಂಭೀರ ನಷ್ಟ ಸಂಭವಿಸಬಹುದು.',
    mr: '5 व्या अवस्थेत फ्लेचरी, ग्रासरी किंवा मस्कार्डिन रोगाचा प्रादुर्भाव झाल्यास पिकाचे मोठे नुकसान होऊ शकते.'
  },
  'Leaf quality, moisture content, and timely feeding directly influence cocoon shell ratio and quality.': {
    hi: 'पत्ती की गुणवत्ता, नमी की मात्रा और समय पर आहार सीधे कोकून शेल अनुपात और रेशम की गुणवत्ता को प्रभावित करते हैं।',
    kn: 'ಎಲೆಯ ಗುಣಮಟ್ಟ, ತೇವಾಂಶ ಮತ್ತು ಸಮಯೋಚಿತ ಆಹಾರವು ಗೂಡಿನ ಕವಚದ ತೂಕ ಮತ್ತು ರೇಷ್ಮೆ ಗುಣಮಟ್ಟವನ್ನು ನೇರವಾಗಿ ನಿರ್ಧರಿಸುತ್ತದೆ.',
    mr: 'पानांची गुणवत्ता, ओलावा आणि वेळेवर दिलेले खाद्य थेट कोषाचे वजन आणि रेशमाच्या दर्जावर परिणाम करते.'
  },
  'Experimental yield estimate – not validated on real farm production records.': {
    hi: 'प्रायोगिक पैदावार अनुमान – वास्तविक फार्म उत्पादन रिकॉर्ड पर मान्य नहीं।',
    kn: 'ಪ್ರಾಯೋಗಿಕ ಇಳುವರಿ ಅಂದಾಜು – ನೈಜ ತೋಟದ ಉತ್ಪಾದನಾ ದಾಖಲೆಗಳಲ್ಲಿ ಮೌಲ್ಯೀಕರಿಸಲಾಗಿಲ್ಲ.',
    mr: 'प्रायोगिक उत्पादन अंदाज – प्रत्यक्ष शेतावरील नोंदींवर प्रमाणीकृत नाही.'
  },
  'Model is currently waiting for input leaf quantity (kg).': {
    hi: 'मॉडल वर्तमान में उपलब्ध पत्ती की मात्रा (किग्रा) की प्रतीक्षा कर रहा है।',
    kn: 'ಮಾದರಿಯು ಪ್ರಸ್ತುತ ಎಲೆಯ ತೂಕದ (ಕೆಜಿ) ಮಾಹಿತಿಗಾಗಿ ಕಾಯುತ್ತಿದೆ.',
    mr: 'मॉडेल सध्या उपलब्ध पाल्याच्या वजनाची (किलो) वाट पाहत आहे.'
  },
  'SVM classifier evaluates 48 foliar color, texture, and statistical moments; internal fungal hyphae cannot be detected without laboratory culture.': {
    hi: 'एसवीएम क्लासिफायर 48 दृश्य रंग, बनावट और सांख्यिकीय क्षणों का मूल्यांकन करता है; आंतरिक फंगल हाइफे का प्रयोगशाला संवर्धन के बिना पता नहीं लगाया जा सकता।',
    kn: 'SVM ಮಾದರಿಯು 48 ದೃಶ್ಯ ಬಣ್ಣ, ವಿನ್ಯಾಸ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಲಕ್ಷಣಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ; ಆಂತರಿಕ ಶಿಲೀಂಧ್ರಗಳನ್ನು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ ಇಲ್ಲದೆ ಪತ್ತೆಹಚ್ಚಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    mr: 'SVM मॉडेल 48 दृश्य रंग, पोत आणि सांख्यिकीय घटकांचे मूल्यांकन करते; अंतर्गत बुरशी प्रयोगशाळा चाचणीशिवाय तपासता येत नाही.'
  },
  'Severe nutritional deficiencies (e.g. magnesium or nitrogen chlorosis) may exhibit overlapping visual reflectance with early fungal chlorosis.': {
    hi: 'गंभीर पोषण संबंधी कमियां (जैसे मैग्नीशियम या नाइट्रोजन क्लोरोसिस) प्रारंभिक फंगल संक्रमण जैसे समान दृश्य लक्षण प्रदर्शित कर सकती हैं।',
    kn: 'ತೀವ್ರ ಪೌಷ್ಟಿಕಾಂಶದ ಕೊರತೆಗಳು (ಉದಾ. ಮೆಗ್ನೀಸಿಯಮ್ ಅಥವಾ ಸಾರಜನಕದ ಕೊರತೆ) ಆರಂಭಿಕ ಶಿಲೀಂಧ್ರ ರೋಗದಂತೆಯೇ ದೃಶ್ಯ ಲಕ್ಷಣಗಳನ್ನು ತೋರಿಸಬಹುದು.',
    mr: 'तीव्र पोषणद्रव्यांची कमतरता (उदा. मॅग्नेशियम किंवा नायट्रोजनचा अभाव) सुरुवातीच्या बुरशी संसर्गासारखीच दृश्य लक्षणे दाखवू शकते.'
  },
  'Always combine automated screening with direct visual inspection of lower leaf surfaces for active spore pustules.': {
    hi: 'हमेशा स्वचालित स्क्रीनिंग के साथ पत्ती की निचली सतह का सीधे निरीक्षण करें ताकि सक्रिय बीजाणुओं की पहचान हो सके।',
    kn: 'ಸಕ್ರಿಯ ಶಿಲೀಂಧ್ರ ಕಣಗಳನ್ನು ಗುರುತಿಸಲು ಸ್ವಯಂಚಾಲಿತ ತಪಾಸಣೆಯೊಂದಿಗೆ ಎಲೆಯ ಕೆಳಭಾಗವನ್ನು ಕಣ್ಣಾರೆ ಪರಿಶೀಲಿಸುವುದು ಕಡ್ಡಾಯ.',
    mr: 'सक्रिय बीजाणू ओळखण्यासाठी स्वयंचलित तपासणीसोबतच पानाच्या खालच्या भागाची प्रत्यक्ष डोळ्यांनी तपासणी करणे आवश्यक आहे.'
  },
  'Leaf Quality -> Rearing Safety': {
    hi: 'पत्ती गुणवत्ता -> पालन सुरक्षा',
    kn: 'ಎಲೆಯ ಗುಣಮಟ್ಟ -> ಸಾಕಣೆ ಸುರಕ್ಷತೆ',
    mr: 'पानाची गुणवत्ता -> संगोपन सुरक्षितता'
  },
  'Microclimate -> Bed Spacing': {
    hi: 'सूक्ष्म-जलवायु -> ट्रे विस्तार',
    kn: 'ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ -> ಬೆಡ್ ಅಂತರ',
    mr: 'सूक्ष्म हवामान -> बेडमधील अंतर'
  },
  'Approved for silkworm feeding': {
    hi: 'रेशमकीट आहार हेतु स्वीकृत',
    kn: 'ರೇಷ್ಮೆ ಹುಳುಗಳ ಆಹಾರಕ್ಕೆ ಅನುಮೋದಿಸಲಾಗಿದೆ',
    mr: 'रेशीम कीटक खाद्यासाठी मंजूर'
  },
  'Standard rearing spacing maintained': {
    hi: 'मानक पालन दूरी बनाए रखें',
    kn: 'ಸಾಮಾನ್ಯ ಸಾಕಣೆ ಅಂತರವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಲಾಗಿದೆ',
    mr: 'प्रमाणित संगोपन अंतर राखले आहे'
  },
  'Chlorophyll coverage and ExG index indicate nutritious foliage for silk gland accretion.': {
    hi: 'क्लोरोफिल कवरेज और एक्सजी इंडेक्स रेशम ग्रंथि विकास के लिए पौष्टिक पत्तियों का संकेत देते हैं।',
    kn: 'ಕ್ಲೋರೊಫಿಲ್ ವ್ಯಾಪ್ತಿ ಮತ್ತು ExG ಸೂಚ್ಯಂಕವು ರೇಷ್ಮೆ ಗ್ರಂಥಿಯ ಬೆಳವಣಿಗೆಗೆ ಪೌಷ್ಟಿಕ ಎಲೆಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
    mr: 'हरितद्रव्य कव्हरेज आणि ExG निर्देशांक रेशीम ग्रंथींच्या वाढीसाठी पौष्टिक पाने दर्शवतात.'
  },
  'Ambient temperatures are within the 23-28°C physiological sweet spot for Bombyx mori.': {
    hi: 'वातावरण का तापमान बॉम्बिक्स मोरी के लिए 23-28°C की अनुकूल सीमा में है।',
    kn: 'ವಾತಾವರಣದ ತಾಪಮಾನವು ಬಾಂಬಿಕ್ಸ್ ಮೋರಿಗೆ ಸೂಕ್ತವಾದ 23-28°C ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.',
    mr: 'वातावरणातील तापमान बॉम्बिक्स मोरीसाठी 23-28°C च्या अनुकूल मर्यादेत आहे.'
  },
  'Not Scanned': {
    hi: 'स्कैन नहीं किया गया',
    kn: 'ಸ್ಕ್ಯಾನ್ ಮಾಡಿಲ್ಲ',
    mr: 'स्कॅन केलेले नाही'
  },
  'Pathology Loss -> Adjusted Capacity': {
    hi: 'रोग क्षति -> समायोजित क्षमता',
    kn: 'ರೋಗ ನಷ್ಟ -> ಹೊಂದಿಸಿದ ಸಾಮರ್ಥ್ಯ',
    mr: 'रोग नुकसान -> समायोजित क्षमता'
  },
  'Ensure clean rearing bed hygiene and fresh disease-free mulberry foliage.': {
    hi: 'पालन बेड की स्वच्छता और ताज़ा रोगमुक्त शहतूत पत्तियाँ सुनिश्चित करें।',
    kn: 'ಸಾಕಣೆ ಹಾಸಿಗೆಯ ಸ್ವಚ್ಛತೆ ಮತ್ತು ತಾಜಾ ರೋಗಮುಕ್ತ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳನ್ನು ಖಚಿತಪಡಿಸಿ.',
    mr: 'संगोपन बेडची स्वच्छता आणि ताजा रोगमुक्त तुती पाला सुनिश्चित करा.'
  },
  'Adopt shelf rack shoot rearing to utilize vertical height if bed floor space is constrained.': {
    hi: 'यदि फर्श का स्थान सीमित हो, तो ऊंचाई का उपयोग करने के लिए रैक/शूट पालन अपनाएं।',
    kn: 'ನೆಲದ ಜಾಗ ಕಡಿಮೆಯಿದ್ದರೆ, ಎತ್ತರವನ್ನು ಬಳಸಲು ರ‍್ಯಾಕ್ ಕಡ್ಡಿ ಸಾಕಣೆ ವಿಧಾನವನ್ನು ಅಳವಡಿಸಿಕೊಳ್ಳಿ.',
    mr: 'जमिनीची जागा मर्यादित असल्यास, उंचीचा वापर करण्यासाठी रॅक फांदी संगोपन पद्धत वापरा.'
  },
  'Leaf is your limiting resource; do not brush more eggs than your verified garden yield.': {
    hi: 'पत्ती आपका सीमित संसाधन है; अपने सत्यापित बाग उत्पादन से अधिक अंडे न पालें।',
    kn: 'ಎಲೆಯು ನಿಮ್ಮ ಸೀಮಿತ ಸಂಪನ್ಮೂಲವಾಗಿದೆ; ತೋಟದ ಇಳುವರಿಗಿಂತ ಹೆಚ್ಚು ಮೊಟ್ಟೆಗಳನ್ನು ಸಾಕಬೇಡಿ.',
    mr: 'पाला हे मर्यादित संसाधन आहे; बागेच्या उत्पादनापेक्षा जास्त अंडी ठेवू नका.'
  },
  'calculated silkworm capacity': {
    hi: 'गणना की गई रेशमकीट क्षमता',
    kn: 'ಲೆಕ್ಕಹಾಕಿದ ರೇಷ್ಮೆ ಹುಳು ಸಾಮರ್ಥ್ಯ',
    mr: 'मोजलेली रेशीम अळी क्षमता'
  },
  'Proceed with scheduled feeding of your silkworm batch.': {
    hi: 'अपने रेशमकीट बैच को निर्धारित समय पर पत्ता खिलाएं।',
    kn: 'ನಿಮ್ಮ ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ನಿಗದಿತ ಆಹಾರ ನೀಡುವುದನ್ನು ಮುಂದುವರಿಸಿ.',
    mr: 'आपल्या रेशीम कीटकांना ठरलेल्या वेळेवर पाला खाऊ घाला.'
  },
  'Maintain clean rearing bed conditions and remove uneaten stem residues.': {
    hi: 'ट्रे में स्वच्छता बनाए रखें और बचे हुए डंठल हटा दें।',
    kn: 'ಬೆಡ್ ಅನ್ನು ಸ್ವಚ್ಛವಾಗಿರಿಸಿ ಮತ್ತು ತಿನ್ನದೇ ಉಳಿದ ಕಡ್ಡಿಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.',
    mr: 'ट्रे स्वच्छ ठेवा आणि उरलेले देठ काढून टाका.'
  },
  'Analyzing current farm parameters across leaf health, ambient weather, and rearing capacity...': {
    hi: 'पत्ती स्वास्थ्य, स्थानीय मौसम और पालन क्षमता के आधार पर खेत का विश्लेषण किया जा रहा है...',
    kn: 'ಎಲೆಯ ಆರೋಗ್ಯ, ಹವಾಮಾನ ಮತ್ತು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯದ ಆಧಾರದ ಮೇಲೆ ತೋಟದ ವಿಶ್ಲೇಷಣೆ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    mr: 'पानांचे आरोग्य, स्थानिक हवामान आणि संगोपन क्षमतेवर आधारित शेताचे विश्लेषण केले जात आहे...'
  },
  'Shoot Rearing': {
    hi: 'शाखा पालन विधि',
    kn: 'ಕಡ್ಡಿ ಸಾಕಣೆ ಪದ್ಧತಿ',
    mr: 'फांदी संगोपन पद्धत'
  },
  'Shelf Rearing': {
    hi: 'ट्रे/शेल्फ पालन विधि',
    kn: 'ತಟ್ಟೆ/ಶೆಲ್ಫ್ ಸಾಕಣೆ ಪದ್ಧತಿ',
    mr: 'ट्रे/शेल्फ संगोपन पद्धत'
  },
  'Optimal Focus': {
    hi: 'उत्कृष्ट फोकस',
    kn: 'ಉತ್ತಮ ಫೋಕಸ್',
    mr: 'उत्कृष्ट फोकस'
  },
  'Synced': {
    hi: 'समन्वित',
    kn: 'ಸಿಂಕ್ ಆಗಿದೆ',
    mr: 'सिंक झाले'
  },
  'Uniform chlorophyll distribution across leaf blade.': {
    hi: 'पत्ती की पूरी सतह पर एकसमान क्लोरोफिल वितरण।',
    kn: 'ಎಲೆಯುದ್ದಕ್ಕೂ ಸಮಾನ ಕ್ಲೋರೊಫಿಲ್ ಹರಡುವಿಕೆ.',
    mr: 'पानावर एकसारखे हरितद्रव्य वितरण.'
  },
  'Uniform chlorophyll distribution across leaf blade. Suitable for silkworm feeding.': {
    hi: 'पत्ती की पूरी सतह पर एकसमान क्लोरोफिल वितरण। रेशमकीट आहार हेतु उपयुक्त।',
    kn: 'ಎಲೆಯುದ್ದಕ್ಕೂ ಸಮಾನ ಕ್ಲೋರೊಫಿಲ್ ಹರಡುವಿಕೆ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ನೀಡಲು ಸೂಕ್ತ.',
    mr: 'पानावर एकसारखे हरितद्रव्य वितरण. रेशीम कीटक खाद्यासाठी योग्य.'
  },
  'Crossbreed (PM x CSR2)': {
    hi: 'क्रॉसब्रीड (PM x CSR2)',
    kn: 'ಮಿಶ್ರತಳಿ (PM x CSR2)',
    mr: 'क्रॉसब्रीड (PM x CSR2)'
  },
  'Bivoltine (FC1 x FC2)': {
    hi: 'बाइवोल्टाइन (FC1 x FC2)',
    kn: 'ಬೈವೋಲ್ಟೈನ್ (FC1 x FC2)',
    mr: 'बायव्होल्टाईन (FC1 x FC2)'
  },
  'Ramanagara': {
    hi: 'रामनगर (कर्नाटक)',
    kn: 'ರಾಮನಗರ (ಕರ್ನಾಟಕ)',
    mr: 'रामनगर (कर्नाटक)'
  },
  'Mysuru': {
    hi: 'मैसूरु (कर्नाटक)',
    kn: 'ಮೈಸೂರು (ಕರ್ನಾಟಕ)',
    mr: 'म्हैसूर (कर्नाटक)'
  },
  'Mandya': {
    hi: 'मांड्या (कर्नाटक)',
    kn: 'ಮಂಡ್ಯ (ಕರ್ನಾಟಕ)',
    mr: 'मांड्या (कर्नाटक)'
  },
  'Chikkaballapura': {
    hi: 'चिक्कबल्लापुर (कर्नाटक)',
    kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ (ಕರ್ನಾಟಕ)',
    mr: 'चिक्कबळ्ळापूर (कर्नाटक)'
  },
  'Kolar': {
    hi: 'कोलार (कर्नाटक)',
    kn: 'ಕೋಲಾರ (ಕರ್ನಾಟಕ)',
    mr: 'कोलार (कर्नाटक)'
  },
  'Bengaluru': {
    hi: 'बेंगलुरु ग्रामीण (कर्नाटक)',
    kn: 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ (ಕರ್ನಾಟಕ)',
    mr: 'बंगळुरू ग्रामीण (कर्नाटक)'
  },
  'Baramati': {
    hi: 'बारामती (महाराष्ट्र)',
    kn: 'ಬಾರಾಮತಿ (ಮಹಾರಾಷ್ಟ್ರ)',
    mr: 'बारामती (महाराष्ट्र)'
  },
  'Sangli': {
    hi: 'सांगली (महाराष्ट्र)',
    kn: 'ಸಾಂಗ್ಲಿ (ಮಹಾರಾಷ್ಟ್ರ)',
    mr: 'सांगली (महाराष्ट्र)'
  },
  'Pune': {
    hi: 'पुणे (महाराष्ट्र)',
    kn: 'ಪುಣೆ (ಮಹಾರಾಷ್ಟ್ರ)',
    mr: 'पुणे (महाराष्ट्र)'
  },
  'Anantapur': {
    hi: 'अनंतपुर (आंध्र प्रदेश)',
    kn: 'ಅನಂತಪುರ (ಆಂಧ್ರಪ್ರದೇಶ)',
    mr: 'अनंतपूर (आंध्र प्रदेश)'
  },
  'Chittoor': {
    hi: 'चित्तूर (आंध्र प्रदेश)',
    kn: 'ಚಿತ್ತೂರು (ಆಂಧ್ರಪ್ರದೇಶ)',
    mr: 'चित्तूर (आंध्र प्रदेश)'
  },
  'Salem': {
    hi: 'सेलम (तमिलनाडु)',
    kn: 'ಸೇಲಂ (ತಮಿಳುನಾಡು)',
    mr: 'सेलम (तामिळनाडू)'
  },
  'Erode': {
    hi: 'इरोड (तमिलनाडु)',
    kn: 'ಈರೋಡ್ (ತಮಿಳುನಾಡು)',
    mr: 'इरोड (तामिळनाडू)'
  },

  // Rearing suitability status
  'Optimal': { hi: 'अनुकूल', kn: 'ಅತ್ಯುತ್ತಮ', mr: 'उत्कृष्ट' },
  'Suboptimal': { hi: 'मध्यम अनुकूल', kn: 'ಮಧ್ಯಮ', mr: 'मध्यम अनुकूल' },
  'Challenging': { hi: 'प्रतिकूल / तनावपूर्ण', kn: 'ಸವಾಲಿನ ಪರಿಸ್ಥಿತಿ', mr: 'आव्हानात्मक / ताणतणाव' },
  'Optimal Microclimate': { hi: 'अनुकूल सूक्ष्म-जलवायु', kn: 'ಅತ್ಯುತ್ತಮ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ', mr: 'अनुकूल सूक्ष्म हवामान' },
  'Suboptimal Microclimate': { hi: 'मध्यम सूक्ष्म-जलवायु', kn: 'ಮಧ್ಯಮ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ', mr: 'मध्यम सूक्ष्म हवामान' },
  'Thermal / Humidity Stress': { hi: 'तापमान / आर्द्रता तनाव', kn: 'ತಾಪಮಾನ / ತೇವಾಂಶದ ಒತ್ತಡ', mr: 'तापमान / आर्द्रता ताण' },

  // Disease Detection Classes & Pathogens
  'Healthy': { hi: 'स्वस्थ पत्ता (रोगमुक्त)', kn: 'ಆರೋಗ್ಯಕರ ಎಲೆ (ರೋಗಮುಕ್ತ)', mr: 'निरोगी पान (रोगमुक्त)' },
  'Leaf Rust': { hi: 'पत्ती का रतुआ रोग (Leaf Rust)', kn: 'ಎಲೆ ತುಕ್ಕು ರೋಗ (Leaf Rust)', mr: 'पानावरील तांबेरा रोग (Leaf Rust)' },
  'Leaf Spot': { hi: 'पत्ती का धब्बा रोग (Leaf Spot)', kn: 'ಎಲೆ ಚುಕ್ಕೆ ರೋಗ (Leaf Spot)', mr: 'पानावरील ठिपके रोग (Leaf Spot)' },
  'Cerotelium fici': { hi: 'सेरोटेलियम फाइकी (Cerotelium fici)', kn: 'ಸೆರೋಟೆಲಿಯಮ್ ಫೈಸಿ (Cerotelium fici)', mr: 'सेरोटेलियम फायसी (Cerotelium fici)' },
  'Cercospora moricola': { hi: 'सर्कोस्पोरा मोरीकोला (Cercospora moricola)', kn: 'ಸರ್ಕೋಸ್ಪೊರಾ ಮೊರಿಕೋಲಾ (Cercospora moricola)', mr: 'सर्कोस्पोरा मोरीकोला (Cercospora moricola)' },
  'Healthy Mulberry Foliage': { hi: 'स्वस्थ शहतूत पर्णसमूह', kn: 'ಆರೋಗ್ಯಕರ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು', mr: 'निरोगी तुती पर्णसंभार' },
  'Leaf Rust (Cerotelium fici)': { hi: 'पत्ती का रतुआ रोग (Cerotelium fici)', kn: 'ಎಲೆ ತುಕ್ಕು ರೋಗ (Cerotelium fici)', mr: 'पानावरील तांबेरा रोग (Cerotelium fici)' },
  'Cercospora Leaf Spot (Cercospora moricola)': { hi: 'सर्कोस्पोरा पत्ती धब्बा रोग (Cercospora moricola)', kn: 'ಸರ್ಕೋಸ್ಪೊರಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ (Cercospora moricola)', mr: 'सर्कोस्पोरा पानावरील ठिपके रोग (Cercospora moricola)' },

  // Feeding & Treatment Advisories
  'Safe for feeding to silkworms across all instars (chawki and late age). Maintain regular irrigation and weed management.': {
    hi: 'रेशमकीटों को सभी चरणों (चाकी और बाद की आयु) में खिलाने के लिए पूर्णतः सुरक्षित। नियमित सिंचाई और खरपतवार नियंत्रण बनाए रखें।',
    kn: 'ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಎಲ್ಲಾ ಹಂತಗಳಲ್ಲಿಯೂ (ಚಾಕಿ ಮತ್ತು ದೊಡ್ಡ ಹುಳುಗಳು) ಆಹಾರವಾಗಿ ನೀಡಲು ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ. ನಿಯಮಿತ ನೀರಾವರಿ ನಿರ್ವಹಿಸಿ.',
    mr: 'रेशीम कीटकांना सर्व टप्प्यांवर (चाकी आणि मोठी अवस्था) खाऊ घालण्यासाठी पूर्णपणे सुरक्षित. नियमित पाणी व्यवस्थापन ठेवा.'
  },
  'Do NOT feed rusted leaves to 1st-4th instar silkworms (causes digestive distress and poor silk shell ratio). Spray 0.2% Carbendazim (Bavistin) or 0.2% Mancozeb. Observe 10-14 days safe withholding period before feeding.': {
    hi: '1 से 4 चरण के रेशमकीटों को रतुआ ग्रस्त पत्तियां बिल्कुल न खिलाएं (पाचन रोग और कमजोर कोकून शेल का खतरा)। 0.2% कार्बेन्डाजिम (बाविस्टिन) या 0.2% मैंकोजेब का छिड़काव करें। पत्ते खिलाने से पहले 10-14 दिनों की प्रतीक्षा अवधि अवश्य रखें।',
    kn: '1 ರಿಂದ 4 ನೇ ಹಂತದ ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ತುಕ್ಕು ರೋಗದ ಎಲೆಗಳನ್ನು ನೀಡಬೇಡಿ (ಜೀರ್ಣಾಂಗ ತೊಂದರೆ ಮತ್ತು ಕಳಪೆ ಗೂಡಿನ ಕವಚಕ್ಕೆ ಕಾರಣವಾಗುತ್ತದೆ). 0.2% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಬಾವಿಸ್ಟಿನ್) ಅಥವಾ 0.2% ಮ್ಯಾಂಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ. ಕೀಟಗಳಿಗೆ ಎಲೆ ನೀಡುವ ಮುನ್ನ 10-14 ದಿನಗಳ ಕಡ್ಡಾಯ ವಿಶ್ರಾಂತಿ ಅವಧಿ ಪಾಲಿಸಿ.',
    mr: '1 ते 4 टप्प्यातील अळ्यांना तांबेरा झालेली पाने खाऊ घालू नका (पचनाचे आजार व कोशाचे कमी उत्पादन होते). 0.2% कार्बेन्डाझिम (बाविस्टिन) किंवा 0.2% मॅनकोझेब फवारा. पाला खाऊ घालण्यापूर्वी 10-14 दिवसांचा प्रतीक्षा काळ पाळा.'
  },
  'Remove heavily spotted lower leaves. Spray 0.1% Carbendazim (Bavistin) solution on both upper and lower leaf surfaces. Observe 10 days safe withholding period before feeding to larvae.': {
    hi: 'अधिक धब्बेदार निचली पत्तियों को तोड़कर नष्ट करें। पत्तियों की दोनों सतहों पर 0.1% कार्बेन्डाजिम (बाविस्टिन) का छिड़काव करें। रेशमकीटों को खिलाने से पहले 10 दिनों की सुरक्षित प्रतीक्षा अवधि रखें।',
    kn: 'ಹೆಚ್ಚು ಚುಕ್ಕೆಗಳಿರುವ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ. ಎಲೆಯ ಎರಡೂ ಬದಿಗಳಲ್ಲಿ 0.1% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಬಾವಿಸ್ಟಿನ್) ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ. ಹುಳುಗಳಿಗೆ ತಿನ್ನಿಸುವ ಮುನ್ನ 10 ದಿನಗಳ ಕಡ್ಡಾಯ ವಿಶ್ರಾಂತಿ ಅವಧಿ ಅನುಸರಿಸಿ.',
    mr: 'जास्त ठिपके असलेली खालची पाने तोडून नष्ट करा. पानाच्या दोन्ही बाजूंवर 0.1% कार्बेन्डाझिम (बाविस्टिन) द्रावण फवारा. अळ्यांना खाऊ घालण्यापूर्वी 10 दिवसांचा प्रतीक्षा काळ पाळा.'
  },
  'FEEDING SAFETY: Foliage reflects healthy chlorophyll structure; approved for silkworm rearing.': {
    hi: 'आहार सुरक्षा: पत्तियों में स्वस्थ क्लोरोफिल संरचना पाई गई; रेशमकीट पालन हेतु अनुमोदित।',
    kn: 'ಆಹಾರ ಸುರಕ್ಷತೆ: ಎಲೆಗಳಲ್ಲಿ ಆರೋಗ್ಯಕರ ಕ್ಲೋರೊಫಿಲ್ ಸಂರಚನೆ ಕಂಡುಬಂದಿದೆ; ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆಗೆ ಅನುಮೋದಿಸಲಾಗಿದೆ.',
    mr: 'आहार सुरक्षितता: पानांमध्ये निरोगी हरितद्रव्य रचना आढळली; रेशीम कीटक संगोपनासाठी मंजूर.'
  },

  // Provider Status
  'Connected to live weather provider': {
    hi: 'सजीव मौसम प्रदाता से जुड़ा हुआ',
    kn: 'ನೇರ ಹವಾಮಾನ ಪೂರೈಕೆದಾರರಿಗೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ',
    mr: 'थेट हवामान प्रदात्याशी जोडलेले'
  },
  'Live meteorological data successfully retrieved.': {
    hi: 'सजीव मौसम संबंधी डेटा सफलतापूर्वक प्राप्त हुआ।',
    kn: 'ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪಡೆಯಲಾಗಿದೆ.',
    mr: 'हवामान डेटा यशस्वीरीत्या प्राप्त झाला.'
  },
  'Live climate data is currently unavailable. Using standard district approximations.': {
    hi: 'सजीव मौसम डेटा वर्तमान में अनुपलब्ध है। मानक ज़िला अनुमानों का उपयोग किया जा रहा है।',
    kn: 'ನೇರ ಹವಾಮಾನ ಮಾಹಿತಿ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ. ಸಾಮಾನ್ಯ ಜಿಲ್ಲಾ ಅಂದಾಜುಗಳನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.',
    mr: 'थेट हवामान डेटा सध्या उपलब्ध नाही. मानक जिल्हा अंदाजांचा वापर केला जात आहे.'
  },

  // Climate evaluations (General)
  'Temperature data missing': {
    hi: 'तापमान डेटा अनुपलब्ध',
    kn: 'ತಾಪಮಾನದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ',
    mr: 'तापमान डेटा उपलब्ध नाही'
  },
  'Humidity data missing': {
    hi: 'आर्द्रता डेटा अनुपलब्ध',
    kn: 'ತೇವಾಂಶದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ',
    mr: 'आर्द्रता डेटा उपलब्ध नाही'
  },
  'Cannot evaluate climate suitability without temperature and humidity readings.': {
    hi: 'तापमान और आर्द्रता के बिना जलवायु उपयुक्तता का आकलन नहीं किया जा सकता।',
    kn: 'ತಾಪಮಾನ ಮತ್ತು ತೇವಾಂಶದ ವಿವರಗಳಿಲ್ಲದೆ ಹವಾಮಾನ ಸೂಕ್ತತೆಯನ್ನು ಅಳೆಯಲಾಗುವುದಿಲ್ಲ.',
    mr: 'तापमान व आर्द्रतेशिवाय हवामान अनुकूलतेचे मूल्यांकन करता येत नाही.'
  },

  // Climate Advisories from climate_service.py
  'Current microclimate is highly favorable for silkworm rearing and cocoon formation.': {
    hi: 'वर्तमान सूक्ष्म-जलवायु रेशमकीट पालन और उत्तम कोकून निर्माण के लिए अत्यंत अनुकूल है।',
    kn: 'ಪ್ರಸ್ತುತ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನವು ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಮತ್ತು ಗೂಡು ಕಟ್ಟುವಿಕೆಗೆ ಅತ್ಯಂತ ಅನುಕೂಲಕರವಾಗಿದೆ.',
    mr: 'सध्याचे सूक्ष्म हवामान रेशीम कीटक संगोपन आणि दर्जेदार कोष निर्मितीसाठी अतिशय अनुकूल आहे.'
  },
  'Maintain room temperature near 25°C using controlled ventilation or gentle charcoal heater/blower if temperature drops further.': {
    hi: 'नियंत्रित वेंटिलेशन या ठंड में हल्की आंच/हीटर का उपयोग करके कमरे का तापमान 25°C के करीब बनाए रखें।',
    kn: 'ಉತ್ತಮ ಗಾಳಿ ಬೆಳಕಿನ ವ್ಯವಸ್ಥೆ ಮೂಲಕ ಅಥವಾ ಚಳಿಯಿದ್ದರೆ ಕೋಣೆಯ ಉಷ್ಣಾಂಶವನ್ನು 25°C ಗೆ ಹತ್ತಿರವಾಗಿರಿಸಿ.',
    mr: 'हवेशीर खोली ठेवून किंवा थंडी असल्यास हलक्या शेकोटीने खोलीचे तापमान 25°C जवळ ठेवा.'
  },
  'Maintain room temperature near 25°C using controlled ventilation or gentle charcoal heating if cold.': {
    hi: 'नियंत्रित वेंटिलेशन या ठंड में हल्की आंच का उपयोग करके कमरे का तापमान 25°C के करीब बनाए रखें।',
    kn: 'ಉತ್ತಮ ಗಾಳಿ ಬೆಳಕಿನ ವ್ಯವಸ್ಥೆ ಮೂಲಕ ಅಥವಾ ಚಳಿಯಿದ್ದರೆ ಕೋಣೆಯ ಉಷ್ಣಾಂಶವನ್ನು 25°C ಗೆ ಹತ್ತಿರವಾಗಿರಿಸಿ.',
    mr: 'हवेशीर खोली ठेवून किंवा थंडी असल्यास हलक्या शेकोटीने खोलीचे तापमान 25°C जवळ ठेवा.'
  },
  'Install room heaters or electric brooders to prevent prolonged rearing duration and poor cocooning.': {
    hi: 'पालन अवधि बढ़ने और कमजोर कोकून से बचने के लिए कमरे में हीटर या ब्रूडर की व्यवस्था करें।',
    kn: 'ಸಾಕಣೆ ಅವಧಿ ಹೆಚ್ಚಾಗುವುದನ್ನು ಮತ್ತು ಕಳಪೆ ಗೂಡು ರಚನೆಯನ್ನು ತಪ್ಪಿಸಲು ರೂಮ್ ಹೀಟರ್‌ಗಳನ್ನು ಬಳಸಿ.',
    mr: 'संगोपन कालावधी लांबणे व कमजोर कोष टाळण्यासाठी खोलीत रूम हीटरची व्यवस्था करा.'
  },
  'Install room heaters or electric brooders to prevent prolonged rearing duration and poor cocoon build.': {
    hi: 'पालन अवधि बढ़ने और कमजोर कोकून से बचने के लिए कमरे में हीटर या ब्रूडर की व्यवस्था करें।',
    kn: 'ಸಾಕಣೆ ಅವಧಿ ಹೆಚ್ಚಾಗುವುದನ್ನು ಮತ್ತು ಕಳಪೆ ಗೂಡು ರಚನೆಯನ್ನು ತಪ್ಪಿಸಲು ರೂಮ್ ಹೀಟರ್‌ಗಳನ್ನು ಬಳಸಿ.',
    mr: 'संगोपन कालावधी लांबणे व कमजोर कोष टाळण्यासाठी खोलीत रूम हीटरची व्यवस्था करा.'
  },
  'Enhance cross-ventilation, hang moist gunny bags on windows, and avoid feeding during peak afternoon heat.': {
    hi: 'खिड़कियों पर गीली बोरी लटकाएं, कमरे में हवा का संचार बढ़ाएं और दोपहर की तेज गर्मी में पत्ता खिलाने से बचें।',
    kn: 'ಕಿಟಕಿಗಳಿಗೆ ಒದ್ದೆಯಾದ ಗೋಣಿಚೀಲಗಳನ್ನು ನೇತುಹಾಕಿ, ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿ ಆಹಾರ ನೀಡುವುದನ್ನು ತಪ್ಪಿಸಿ.',
    mr: 'खिडक्यांवर ओली गोणपाटाची पोती लावा, हवा खेळती ठेवा आणि दुपारच्या कडक उन्हात पाला टाकणे टाळा.'
  },
  'URGENT: Implement immediate cooling measures, water spraying on roof/sides, and ensure thin larval bed spacing.': {
    hi: 'अति आवश्यक: छत और दीवारों पर पानी का छिड़काव करें, कूलिंग उपाय करें और ट्रे में कीड़ों को पतला फैलाएं।',
    kn: 'ತುರ್ತು ಕ್ರಮ: ಛಾವಣಿ/ಗೋಡೆಗಳ ಮೇಲೆ ನೀರು ಸಿಂಪಡಿಸಿ, ತಂಪಾಗಿಸುವ ಕ್ರಮಗಳನ್ನು ಕೈಗೊಳ್ಳಿ ಮತ್ತು ಹುಳುಗಳನ್ನು ತೆಳುವಾಗಿ ಹರಡಿ.',
    mr: 'तातडीचे: छतावर व भिंतींवर पाणी फवारा, थंडावा निर्माण करा आणि ट्रेमध्ये अळ्या पातळ पसरवा.'
  },
  'URGENT: Implement immediate cooling measures, water spraying on roof/sides, and ensure continuous air circulation.': {
    hi: 'अति आवश्यक: छत और दीवारों पर पानी का छिड़काव करें, कूलिंग उपाय करें और लगातार हवा का बहाव सुनिश्चित करें।',
    kn: 'ತುರ್ತು ಕ್ರಮ: ಛಾವಣಿ/ಗೋಡೆಗಳ ಮೇಲೆ ನೀರು ಸಿಂಪಡಿಸಿ, ತಂಪಾಗಿಸುವ ಕ್ರಮಗಳನ್ನು ಕೈಗೊಳ್ಳಿ ಮತ್ತು ನಿರಂತರ ಗಾಳಿಯಾಡಿಸಿ.',
    mr: 'तातडीचे: छतावर व भिंतींवर पाणी फवारा, थंडावा निर्माण करा आणि सतत हवा खेळती राहू द्या.'
  },
  'Spread wet gunny cloth on rearing trays and sprinkle clean water on room floors to raise humidity above 70%.': {
    hi: 'आर्द्रता 70% से ऊपर लाने के लिए ट्रे के आसपास गीली बोरी रखें और कमरे के फर्श पर साफ पानी का छिड़काव करें।',
    kn: 'ತೇವಾಂಶವನ್ನು 70% ಕ್ಕಿಂತ ಹೆಚ್ಚಿಸಲು ಸಾಕಣೆ ಟ್ರೇಗಳ ಬಳಿ ಒದ್ದೆ ಗೋಣಿಚೀಲ ಹರಡಿ ಮತ್ತು ನೆಲದ ಮೇಲೆ ನೀರು ಚಿಮುಕಿಸಿ.',
    mr: 'ओलावा 70% पेक्षा जास्त करण्यासाठी ट्रेभोवती ओले गोणपाट ठेवा आणि खोलीच्या जमिनीवर स्वच्छ पाणी शिंपडा.'
  },
  'Spread wet gunny cloth on rearing trays and sprinkle clean water on room floors to raise humidity.': {
    hi: 'नमी बढ़ाने के लिए ट्रे के आसपास गीली बोरी रखें और कमरे के फर्श पर साफ पानी का छिड़काव करें।',
    kn: 'ತೇವಾಂಶ ಹೆಚ್ಚಿಸಲು ಸಾಕಣೆ ಟ್ರೇಗಳ ಬಳಿ ಒದ್ದೆ ಗೋಣಿಚೀಲ ಹರಡಿ ಮತ್ತು ಕೋಣೆಯ ನೆಲದ ಮೇಲೆ ನೀರು ಚಿಮುಕಿಸಿ.',
    mr: 'ओलावा वाढवण्यासाठी ट्रेभोवती ओले गोणपाट ठेवा आणि खोलीच्या जमिनीवर स्वच्छ पाणी शिंपडा.'
  },
  'Cover chawki rearing beds with paraffin paper to retain leaf freshness.': {
    hi: 'पत्तियों की नमी और ताजगी बनाए रखने के लिए चाकी कीट शय्या को पैराफिन पेपर से ढकें।',
    kn: 'ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳ ತಾಜಾತನ ಉಳಿಸಿಕೊಳ್ಳಲು ಚಾಕಿ ಸಾಕಣೆ ಹಾಸಿಗೆಗಳನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಿಂದ ಮುಚ್ಚಿ.',
    mr: 'पानांचा टवटवीतपणा टिकवण्यासाठी चाकी संगोपन बेडवर मेणबत्ती/पॅराफिन कागद झाका.'
  },
  'Apply bed disinfectants (lime powder / Vijetha) during molting and improve ventilation to lower tray humidity.': {
    hi: 'मोल्टिंग (त्वचा बदलने) के समय चूना पाउडर या विजेता कीटाणुनाशक छिड़कें और ट्रे की नमी कम करने के लिए वेंटिलेशन सुधारें।',
    kn: 'ಹುಳುಗಳು ಪೊರೆ ಕಳಚುವಾಗ ಸುಣ್ಣದ ಪುಡಿ / ವಿಜೇತಾ ಪುಡಿಯನ್ನು ಸಿಂಪಡಿಸಿ ಮತ್ತು ಟ್ರೇ ತೇವಾಂಶ ತಗ್ಗಿಸಲು ಗಾಳಿ ಬೆಳಕು ಹೆಚ್ಚಿಸಿ.',
    mr: 'कात टाकताना चुना पावडर किंवा विजेता जंतुनाशक वापरा आणि ट्रेमधील ओलावा कमी करण्यासाठी हवा खेळती ठेवा.'
  },
  'Climate conditions are within acceptable rearing thresholds.': {
    hi: 'जलवायु परिस्थितियां स्वीकार्य रेशमकीट पालन मानकों के भीतर हैं।',
    kn: 'ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳು ಸ್ವೀಕಾರಾರ್ಹ ಸಾಕಣೆ ಮಿತಿಯೊಳಗೆ ಇವೆ.',
    mr: 'हवामान परिस्थिती स्वीकार्य संगोपन मर्यादेत आहे.'
  },

  // Limitations
  'DEMO MODE: Image processing is available, but a validated disease-classification model is not connected.': {
    hi: 'डेमो मोड: छवि विश्लेषण उपलब्ध है, लेकिन रोग-पहचान मॉडल अभी कनेक्ट नहीं है।',
    kn: 'ಡೆಮೊ ಮೋಡ್: ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿದೆ, ಆದರೆ ರೋಗ ಪತ್ತೆ ಮಾದರಿ ಇನ್ನೂ ಜೋಡಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मोड: प्रतिमा विश्लेषण उपलब्ध आहे, पण रोग-निदान मॉडेल अद्याप जोडलेले नाही.'
  },
  'DEMO MODE — Basic image processing is available, but a validated disease-classification model is not connected.': {
    hi: 'डेमो मोड — बुनियादी छवि विश्लेषण उपलब्ध है, लेकिन रोग-पहचान मॉडल अभी कनेक्ट नहीं है।',
    kn: 'ಡೆಮೊ ಮೋಡ್ — ಪ್ರಾಥಮಿಕ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿದೆ, ಆದರೆ ರೋಗ ಪತ್ತೆ ಮಾದರಿ ಇನ್ನೂ ಜೋಡಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मोड — मूलभूत प्रतिमा विश्लेषण उपलब्ध आहे, पण रोग-निदान मॉडेल अद्याप जोडलेले नाही.'
  },
  'Successfully processed visual features': {
    hi: 'दृश्य विशेषताओं का सफलतापूर्वक विश्लेषण किया गया',
    kn: 'ದೃಶ್ಯ ಗುಣಲಕ್ಷಣಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ',
    mr: 'दृश्य वैशिष्ट्यांचे यशस्वीरीत्या विश्लेषण केले गेले'
  },
  'Color metrics and hue ratios alone cannot diagnose specific microbial or fungal pathogens without a validated agricultural model.': {
    hi: 'केवल रंग अनुपात और सूचकांक से बिना सत्यापित कृषि मॉडल के जीवाणु या कवक रोग का सटीक निदान नहीं हो सकता।',
    kn: 'ಕೇವಲ ಬಣ್ಣದ ಅಳತೆಗಳಿಂದ ಕೃಷಿ ಮಾದರಿಯಿಲ್ಲದೆ ನಿರ್ದಿಷ್ಟ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಥವಾ ಶಿಲೀಂಧ್ರ ರೋಗಗಳನ್ನು ದೃಢಪಡಿಸಲಾಗುವುದಿಲ್ಲ.',
    mr: 'केवळ रंगाच्या प्रमाणावरून कृषी मॉडेलशिवाय विशिष्ट जिवाणू किंवा बुरशीजन्य रोगांचे अचूक निदान करता येत नाही.'
  },
  'Total leaf mass (kg), moisture retention (%), and farm rearing capacity cannot be determined from a single 2D photograph.': {
    hi: 'एक तस्वीर से कुल पत्ती वजन (kg), नमी (%) और पूरी पालन क्षमता निर्धारित नहीं हो सकती।',
    kn: 'ಕೇವಲ ಒಂದೇ ಛಾಯಾಚಿತ್ರದಿಂದ ಒಟ್ಟು ಎಲೆ ತೂಕ (kg), ತೇವಾಂಶ (%) ಮತ್ತು ಪೂರ್ಣ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ನಿರ್ಧರಿಸಲಾಗುವುದಿಲ್ಲ.',
    mr: 'एका 2D छायाचित्रावरून एकूण पाल्याचे वजन (kg), ओलावा (%) आणि संगोपन क्षमता ठरवता येत नाही.'
  },
  'DEMO GUIDANCE: Recommendations use standard Indian Central Silk Board sericulture guidelines.': {
    hi: 'मार्गदर्शन सूचना: यह सिफारिशें केंद्रीय रेशम बोर्ड (CSB) के मानक वैज्ञानिक दिशानिर्देशों पर आधारित हैं।',
    kn: 'ಮಾರ್ಗದರ್ಶನ ಸೂಚನೆ: ಶಿಫಾರಸುಗಳು ಭಾರತೀಯ ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಯ ಮಾನದಂಡಗಳನ್ನಾಧರಿಸಿವೆ.',
    mr: 'मार्गदर्शन सूचना: या शिफारशी केंद्रीय रेशीम मंडळाच्या (CSB) मानक मार्गदर्शक तत्त्वांवर आधारित आहेत.'
  },
  'On-farm yields may vary according to mulberry variety (e.g. V1, S36, Kanva-2) and farm irrigation frequency.': {
    hi: 'शहतूत की किस्म (जैसे V1, S36, कण्व-2) और सिंचाई के अनुसार वास्तविक उपज में अंतर आ सकता है।',
    kn: 'ಹಿಪ್ಪುನೇರಳೆ ತಳಿ (ಉದಾ. V1, S36, ಕಣ್ವ-2) ಮತ್ತು ನೀರಾವರಿಗೆ ಅನುಗುಣವಾಗಿ ನೈಜ ಇಳುವರಿ ಬದಲಾಗಬಹುದು.',
    mr: 'तुतीच्या जातीनुसार (उदा. V1, S36, कण्व-2) आणि पाण्याच्या पाळीनुसार प्रत्यक्ष उत्पादनात फरक पडू शकतो.'
  },
  'Always confirm with your local Sericulture Extension Officer before procuring commercial layings.': {
    hi: 'व्यावसायिक रेशम अंडे (DFLs) खरीदने से पहले हमेशा अपने स्थानीय रेशम विस्तार अधिकारी (SEO) से पुष्टि करें।',
    kn: 'ವಾಣಿಜ್ಯಿಕ ಮೊಟ್ಟೆಗಳನ್ನು (DFLs) ಖರೀದಿಸುವ ಮುನ್ನ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಗಳಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    mr: 'व्यावसायिक रेशीम अंडी (DFLs) खरेदी करण्यापूर्वी नेहमी स्थानिक रेशीम विस्तार अधिकाऱ्यांचा सल्ला घ्या.'
  },
  'Model is trained on benchmark parameters and provides decision support approximations.': {
    hi: 'मॉडल बेंचमार्क मापदंडों पर प्रशिक्षित है और निर्णय समर्थन अनुमान प्रदान करता है।',
    kn: 'ಮಾದರಿಯನ್ನು ಬೆಂಚ್‌ಮಾರ್ಕ್ ನಿಯತಾಂಕಗಳ ಮೇಲೆ ತರಬೇತಿಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು ನಿರ್ಧಾರ ಬೆಂಬಲ ಅಂದಾಜುಗಳನ್ನು ನೀಡುತ್ತದೆ.',
    mr: 'मॉडेल बेंचमार्क निकषांवर प्रशिक्षित आहे आणि निर्णय साहाय्य अंदाज प्रदान करते.'
  },

  // Missing Information
  'Available fresh mulberry leaf quantity (kg) for the 25-30 day rearing cycle.': {
    hi: '25-30 दिन के पालन चक्र के लिए उपलब्ध ताज़ा शहतूत पत्ती की मात्रा (kg)।',
    kn: '25-30 ದಿನಗಳ ಸಾಕಣೆ ಅವಧಿಗೆ ಲಭ್ಯವಿರುವ ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳ ಪ್ರಮಾಣ (kg).',
    mr: '25-30 दिवसांच्या संगोपन कालावधीसाठी उपलब्ध ताज्या तुतीच्या पाल्याचे प्रमाण (kg).'
  },
  'Total rearing bed floor / tray space (sq ft).': {
    hi: 'कुल रेशमकीट पालन बेड / ट्रे का क्षेत्रफल (वर्ग फुट / sq ft)।',
    kn: 'ಒಟ್ಟು ಸಾಕಣೆ ಹಾಸಿಗೆ / ಟ್ರೇಗಳ ವಿಸ್ತೀರ್ಣ (ಚದರ ಅಡಿ / sq ft).',
    mr: 'एकूण संगोपन बेड / ट्रे ची जागा (चौरस फूट / sq ft).'
  },
  'Rearing room temperature (°C) or local farm climate.': {
    hi: 'पालन कक्ष का तापमान (°C) अथवा स्थानीय कृषि जलवायु।',
    kn: 'ಸಾಕಣೆ ಕೋಣೆಯ ತಾಪಮಾನ (°C) ಅಥವಾ ಸ್ಥಳೀಯ ಹವಾಮಾನ ಮಾಹಿತಿ.',
    mr: 'संगोपन खोलीचे तापमान (°C) किंवा स्थानिक हवामान.'
  },
  'Rearing bed space (sq ft) was not specified; capacity is calculated assuming adequate tray space.': {
    hi: 'ट्रे क्षेत्रफल (वर्ग फुट) नहीं दिया गया; क्षमता पर्याप्त जगह मानकर आंकी गई है।',
    kn: 'ಸಾಕಣೆ ಟ್ರೇ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿಲ್ಲ; ಸಾಕಾಗುವಷ್ಟು ಜಾಗವಿದೆ ಎಂದು ಪರಿಗಣಿಸಿ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ.',
    mr: 'ट्रेची जागा (sq ft) नमूद केलेली नाही; पुरेशी जागा गृहीत धरून क्षमता काढण्यात आली आहे.'
  },

  // Recommendation Status
  'Personalized Guidance Generated (Sericulture Rule-Based Model)': {
    hi: 'व्यक्तिगत पालन मार्गदर्शन तैयार (केंद्रीय रेशम बोर्ड नियम आधारित मॉडल)',
    kn: 'ವೈಯಕ್ತಿಕ ಸಾಕಣೆ ಮಾರ್ಗದರ್ಶನ ಸಿದ್ಧವಾಗಿದೆ (ನಿಯಮ-ಆಧಾರಿತ ಕೃಷಿ ಮಾದರಿ)',
    mr: 'वैयक्तिक संगोपन मार्गदर्शन तयार (केंद्रीय रेशीम मंडळ नियमांवर आधारित)'
  },
  'Insufficient Data for Personalized Rearing Guidance': {
    hi: 'मार्गदर्शन हेतु अपर्याप्त डेटा',
    kn: 'ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಅಪೂರ್ಣ ಮಾಹಿತಿ',
    mr: 'मार्गदर्शनासाठी अपुरा डेटा'
  },
  'Please provide at least your estimated available mulberry leaf quantity (kg).': {
    hi: 'कृपया कम से कम उपलब्ध ताज़ा शहतूत पत्ती की मात्रा (kg) दर्ज करें।',
    kn: 'ದಯವಿಟ್ಟು ಲಭ್ಯವಿರುವ ಅಂದಾಜು ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ತೂಕವನ್ನು (kg) ನಮೂದಿಸಿ.',
    mr: 'कृपया उपलब्ध असलेल्या ताज्या पाल्याचे अंदाजे वजन (kg) प्रविष्ट करा.'
  },

  // Bottlenecks
  'Essential farm inputs are missing': {
    hi: 'महत्वपूर्ण कृषि इनपुट की कमी',
    kn: 'ಪ್ರಮುಖ ಕೃಷಿ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ',
    mr: 'महत्त्वाच्या शेती माहितीचा अभाव'
  },
  'Rearing Bed Space (Overcrowding Risk)': {
    hi: 'पालन ट्रे की सीमित जगह (भीड़/दबाव का खतरा)',
    kn: 'ಸಾಕಣೆ ಟ್ರೇ ಸ್ಥಳದ ಮಿತಿ (ದಟ್ಟಣೆಯ ಅಪಾಯ)',
    mr: 'संगोपन ट्रे ची मर्यादित जागा (गर्दीचा धोका)'
  },
  'Mulberry Leaf Availability': {
    hi: 'शहतूत पत्ती की उपलब्धता सीमा',
    kn: 'ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳ ಲಭ್ಯತೆಯ ಮಿತಿ',
    mr: 'तुती पाल्याची उपलब्धता मर्यादा'
  },

  // Yield prediction
  'Trained Demonstration Model (Central Silk Board Benchmark)': {
    hi: 'प्रशिक्षित मॉडल (केंद्रीय रेशम बोर्ड बेंचमार्क)',
    kn: 'ತರಬೇತಿ ಪಡೆದ ಮಾದರಿ (ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ ಬೆಂಚ್‌ಮಾರ್ಕ್)',
    mr: 'प्रशिक्षित मॉडेल (केंद्रीय रेशीम मंडळ बेंचमार्क)'
  },
  'Random Forest Regressor': {
    hi: 'रैंडम फ़ॉरेस्ट रिग्रेसर (ML)',
    kn: 'ರಾಂಡಮ್ ಫಾರೆಸ್ಟ್ ರಿಗ್ರೆಸರ್ (ML)',
    mr: 'रँडम फॉरेस्ट रिग्रेसर (ML)'
  },
  'kg fresh green cocoons': {
    hi: 'किलो ताज़ा हरे कोकून',
    kn: 'ಕೆಜಿ ತಾಜಾ ಹಸಿರು ಗೂಡುಗಳು',
    mr: 'किलो ताजे हिरवे रेशीम कोष'
  },
  'DEMO MODEL — This estimate uses sample data and has not been validated on real sericulture farms.': {
    hi: 'डेमो मॉडल — यह अनुमान नमूना डेटा पर आधारित है और वास्तविक रेशम फार्मों पर मान्य नहीं है।',
    kn: 'ಡೆಮೊ ಮಾದರಿ — ಈ ಅಂದಾಜು ಮಾದರಿ ದತ್ತಾಂಶವನ್ನು ಆಧರಿಸಿದೆ ಮತ್ತು ನೈಜ ಕೃಷಿ ಭೂಮಿಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मॉडेल — हा अंदाज नमुना डेटावर आधारित असून प्रत्यक्ष रेशीम शेतांवर प्रमाणित नाही.'
  },
  'DEMO MODEL — This estimate uses sample data and has not been validated for real-world sericulture decisions.': {
    hi: 'डेमो मॉडल — यह अनुमान नमूना डेटा पर आधारित है और वास्तविक रेशम निर्णयों के लिए प्रमाणित नहीं है।',
    kn: 'ಡೆಮೊ ಮಾದರಿ — ಈ ಅಂದಾಜು ಮಾದರಿ ದತ್ತಾಂಶವನ್ನು ಆಧರಿಸಿದೆ ಮತ್ತು ನೈಜ ನಿರ್ಧಾರಗಳಿಗೆ ಪರೀಕ್ಷಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मॉडेल — हा अंदाज नमुना डेटावर आधारित असून प्रत्यक्ष निर्णयांसाठी प्रमाणित नाही.'
  },

  // Leaf Analysis
  'Excess Green Index (ExG) is positive, indicating vigorous green leaf reflectance.': {
    hi: 'एक्सेस ग्रीन इंडेक्स (ExG) सकारात्मक है, जो पत्ती में स्वस्थ व गहरे हरे रंग को दर्शाता है।',
    kn: 'ಎಕ್ಸೆಸ್ ಗ್ರೀನ್ ಇಂಡೆಕ್ಸ್ (ExG) ಸಕಾರಾತ್ಮಕವಾಗಿದ್ದು, ಎಲೆಯಲ್ಲಿನ ಆರೋಗ್ಯಕರ ಹಸಿರು ಬಣ್ಣವನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
    mr: 'अॅक्सेस ग्रीन इंडेक्स (ExG) पॉझिटिव्ह आहे, जे पानाचा उत्तम हिरवेगारपणा दर्शवते.'
  },
  'Excess Green Index is low or neutral, suggesting chlorosis, desiccation, or notable non-leaf background.': {
    hi: 'एक्सेस ग्रीन इंडेक्स कम या तटस्थ है, जो पत्ती में पीलापन, सूखापन या गैर-पत्ती पृष्ठभूमि दर्शाता है।',
    kn: 'ಎಕ್ಸೆಸ್ ಗ್ರೀನ್ ಇಂಡೆಕ್ಸ್ ಕಡಿಮೆಯಿದ್ದು, ಎಲೆಯಲ್ಲಿ ಹಳದಿ ಬಣ್ಣ, ಒಣಗುವಿಕೆ ಅಥವಾ ಹಿನ್ನೆಲೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
    mr: 'अॅक्सेस ग्रीन इंडेक्स कमी किंवा तटस्थ आहे, जे पानावरील पिवळेपणा किंवा सुकलेपण दर्शवते.'
  },
  'A reliable sericulture rearing plan cannot be generated without knowing available leaf biomass.': {
    hi: 'उपलब्ध शहतूत पत्ती की जानकारी के बिना विश्वसनीय पालन योजना नहीं बनाई जा सकती।',
    kn: 'ಲಭ್ಯವಿರುವ ಎಲೆಯ ಪ್ರಮಾಣವಿಲ್ಲದೆ ವಿಶ್ವಾಸಾರ್ಹ ರೇಷ್ಮೆ ಕೃಷಿ ಯೋಜನೆಯನ್ನು ರೂಪಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    mr: 'उपलब्ध तुती पाल्याच्या प्रमाणाशिवाय खात्रीशीर संगोपन योजना तयार करणे अशक्य आहे.'
  },
  'Silkworm larvae consume approximately 85% of their total lifelong leaf intake during the 5th instar alone.': {
    hi: 'रेशमकीट अपने जीवनकाल के कुल पत्ती भोजन का लगभग 85% केवल 5वें चरण (अंतिम सप्ताह) में खाते हैं।',
    kn: 'ರೇಷ್ಮೆ ಹುಳುಗಳು ತಮ್ಮ ಜೀವಿತಾವಧಿಯ ಒಟ್ಟು ಆಹಾರದ ಸುಮಾರು 85% ಎಲೆಗಳನ್ನು 5ನೇ ಹಂತದಲ್ಲೇ ಸೇವಿಸುತ್ತವೆ.',
    mr: 'रेशीम कीटक आपल्या संपूर्ण आयुष्यातील पाल्याच्या सुमारे 85% पाला एकट्या 5 व्या अवस्थेत खातात.'
  },
  'Underfeeding due to leaf shortage causes flacherie disease, non-spinning larvae, and crop failure.': {
    hi: 'पत्तियों की कमी से कुपोषण के कारण फ्लेचरी रोग होता है, कीड़े कोकून नहीं बना पाते और फसल नष्ट हो जाती है।',
    kn: 'ಆಹಾರದ ಕೊರತೆಯಿಂದ ಫ್ಲಾಚರಿ ರೋಗ ಹರಡುತ್ತದೆ, ಹುಳುಗಳು ಗೂಡು ಕಟ್ಟುವುದಿಲ್ಲ ಮತ್ತು ಬೆಳೆ ನಷ್ಟವಾಗುತ್ತದೆ.',
    mr: 'पाल्याच्या कमतरतेमुळे कीटकांना फ्लेचरी रोग होतो, ते कोष बांधत नाहीत आणि पिकाचे प्रचंड नुकसान होते.'
  },

  // Breed names translation helper
  'Crossbreed (PM x CSR2)': {
    hi: 'क्रॉसब्रीड (PM x CSR2)',
    kn: 'ಮಿಶ್ರತಳಿ (ಪಿಎಂ x ಸಿಎಸ್ಆರ್2)',
    mr: 'क्रॉसब्रीड (PM x CSR2)'
  },
  'Bivoltine (CSR2 x CSR4)': {
    hi: 'बायवोल्टाइन (CSR2 x CSR4)',
    kn: 'ಬೈವೋಲ್ಟೈನ್ (ಸಿಎಸ್ಆರ್2 x ಸಿಎಸ್ಆರ್4)',
    mr: 'बायव्होल्टाइन (CSR2 x CSR4)'
  },
  'Multivoltine (Pure Mysore)': {
    hi: 'मल्टीवोल्टाइन (प्योर मैसूर)',
    kn: 'ಮಲ್ಟಿವೋಲ್ಟೈನ್ (ಪ್ಯೂರ್ ಮೈಸೂರು)',
    mr: 'मल्टीव्होल्टाइन (प्युअर म्हैसूर)'
  },
  'Bivoltine Double Hybrid (CSR2 x CSR4 / FC1 x FC2)': {
    hi: 'बाइवोल्टाइन डबल हाइब्रिड (CSR2 x CSR4 / FC1 x FC2)',
    kn: 'ಬೈವೋಲ್ಟೈನ್ ಡಬಲ್ ಹೈಬ್ರಿಡ್ (CSR2 x CSR4 / FC1 x FC2)',
    mr: 'बायव्होल्टाईन डबल हायब्रिड (CSR2 x CSR4 / FC1 x FC2)'
  },
  'Shoot Rearing (Shelf/Floor Racks)': {
    hi: 'शाखा पालन विधि (शेल्फ/फ्लोर रैक)',
    kn: 'ಕಡ್ಡಿ ಸಾಕಣೆ ಪದ್ಧತಿ (ಶೆಲ್ಫ್/ನೆಲದ ರ್ಯಾಕ್)',
    mr: 'फांदी संगोपन पद्धत (शेल्फ/रॅक)'
  },
  'Tray Rearing (Individual Leaf Plucking)': {
    hi: 'ट्रे पालन विधि (पत्ती तोड़कर)',
    kn: 'ತಟ್ಟೆ ಸಾಕಣೆ ಪದ್ಧತಿ (ಬಿಡಿ ಎಲೆ ಪದ್ಧತಿ)',
    mr: 'ट्रे संगोपन पद्धत (पाला तोडून)'
  },

  // Climate Service Locations, Sources, and Statuses
  'Ramanagara (Silk City, Karnataka)': { hi: 'रामनगर (सिल्क सिटी, कर्नाटक)', kn: 'ರಾಮನಗರ (ರೇಷ್ಮೆ ನಗರಿ, ಕರ್ನಾಟಕ)', mr: 'रामनगर (रेशीम नगरी, कर्नाटक)' },
  'Mysuru (Karnataka)': { hi: 'मैसूरु (कर्नाटक)', kn: 'ಮೈಸೂರು (ಕರ್ನಾಟಕ)', mr: 'म्हैसूर (कर्नाटक)' },
  'Mandya (Karnataka)': { hi: 'मांड्या (कर्नाटक)', kn: 'ಮಂಡ್ಯ (ಕರ್ನಾಟಕ)', mr: 'मांड्या (कर्नाटक)' },
  'Chikkaballapura (Karnataka)': { hi: 'चिक्कबल्लापुर (कर्नाटक)', kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ (ಕರ್ನಾಟಕ)', mr: 'चिक्कबळ्ळापूर (कर्नाटक)' },
  'Kolar (Karnataka)': { hi: 'कोलार (कर्नाटक)', kn: 'ಕೋಲಾರ (ಕರ್ನಾಟಕ)', mr: 'कोलार (कर्नाटक)' },
  'Bengaluru (Karnataka)': { hi: 'बेंगलुरु (कर्नाटक)', kn: 'ಬೆಂಗಳೂರು (ಕರ್ನಾಟಕ)', mr: 'बंगळुरू (कर्नाटक)' },
  'Baramati (Maharashtra)': { hi: 'बारामती (महाराष्ट्र)', kn: 'ಬಾರಾಮತಿ (ಮಹಾರಾಷ್ಟ್ರ)', mr: 'बारामती (महाराष्ट्र)' },
  'Sangli (Maharashtra)': { hi: 'सांगली (महाराष्ट्र)', kn: 'ಸಾಂಗ್ಲಿ (ಮಹಾರಾಷ್ಟ್ರ)', mr: 'सांगली (महाराष्ट्र)' },
  'Pune (Maharashtra)': { hi: 'पुणे (महाराष्ट्र)', kn: 'ಪುಣೆ (ಮಹಾರಾಷ್ಟ್ರ)', mr: 'पुणे (महाराष्ट्र)' },
  'Anantapur (Andhra Pradesh)': { hi: 'अनंतपुर (आंध्र प्रदेश)', kn: 'ಅನಂತಪುರ (ಆಂಧ್ರಪ್ರದೇಶ)', mr: 'अनंतपूर (आंध्र प्रदेश)' },
  'Chittoor (Andhra Pradesh)': { hi: 'चित्तूर (आंध्र प्रदेश)', kn: 'ಚಿತ್ತೂರು (ಆಂಧ್ರಪ್ರದೇಶ)', mr: 'चित्तूर (आंध्र प्रदेश)' },
  'Salem (Tamil Nadu)': { hi: 'सेलम (तमिलनाडु)', kn: 'ಸೇಲಂ (ತಮಿಳುನಾಡು)', mr: 'सेलम (तामिळनाडू)' },
  'Erode (Tamil Nadu)': { hi: 'इरोड (तमिलनाडु)', kn: 'ಈರೋಡ್ (ತಮಿಳುನಾಡು)', mr: 'इरोड (तामिळनाडू)' },
  'Open-Meteo Meteorological Service': { hi: 'ओपन-मेटियो मौसम विज्ञान सेवा', kn: 'ಓಪನ್-ಮೆಟಿಯೋ ಹವಾಮಾನ ಸೇವೆ', mr: 'ओपन-मेटियो हवामान सेवा' },
  'Cached Meteorological Observations': { hi: 'कैश्ड मौसम अवलोकन', kn: 'ಸಂಗ್ರಹಿಸಿದ ಹವಾಮಾನ ವೀಕ್ಷಣೆಗಳು', mr: 'कॅश्ड हवामान नोंदी' },
  'Cached Meteorological Observations (Expired)': { hi: 'कैश्ड मौसम अवलोकन (पूर्ववर्ती)', kn: 'ಸಂಗ್ರಹಿಸಿದ ಹವಾಮಾನ ವೀಕ್ಷಣೆಗಳು (ಹಳೆಯದು)', mr: 'कॅश्ड हवामान नोंदी (पूर्वीच्या)' },
  'District Historical Benchmark (Offline Fallback)': { hi: 'ज़िला ऐतिहासिक मानक (ऑफ़लाइन डेटा)', kn: 'ಜಿಲ್ಲಾ ಐತಿಹಾಸಿಕ ಮಾನದಂಡ (ಆಫ್‌ಲೈನ್)', mr: 'जिल्हा ऐतिहासिक मानक (ऑफलाइन)' },
  'Central Silk Board Agro-Climatic Normal': { hi: 'केंद्रीय रेशम बोर्ड कृषि-जलवायु मानक', kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಕೃಷಿ-ಹವಾಮಾನ ಮಾನದಂಡ', mr: 'केंद्रीय रेशीम मंडळ कृषी-हवामान मानक' },
  'Connected (Cached Data)': { hi: 'कनेक्टेड (कैश्ड डेटा)', kn: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ (ಸಂಗ್ರಹಿತ ಡೇಟಾ)', mr: 'जोडलेले (कॅश्ड डेटा)' },
  'Cached meteorological observations retrieved.': { hi: 'सहेजे गए मौसम अवलोकन प्राप्त हुए।', kn: 'ಸಂಗ್ರಹಿಸಿದ ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲಾಗಿದೆ.', mr: 'साठवलेल्या हवामान नोंदी प्राप्त झाल्या.' },
  'Meteorological service is offline. Displaying regional Central Silk Board historical climatological normal.': {
    hi: 'मौसम सेवा ऑफ़लाइन है। केंद्रीय रेशम बोर्ड का क्षेत्रीय ऐतिहासिक मानक दिखाया जा रहा है।',
    kn: 'ಹವಾಮಾನ ಸೇವೆ ಆಫ್‌ಲೈನ್ ಆಗಿದೆ. ಪ್ರಾದೇಶಿಕ ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿಯ ಐತಿಹಾಸಿಕ ಮಾನದಂಡವನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    mr: 'हवामान सेवा ऑफलाइन आहे. केंद्रीय रेशीम मंडळाचे क्षेत्रीय ऐतिहासिक मानक दाखवले जात आहे.'
  },
  'Current regional climate is highly favorable for silkworm rearing and cocoon formation.': {
    hi: 'वर्तमान क्षेत्रीय जलवायु रेशमकीट पालन और कोकून निर्माण के लिए अत्यंत अनुकूल है।',
    kn: 'ಪ್ರಸ್ತುತ ಪ್ರಾದೇಶಿಕ ಹವಾಮಾನವು ರೇಷ್ಮೆಹುಳು ಸಾಕಣೆ ಮತ್ತು ಗೂಡು ಕಟ್ಟುವಿಕೆಗೆ ಅತ್ಯಂತ ಅನುಕೂಲಕರವಾಗಿದೆ.',
    mr: 'सध्याचे क्षेत्रीय हवामान रेशीम कीटक संगोपन आणि कोष निर्मितीसाठी अत्यंत अनुकूल आहे.'
  },
  'CRITICAL DESICCATION RISK: Ambient humidity <60% accelerates foliar withering. Protect chawki beds under paraffin paper and maintain rearing room humidity with wet gunny curtains or floor sprinkling.': {
    hi: 'गंभीर सूखापन जोखिम: <60% नमी से पत्तियां तेजी से मुरझाती हैं। चावकी बेड को पैराफिन पेपर से ढकें और गीले पर्दों या पानी छिड़काव से नमी बढ़ाएं।',
    kn: 'ತೀವ್ರ ಒಣಗುವಿಕೆ ಅಪಾಯ: <60% ತೇವಾಂಶದಿಂದ ಎಲೆಗಳು ಬೇಗನೆ ಬಾಡುತ್ತವೆ. ಚಾಕಿ ಹಾಸಿಗೆಗಳನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಿಂದ ಮುಚ್ಚಿ ಮತ್ತು ಒದ್ದೆ ಗೋಣಿಚೀಲ ಅಥವಾ ನೀರು ಸಿಂಪಡಣೆಯಿಂದ ತೇವಾಂಶ ಕಾಪಾಡಿ.',
    mr: 'तीव्र सुकण्याचा धोका: <60% आर्द्रतेमुळे पाने लवकर कोमेजतात. चावकी पात्रे पॅराफिन पेपरने झाका आणि ओले पडदे किंवा पाणी शिंपडून आर्द्रता राखा.'
  },
  'Cover chawki rearing beds with paraffin paper to retain tender leaf moisture.': {
    hi: 'कोमल पत्तियों की नमी बनाए रखने के लिए चावकी बेड को पैराफिन पेपर से ढकें।',
    kn: 'ಎಳೆಯ ಎಲೆಗಳ ತೇವಾಂಶ ಉಳಿಸಲು ಚಾಕಿ ಹಾಸಿಗೆಗಳನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಿಂದ ಮುಚ್ಚಿ.',
    mr: 'कोवळ्या पाल्याचा ओलावा टिकवण्यासाठी चावकी पात्रे पॅराफिन पेपरने झाका.'
  },
  'Apply bed disinfectants (slaked lime powder / Vijetha) during molting and improve cross-ventilation.': {
    hi: 'मोल्टिंग के दौरान बुझा हुआ चूना या विजेता पाउडर छिड़कें और हवा का संचार बढ़ाएं।',
    kn: 'ಪೊರೆ ಕಳಚುವ ಸಮಯದಲ್ಲಿ ಸುಣ್ಣದ ಪುಡಿ / ವಿಜೇತಾ ಸಿಂಪಡಿಸಿ ಮತ್ತು ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ.',
    mr: 'कात टाकताना चुन्याची पावडर / विजेता वापरा आणि हवा खेळती ठेवा.'
  },

  // Disease Model Loader, Image Quality & Auxiliary Vision Strings
  'Uncertain / Inconclusive': { hi: 'अनिश्चित / अस्पष्ट परिणाम', kn: 'ಅನಿಶ್ಚಿತ / ಅಸ್ಪಷ್ಟ ಫಲಿತಾಂಶ', mr: 'अनिश्चित / अस्पष्ट निष्कर्ष' },
  'None (Certified Control - Morus alba / Morus indica)': { hi: 'कोई नहीं (स्वस्थ नियंत्रण - Morus alba / Morus indica)', kn: 'ಯಾವುದೂ ಇಲ್ಲ (ಆರೋಗ್ಯಕರ ನಿಯಂತ್ರಣ - Morus alba / Morus indica)', mr: 'काहीही नाही (निरोगी नियंत्रण - Morus alba / Morus indica)' },
  'Cerotelium fici (Foliar Rust Fungi)': { hi: 'सेरोटेलियम फाइकी (पत्ती रतुआ फफूंद)', kn: 'ಸೆರೋಟೆಲಿಯಮ್ ಫೈಸಿ (ಎಲೆ ತುಕ್ಕು ಶಿಲೀಂಧ್ರ)', mr: 'सेरोटेलियम फायसी (तांबेरा बुरशी)' },
  'Cercospora moricola / Pseudocercospora mori (Ascomycete Fungi)': { hi: 'सर्कोस्पोरा मोरीकोला (पत्ती धब्बा फफूंद)', kn: 'ಸರ್ಕೋಸ್ಪೊರಾ ಮೊರಿಕೋಲಾ (ಎಲೆ ಚುಕ್ಕೆ ಶಿಲೀಂಧ್ರ)', mr: 'सर्कोस्पोरा मोरीकोला (ठिपके बुरशी)' },
  'Unidentified / Indeterminate Foliar Condition': { hi: 'अज्ञात / अनिर्धारित पत्ती स्थिति', kn: 'ಗುರುತಿಸಲಾಗದ / ಅನಿಶ್ಚಿತ ಎಲೆಯ ಸ್ಥಿತಿ', mr: 'अज्ञात / अनिश्चित पानाची स्थिती' },
  'Unable to confidently identify this leaf condition. Please consult a sericulture expert.': {
    hi: 'इस पत्ती की स्थिति की सटीक पहचान नहीं हो सकी। कृपया रेशमकीट विशेषज्ञ से परामर्श लें।',
    kn: 'ಈ ಎಲೆಯ ಸ್ಥಿತಿಯನ್ನು ಖಚಿತವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ರೇಷ್ಮೆ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    mr: 'या पानाची स्थिती खात्रीशीर ओळखता आली नाही. कृपया रेशीम तज्ञांचा सल्ला घ्या.'
  },
  'Do not feed ambiguous foliage without extension verification. Submit sample for expert review or inspect for pests/powdery mildew.': {
    hi: 'विशेषज्ञ सत्यापन के बिना संदिग्ध पत्तियां न खिलाएं। नमूना जांच के लिए भेजें या कीट/पाउडरी मिल्ड्यू की जांच करें।',
    kn: 'ತಜ್ಞರ ಪರಿಶೀಲನೆಯಿಲ್ಲದೆ ಅನುಮಾನಾಸ್ಪದ ಎಲೆಗಳನ್ನು ಹುಳುಗಳಿಗೆ ನೀಡಬೇಡಿ. ಕೀಟಗಳು ಅಥವಾ ಬೂದು ರೋಗವಿದೆಯೇ ಎಂದು ಪರೀಕ್ಷಿಸಿ.',
    mr: 'तज्ञांच्या तपासणीशिवाय संशयास्पद पाने खाऊ घालू नका. कीड किंवा भुरी रोगाची तपासणी करा.'
  },
  'Submit sample for expert pathologist verification via the app or consult your local Sericulture Extension Officer (SEO).': {
    hi: 'ऐप के माध्यम से विशेषज्ञ रोगविज्ञानी सत्यापन के लिए नमूना भेजें या अपने स्थानीय रेशम विस्तार अधिकारी (SEO) से संपर्क करें।',
    kn: 'ಆ್ಯಪ್ ಮೂಲಕ ತಜ್ಞರ ಪರಿಶೀಲನೆಗೆ ಮಾದರಿ ಕಳುಹಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಯನ್ನು (SEO) ಸಂಪರ್ಕಿಸಿ.',
    mr: 'अॅपद्वारे तज्ञांच्या पडताळणीसाठी नमुना पाठवा किंवा स्थानिक रेशीम विस्तार अधिकाऱ्यांचा (SEO) सल्ला घ्या.'
  },
  'No chemical or biological treatment required. Follow standard harvest and feeding schedule.': {
    hi: 'किसी रासायनिक या जैविक उपचार की आवश्यकता नहीं है। मानक कटाई और आहार समय-सारणी का पालन करें।',
    kn: 'ಯಾವುದೇ ರಾಸಾಯನಿಕ ಅಥವಾ ಜೈವಿಕ ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲ. ಸಾಮಾನ್ಯ ಕಟಾವು ಮತ್ತು ಆಹಾರ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಅನುಸರಿಸಿ.',
    mr: 'कोणत्याही रासायनिक किंवा जैविक उपचाराची गरज नाही. नियमित पाला काढणी व आहार वेळापत्रक पाळा.'
  },
  'Safe to feed to silkworms after routine surface cleaning and drying.': {
    hi: 'सामान्य सतह की सफाई और सुखाने के बाद रेशमकीटों को खिलाने के लिए सुरक्षित।',
    kn: 'ಸಾಮಾನ್ಯ ಸ್ವಚ್ಛತೆ ಮತ್ತು ಒಣಗಿಸುವಿಕೆಯ ನಂತರ ರೇಷ್ಮೆಹುಳುಗಳಿಗೆ ನೀಡಲು ಸುರಕ್ಷಿತ.',
    mr: 'नियमित स्वच्छता करून व थोडे वाळवून रेशीम कीटकांना खाऊ घालण्यासाठी सुरक्षित.'
  },
  'Leaf Rust (Cerotelium fici) Detected': { hi: 'पत्ती का रतुआ रोग (Cerotelium fici) पाया गया', kn: 'ಎಲೆ ತುಕ್ಕು ರೋಗ (Cerotelium fici) ಪತ್ತೆಯಾಗಿದೆ', mr: 'पानावरील तांबेरा रोग (Cerotelium fici) आढळला' },
  // Stage 1 Generalized ROI Labels (Non-Mulberry Crop Classes Suppressed)
  'Candidate Foliar ROI': {
    hi: 'संभावित पत्ती क्षेत्र (ROI)',
    kn: 'ಸಂಭಾವ್ಯ ಎಲೆ ಪ್ರದೇಶ (ROI)',
    mr: 'संभाव्य पान क्षेत्र (ROI)'
  },
  'Candidate Foliar Region (General Plant ROI Model — Stage 1 Only)': {
    hi: 'संभावित पत्ती धब्बा क्षेत्र (सामान्य ROI मॉडल — केवल चरण 1)',
    kn: 'ಸಂಭಾವ್ಯ ಎಲೆ ರೋಗ ಪ್ರದೇಶ (ಸಾಮಾನ್ಯ ROI ಮಾದರಿ — ಹಂತ 1 ಮಾತ್ರ)',
    mr: 'संभाव्य पान क्षेत्र (सामान्य ROI मॉडेल — फक्त टप्पा 1)'
  },
  'Segregate and prune affected foliage. Spray 0.1-0.2% Carbendazim (Bavistin; safe waiting period: 5-7 days) or 0.2% Mancozeb (Dithane M-45; safe waiting period: 10 days) as recommended by CSB/CSRTI before harvesting leaves for silkworms.': {
    hi: 'संक्रमित पत्तियों को अलग कर छंटाई करें। CSB/CSRTI अनुसार 0.1-0.2% कार्बेन्डाजिम (बाविस्टिन; प्रतीक्षा अवधि 5-7 दिन) या 0.2% मैंकोजेब (डायथेन एम-45; प्रतीक्षा अवधि 10 दिन) का छिड़काव करें।',
    kn: 'ರೋಗಪೀಡಿತ ಎಲೆಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ ಕತ್ತರಿಸಿ. CSB/CSRTI ಶಿಫಾರಸಿನಂತೆ 0.1-0.2% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಕಾಯುವ ಅವಧಿ 5-7 ದಿನ) ಅಥವಾ 0.2% ಮ್ಯಾಂಕೋಜೆಬ್ (ಕಾಯುವ ಅವಧಿ 10 ದಿನ) ಸಿಂಪಡಿಸಿ.',
    mr: 'रोगग्रस्त पाने वेगळी करून छाटणी करा. CSB/CSRTI सल्ल्यानुसार 0.1-0.2% कार्बेन्डाझिम (सुरक्षित काळ 5-7 दिवस) किंवा 0.2% मॅनकोझेब (सुरक्षित काळ 10 दिवस) फवारा.'
  },
  'Do not feed infected foliage to silkworms. Isolate affected garden blocks and observe chemical-specific CSB waiting periods (5-7 days Carbendazim; 10 days Mancozeb).': {
    hi: 'संक्रमित पत्तियां रेशमकीटों को न खिलाएं। प्रभावित बागान हिस्से को अलग रखें और रसायन अनुसार CSB प्रतीक्षा अवधि (कार्बेन्डाजिम 5-7 दिन; मैंकोजेब 10 दिन) का पालन करें।',
    kn: 'ರೋಗಪೀಡಿತ ಎಲೆಗಳನ್ನು ಹುಳುಗಳಿಗೆ ತಿನ್ನಿಸಬೇಡಿ. ಪೀಡಿತ ತೋಟವನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ ಮತ್ತು CSB ಸುರಕ್ಷಿತ ಅವಧಿ (ಕಾರ್ಬೆಂಡಾಜಿಮ್ 5-7 ದಿನ; ಮ್ಯಾಂಕೋಜೆಬ್ 10 ದಿನ) ಪಾಲಿಸಿ.',
    mr: 'रोगट पाला अळ्यांना देऊ नका. बाधित भाग वेगळा ठेवा आणि CSB सुरक्षित कालावधी (कार्बेन्डाझिम 5-7 दिवस; मॅनकोझेब 10 दिवस) पाळा.'
  },
  'Remove and burn severely infected leaves. Apply 0.1% Carbendazim (Bavistin) solution. Observe 5-7 days safe waiting period (or 15 days if mixed with 0.01% Plantomycin) before feeding leaves to silkworms.': {
    hi: 'अत्यधिक संक्रमित पत्तियों को हटाकर जला दें। 0.1% कार्बेन्डाजिम (बाविस्टिन) घोल का छिड़काव करें। रेशमकीटों को खिलाने से पहले 5-7 दिन (या 0.01% प्लांटोमाइसिन मिश्रण होने पर 15 दिन) की प्रतीक्षा अवधि रखें।',
    kn: 'ಹೆಚ್ಚು ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದು ಸುಟ್ಟುಹಾಕಿ. 0.1% ಕಾರ್ಬೆಂಡಾಜಿಮ್ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ. ಹುಳುಗಳಿಗೆ ನೀಡುವ ಮುನ್ನ 5-7 ದಿನ (0.01% ಪ್ಲಾಂಟೋಮೈಸಿನ್ ಮಿಶ್ರಣವಿದ್ದರೆ 15 ದಿನ) ಸುರಕ್ಷಿತ ಅವಧಿ ಅನುಸರಿಸಿ.',
    mr: 'जास्त बाधित पाने काढून जाळून टाका. 0.1% कार्बेन्डाझिम द्रावण फवारा. अळ्यांना देण्यापूर्वी 5-7 दिवस (0.01% प्लांटोमाइसिन मिसळल्यास 15 दिवस) सुरक्षित काळ पाळा.'
  },
  'Do not feed spotted leaves. Maintain proper garden drainage and observe 5-7 days waiting period after Carbendazim spray (10 days after Mancozeb).': {
    hi: 'धब्बेदार पत्तियां न खिलाएं। बागान में जल निकासी सुधारें और कार्बेन्डाजिम छिड़काव के बाद 5-7 दिन (मैंकोजेब के बाद 10 दिन) प्रतीक्षा करें।',
    kn: 'ಚುಕ್ಕೆ ರೋಗದ ಎಲೆಗಳನ್ನು ತಿನ್ನಿಸಬೇಡಿ. ತೋಟದಲ್ಲಿ ನೀರು ಬಸಿದುಹೋಗುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ ಮತ್ತು ಕಾರ್ಬೆಂಡಾಜಿಮ್ ನಂತರ 5-7 ದಿನ (ಮ್ಯಾಂಕೋಜೆಬ್ ನಂತರ 10 ದಿನ) ಕಾಯಿರಿ.',
    mr: 'ठिपके असलेली पाने खाऊ घालू नका. बागेतील निचरा सुधारा आणि कार्बेन्डाझिमनंतर 5-7 दिवस (मॅनकोझेबनंतर 10 दिवस) थांबा.'
  },
  'Segregate and prune affected foliage. Spray 0.2% Carbendazim (Bavistin) or 0.2% Mancozeb as recommended by CSB. Observe 5-7 days safe waiting period before harvesting leaves for silkworms.': {
    hi: 'संक्रमित पत्तियों को अलग कर छंटाई करें। CSB की सलाह अनुसार 0.2% कार्बेन्डाजिम (बाविस्टिन) या 0.2% मैंकोजेब का छिड़काव करें। कटाई से पहले 5-7 दिनों की सुरक्षित प्रतीक्षा अवधि रखें।',
    kn: 'ರೋಗಪೀಡಿತ ಎಲೆಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ ಕತ್ತರಿಸಿ. CSB ಶಿಫಾರಸಿನಂತೆ 0.2% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಬಾವಿಸ್ಟಿನ್) ಅಥವಾ 0.2% ಮ್ಯಾಂಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ. ಎಲೆ ಕೀಳುವ ಮುನ್ನ 5-7 ದಿನಗಳ ಸುರಕ್ಷಿತ ಅವಧಿ ಪಾಲಿಸಿ.',
    mr: 'रोगग्रस्त पाने वेगळी करून छाटणी करा. CSB च्या सल्ल्यानुसार 0.2% कार्बेन्डाझिम (बाविस्टिन) किंवा 0.2% मॅनकोझेब फवारा. पाने अळ्यांना देण्यापूर्वी 5-7 दिवसांचा सुरक्षित प्रतीक्षा काळ पाळा.'
  },
  'Do not feed infected foliage to silkworms. Isolate affected garden blocks and observe safe pesticide waiting period.': {
    hi: 'संक्रमित पत्तियां रेशमकीटों को न खिलाएं। प्रभावित बागान हिस्से को अलग रखें और कीटनाशक प्रतीक्षा अवधि का पालन करें।',
    kn: 'ರೋಗಪೀಡಿತ ಎಲೆಗಳನ್ನು ಹುಳುಗಳಿಗೆ ತಿನ್ನಿಸಬೇಡಿ. ಪೀಡಿತ ತೋಟದ ಭಾಗವನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಅವಧಿ ಪಾಲಿಸಿ.',
    mr: 'रोगट पाला अळ्यांना देऊ नका. बाधित बागेचा भाग वेगळा ठेवा आणि फवारणीचा सुरक्षित कालावधी पाळा.'
  },
  'Cercospora Leaf Spot Detected': { hi: 'सर्कोस्पोरा पत्ती धब्बा रोग पाया गया', kn: 'ಸರ್ಕೋಸ್ಪೊರಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ ಪತ್ತೆಯಾಗಿದೆ', mr: 'सर्कोस्पोरा पानावरील ठिपके रोग आढळला' },
  'Remove and burn severely infected leaves. Apply 0.1% Carbendazim (Bavistin) solution. Observe 5-day safe waiting period before feeding leaves to silkworms.': {
    hi: 'अत्यधिक संक्रमित पत्तियों को हटाकर जला दें। 0.1% कार्बेन्डाजिम (बाविस्टिन) घोल का छिड़काव करें। रेशमकीटों को खिलाने से पहले 5 दिनों की प्रतीक्षा अवधि का पालन करें।',
    kn: 'ಹೆಚ್ಚು ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದು ಸುಟ್ಟುಹಾಕಿ. 0.1% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಬಾವಿಸ್ಟಿನ್) ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ. ಹುಳುಗಳಿಗೆ ನೀಡುವ ಮುನ್ನ 5 ದಿನಗಳ ಸುರಕ್ಷಿತ ಅವಧಿ ಅನುಸರಿಸಿ.',
    mr: 'जास्त बाधित पाने काढून जाळून टाका. 0.1% कार्बेन्डाझिम (बाविस्टिन) द्रावण फवारा. अळ्यांना पाला देण्यापूर्वी 5 दिवसांचा सुरक्षित कालावधी पाळा.'
  },
  'Do not feed spotted leaves. Maintain proper garden drainage and observe 5-day waiting period after spray.': {
    hi: 'धब्बेदार पत्तियां न खिलाएं। बागान में जल निकासी सुधारें और छिड़काव के बाद 5 दिनों तक प्रतीक्षा करें।',
    kn: 'ಚುಕ್ಕೆ ರೋಗದ ಎಲೆಗಳನ್ನು ತಿನ್ನಿಸಬೇಡಿ. ತೋಟದಲ್ಲಿ ನೀರು ಬಸಿದುಹೋಗುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ ಮತ್ತು ಸಿಂಪಡಣೆಯ ನಂತರ 5 ದಿನ ಕಾಯಿರಿ.',
    mr: 'ठिपके असलेली पाने खाऊ घालू नका. बागेतील पाण्याचा निचरा सुधारा आणि फवारणीनंतर 5 दिवस थांबा.'
  },
  'Trained on Kaggle Mulberry Leaf Dataset (nahiduzzaman13) and field specimens across 3 validated classes: Healthy, Leaf Rust (Cerotelium fici), Leaf Spot (Cercospora moricola / Pseudocercospora mori).': {
    hi: 'कागल शहतूत पत्ती डेटासेट (nahiduzzaman13) और 3 मान्य वर्गों पर प्रशिक्षित: स्वस्थ, लीफ रस्ट (Cerotelium fici), और लीफ स्पॉट (Cercospora moricola)।',
    kn: 'ಕಾಗಲ್ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಡೇಟಾಸೆಟ್ (nahiduzzaman13) ಮತ್ತು 3 ಮಾನ್ಯ ವರ್ಗಗಳ ಮೇಲೆ ತರಬೇತಿ ಪಡೆದಿದೆ: ಆರೋಗ್ಯಕರ, ಎಲೆ ತುಕ್ಕು, ಮತ್ತು ಎಲೆ ಚುಕ್ಕೆ ರೋಗ.',
    mr: 'कॅगल तुती पाला डेटासेट (nahiduzzaman13) आणि 3 प्रमाणित वर्गांवर प्रशिक्षित: निरोगी, तांबेरा आणि पानावरील ठिपके रोग.'
  },
  'Powdery Mildew (Phyllactinia corylea) is absent from the verified training set; white powdery lesions cannot be recognized by this baseline model.': {
    hi: 'पाउडरी मिल्ड्यू (Phyllactinia corylea) सत्यापित प्रशिक्षण डेटा में शामिल नहीं है; सफेद पाउडर जैसे धब्बों की पहचान यह बेसलाइन मॉडल नहीं कर सकता।',
    kn: 'ಬೂದು ರೋಗ (Phyllactinia corylea) ತರಬೇತಿ ದತ್ತಾಂಶದಲ್ಲಿ ಇಲ್ಲ; ಬಿಳಿ ಪುಡಿಯಂತಹ ಕಲೆಗಳನ್ನು ಈ ಮಾದರಿ ಗುರುತಿಸುವುದಿಲ್ಲ.',
    mr: 'भुरी रोग (Phyllactinia corylea) या प्रशिक्षित संचात नाही; पांढऱ्या भुकटीसारखे डाग हे मॉडेल ओळखू शकत नाही.'
  },
  'Tukra is caused by salivary phytotoxins of the pink mealybug (Maconellicoccus hirsutus), an insect pest causing apical leaf curling and malformation, not a foliar fungus. Suspected Tukra requires entomological inspection.': {
    hi: 'टुकड़ा रोग गुलाबी मिलीबग कीट की लार से होता है (पत्ती फंगस से नहीं), जिससे ऊपरी पत्तियां मुड़ जाती हैं। संदिग्ध टुकड़ा रोग के लिए कीट विज्ञान निरीक्षण आवश्यक है।',
    kn: 'ತುಕ್ರಾ ರೋಗವು ಗುಲಾಬಿ ಹಿಟ್ಟುತಿಗಣೆಯ ವಿಷದಿಂದ ಉಂಟಾಗುತ್ತದೆ (ಶಿಲೀಂಧ್ರದಿಂದಲ್ಲ), ಇದರಿಂದ ಕುಡಿ ಎಲೆಗಳು ಸುರುಟುತ್ತವೆ. ತುಕ್ರಾ ಅನುಮಾನವಿದ್ದರೆ ಕೀಟಶಾಸ್ತ್ರ ತಪಾಸಣೆ ಅಗತ್ಯ.',
    mr: 'तुकडा रोग गुलाबी पिठ्या ढेकणाच्या लाळेमुळे होतो (बुरशीमुळे नाही), ज्यामुळे शेंड्याची पाने आकसतात. संशयास्पद तुकड्यासाठी कीटकशास्त्रीय तपासणी आवश्यक आहे.'
  },
  "A 60% probability threshold is strictly enforced: predictions with confidence < 0.60 are marked 'Uncertain / Inconclusive' to prevent erroneous field treatments.": {
    hi: 'गलत उपचार रोकने के लिए 60% विश्वास सीमा सख्ती से लागू की गई है: 0.60 से कम आत्मविश्वास वाले अनुमान "अनिश्चित" चिह्नित किए जाते हैं।',
    kn: 'ತಪ್ಪು ಚಿಕಿತ್ಸೆ ತಪ್ಪಿಸಲು 60% ವಿಶ್ವಾಸಾರ್ಹತೆಯ ಮಿತಿಯನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಪಾಲಿಸಲಾಗುತ್ತದೆ: 0.60 ಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ "ಅನಿಶ್ಚಿತ" ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ.',
    mr: 'चुकीचे उपचार टाळण्यासाठी 60% आत्मविश्वास मर्यादा पाळली जाते: 0.60 पेक्षा कमी असल्यास "अनिश्चित" म्हणून दर्शवले जाते.'
  },
  'Computer vision classification is a decision-support aid and does not substitute for clinical field diagnosis by a certified Sericulture Extension Officer (SEO).': {
    hi: 'कंप्यूटर विज़न वर्गीकरण एक निर्णय-सहायता उपकरण है और यह प्रमाणित रेशम विस्तार अधिकारी (SEO) के प्रत्यक्ष निरीक्षण का स्थान नहीं लेता।',
    kn: 'ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ವರ್ಗೀಕರಣವು ನಿರ್ಧಾರ-ಬೆಂಬಲ ಸಾಧನವಾಗಿದೆ ಮತ್ತು ಇದು ಪ್ರಮಾಣಿತ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಯ (SEO) ನೇರ ತಪಾಸಣೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.',
    mr: 'संगणक दृष्टी वर्गीकरण हे निर्णय-सहाय्य साधन आहे आणि ते प्रमाणित रेशीम विस्तार अधिकाऱ्यांच्या (SEO) प्रत्यक्ष निदानाची जागा घेऊ शकत नाही.'
  },
  'Pathology model trained on verified BSDB South Asian dataset (Healthy, Leaf Rust, Leaf Spot). Powdery Mildew and Tukra Disease pending regional field acquisition.': {
    hi: 'रोग पहचान मॉडल सत्यापित दक्षिण एशियाई डेटासेट (स्वस्थ, लीफ रस्ट, लीफ स्पॉट) पर प्रशिक्षित है। पाउडरी मिल्ड्यू और टुकड़ा रोग क्षेत्रीय डेटा संग्रह के अधीन हैं।',
    kn: 'ರೋಗ ಪತ್ತೆ ಮಾದರಿಯು ದಕ್ಷಿಣ ಏಷ್ಯಾದ ದತ್ತಾಂಶದ (ಆರೋಗ್ಯಕರ, ಎಲೆ ತುಕ್ಕು, ಎಲೆ ಚುಕ್ಕೆ) ಮೇಲೆ ತರಬೇತಿ ಪಡೆದಿದೆ.',
    mr: 'रोग निदान मॉडेल प्रमाणित दक्षिण आशियाई डेटासेटवर (निरोगी, तांबेरा, ठिपके) प्रशिक्षित आहे.'
  },
  'Color metrics and statistical features provide diagnostic support; farmers should consult local Sericulture Extension Officers (SEO) for severe outbreaks.': {
    hi: 'रंग मापदंड और सांख्यिकीय लक्षण निदान में सहायता करते हैं; गंभीर प्रकोप के लिए किसानों को स्थानीय रेशम विस्तार अधिकारी (SEO) से परामर्श करना चाहिए।',
    kn: 'ಬಣ್ಣ ಮತ್ತು ಅಂಕಿಅಂಶಗಳ ವಿಶ್ಲೇಷಣೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ; ತೀವ್ರ ರೋಗದ ಸಂದರ್ಭದಲ್ಲಿ ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಯನ್ನು (SEO) ಸಂಪರ್ಕಿಸಿ.',
    mr: 'रंग आणि सांख्यिकीय वैशिष्ट्ये निदानास मदत करतात; तीव्र प्रादुर्भावासाठी स्थानिक रेशीम विस्तार अधिकाऱ्यांचा (SEO) सल्ला घ्या.'
  },
  'Total leaf mass (kg) and moisture retention (%) cannot be determined from a single 2D photograph.': {
    hi: 'एक 2D तस्वीर से कुल पत्ती वजन (kg) और नमी (%) निर्धारित नहीं की जा सकती।',
    kn: 'ಒಂದೇ 2D ಚಿತ್ರದಿಂದ ಒಟ್ಟು ಎಲೆ ತೂಕ (kg) ಮತ್ತು ತೇವಾಂಶವನ್ನು (%) ನಿರ್ಧರಿಸಲಾಗುವುದಿಲ್ಲ.',
    mr: 'एका 2D फोटोवरून एकूण पाल्याचे वजन (kg) आणि ओलावा (%) ठरवता येत नाही.'
  },
  'Optimal Lighting': { hi: 'उत्तम प्रकाश', kn: 'ಉತ್ತಮ ಬೆಳಕು', mr: 'उत्कृष्ट प्रकाश' },
  'Under-exposed / Too Dark': { hi: 'कम रोशनी / बहुत अंधेरा', kn: 'ಕಡಿಮೆ ಬೆಳಕು / ಕತ್ತಲೆ', mr: 'कमी प्रकाश / खूप अंधार' },
  'Over-exposed / Glare': { hi: 'अधिक चमक / तेज़ रोशनी', kn: 'ಅತಿಯಾದ ಬೆಳಕು / ಹೊಳಪು', mr: 'जास्त प्रकाश / चमक' },
  'Healthy / Unaffected': { hi: 'स्वस्थ / अप्रभावित', kn: 'ಆರೋಗ್ಯಕರ / ಬಾಧಿತವಲ್ಲದ', mr: 'निरोगी / बाधित नसलेले' },
  'Candidate Lesion': { hi: 'संभावित घाव क्षेत्र', kn: 'ಸಂಭವನೀಯ ಗಾಯದ ಪ್ರದೇಶ', mr: 'संभाव्य डाग भाग' },
  'Smooth vegetative surface': { hi: 'चिकनी वानस्पतिक सतह', kn: 'ನಯವಾದ ಎಲೆಯ ಮೇಲ್ಮೈ', mr: 'मऊ वनस्पती पृष्ठभाग' },
  'Irregular textured surface with micro-lesions': { hi: 'सूक्ष्म घावों वाली असमान खुरदरी सतह', kn: 'ಸೂಕ್ಷ್ಮ ಗಾಯಗಳಿರುವ ಒರಟು ಮೇಲ್ಮೈ', mr: 'सूक्ष्म डाग असलेला खडबडीत पृष्ठभाग' },
  'Moderately textured foliar surface': { hi: 'मध्यम बनावट वाली पत्ती सतह', kn: 'ಮಧ್ಯಮ ವಿನ್ಯಾಸದ ಎಲೆಯ ಮೇಲ್ಮೈ', mr: 'मध्यम पोत असलेला पानाचा पृष्ठभाग' },
  'Entire, broadly ovate (Healthy intact mulberry blade)': { hi: 'पूर्ण अंडाकार (स्वस्थ साबुत शहतूत पत्ती)', kn: 'ಸಂಪೂರ್ಣ ಅಂಡಾಕಾರ (ಆರೋಗ್ಯಕರ ಎಲೆ)', mr: 'संपूर्ण अंडाकृती (निरोगी अखंड तुती पान)' },
  'Irregular / Lobed margin or edge necrosis': { hi: 'असमान कटाव या किनारों का सूखना', kn: 'ಅಸಮ ಅಂಚುಗಳು ಅಥವಾ ತುದಿ ಒಣಗುವಿಕೆ', mr: 'असमान कडा किंवा कडांवरील करपा' },
  'Standard ovate-cordate mulberry leaf': { hi: 'मानक अंडाकार-हृदयाकार शहतूत पत्ती', kn: 'ಸಾಮಾನ್ಯ ಅಂಡಾಕಾರದ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ', mr: 'मानक अंडाकृती तुतीचे पान' },

  // Recommendation Engine Exact Strings
  'Personalized Guidance Generated (Central Silk Board Benchmarks)': {
    hi: 'व्यक्तिगत पालन मार्गदर्शन तैयार (केंद्रीय रेशम बोर्ड मानक)',
    kn: 'ವೈಯಕ್ತಿಕ ಸಾಕಣೆ ಮಾರ್ಗದರ್ಶನ ಸಿದ್ಧವಾಗಿದೆ (ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಮಾನದಂಡಗಳು)',
    mr: 'वैयक्तिक संगोपन मार्गदर्शन तयार (केंद्रीय रेशीम मंडळ मानके)'
  },
  'Shoot Rearing: 3 feeds per day (6:00 AM, 1:00 PM, 8:00 PM) with whole shoots placed on shelf racks.': {
    hi: 'शाखा पालन: दिन में 3 बार भोजन (सुबह 6:00, दोपहर 1:00, रात 8:00) रैक पर पूरी शाखाएं रखें।',
    kn: 'ಕಡ್ಡಿ ಸಾಕಣೆ: ದಿನಕ್ಕೆ 3 ಬಾರಿ ಆಹಾರ (ಬೆಳಿಗ್ಗೆ 6:00, ಮಧ್ಯಾಹ್ನ 1:00, ರಾತ್ರಿ 8:00) ರ‍್ಯಾಕ್‌ಗಳಲ್ಲಿ ಪೂರ್ಣ ಕಡ್ಡಿಗಳನ್ನು ಇಡಿ.',
    mr: 'फांदी संगोपन: दिवसातून 3 वेळा खाद्य (सकाळी 6:00, दुपारी 1:00, रात्री 8:00) रॅकवर संपूर्ण फांद्या ठेवा.'
  },
  'Tray Rearing: 4 feeds per day (6:00 AM, 11:00 AM, 4:00 PM, 9:00 PM) with freshly chopped/plucked leaves.': {
    hi: 'ट्रे पालन: दिन में 4 बार भोजन (सुबह 6:00, 11:00, शाम 4:00, रात 9:00) ताज़ी कटी पत्तियों से खिलाएं।',
    kn: 'ತಟ್ಟೆ ಸಾಕಣೆ: ದಿನಕ್ಕೆ 4 ಬಾರಿ ಆಹಾರ (ಬೆಳಿಗ್ಗೆ 6:00, 11:00, ಸಂಜೆ 4:00, ರಾತ್ರಿ 9:00) ತಾಜಾ ಕತ್ತರಿಸಿದ ಎಲೆಗಳನ್ನು ನೀಡಿ.',
    mr: 'ट्रे संगोपन: दिवसातून 4 वेळा खाद्य (सकाळी 6:00, 11:00, दुपारी 4:00, रात्री 9:00) ताजी चिरलेली पाने द्या.'
  },
  'Available fresh mulberry leaf quantity (kg) for the rearing cycle.': {
    hi: 'पालन चक्र के लिए उपलब्ध ताज़ा शहतूत पत्ती की मात्रा (kg)।',
    kn: 'ಸಾಕಣೆ ಅವಧಿಗೆ ಲಭ್ಯವಿರುವ ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ಪ್ರಮಾಣ (kg).',
    mr: 'संगोपन चक्रासाठी उपलब्ध ताज्या तुती पाल्याचे प्रमाण (kg).'
  },
  'Please specify your estimated available mulberry leaf biomass (kg) to compute capacity.': {
    hi: 'क्षमता की गणना के लिए कृपया अपनी अनुमानित उपलब्ध शहतूत पत्ती की मात्रा (kg) दर्ज करें।',
    kn: 'ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಂದಾಜು ಲಭ್ಯವಿರುವ ಎಲೆಯ ಪ್ರಮಾಣವನ್ನು (kg) ನಮೂದಿಸಿ.',
    mr: 'क्षमता काढण्यासाठी कृपया अंदाजे उपलब्ध तुती पाल्याचे वजन (kg) नमूद करा.'
  },
  '1. Missing Biomass: Sericulture capacity cannot be determined without available leaf quantity.': {
    hi: '1. पत्ती मात्रा अनुपलब्ध: उपलब्ध पत्ती की मात्रा के बिना रेशमकीट पालन क्षमता तय नहीं की जा सकती।',
    kn: '1. ಎಲೆ ಪ್ರಮಾಣ ಲಭ್ಯವಿಲ್ಲ: ಲಭ್ಯವಿರುವ ಎಲೆಯ ಪ್ರಮಾಣವಿಲ್ಲದೆ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ನಿರ್ಧರಿಸಲಾಗುವುದಿಲ್ಲ.',
    mr: '1. पाला माहिती अपूर्ण: उपलब्ध पाल्याच्या प्रमाणाशिवाय संगोपन क्षमता ठरवता येत नाही.'
  },
  '3. Feed Distribution: Silkworm larvae consume ~87% of total lifelong intake during late age (4th & 5th instars).': {
    hi: '3. आहार वितरण: रेशमकीट जीवन भर के कुल भोजन का ~87% भाग अंतिम अवस्था (चौथे व पांचवें चरण) में खाते हैं।',
    kn: '3. ಆಹಾರ ಹಂಚಿಕೆ: ರೇಷ್ಮೆಹುಳುಗಳು ಜೀವಿತಾವಧಿಯ ಒಟ್ಟು ಆಹಾರದ ~87% ರಷ್ಟನ್ನು 4 ಮತ್ತು 5ನೇ ಹಂತದಲ್ಲಿ ಸೇವಿಸುತ್ತವೆ.',
    mr: '3. खाद्य वितरण: रेशीम अळ्या संपूर्ण आयुष्यातील ~87% पाला चौथ्या व पाचव्या अवस्थेत खातात.'
  },
  '4. Risk of Underfeeding: Leaf shortages during the 5th instar cause erratic spinning, flacherie disease, and low cocoon shell ratio.': {
    hi: '4. कम आहार का जोखिम: 5वें चरण में पत्तियों की कमी से अनियमित कोकून निर्माण, फ्लेचरी रोग और कमजोर रेशम प्राप्त होता है।',
    kn: '4. ಆಹಾರ ಕೊರತೆಯ ಅಪಾಯ: 5ನೇ ಹಂತದಲ್ಲಿ ಎಲೆ ಕೊರತೆಯಾದರೆ ಫ್ಲಾಚರಿ ರೋಗ ಮತ್ತು ಕಳಪೆ ಗೂಡು ಕಟ್ಟುವಿಕೆ ಸಂಭವಿಸುತ್ತದೆ.',
    mr: '4. अपुऱ्या खाद्याचा धोका: 5 व्या अवस्थेत पाला कमी पडल्यास फ्लेचरी रोग होतो आणि कोशांचे प्रमाण घटते.'
  },
  'BENCHMARK COMPLIANCE: Recommendations use verified Central Silk Board (CSB) & CSRTI Mysuru package of practices.': {
    hi: 'मानक अनुपालन: ये सिफारिशें केंद्रीय रेशम बोर्ड (CSB) और CSRTI मैसूरु के सत्यापित मानकों पर आधारित हैं।',
    kn: 'ಮಾನದಂಡ ಪಾಲನೆ: ಶಿಫಾರಸುಗಳು ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಮತ್ತು CSRTI ಮೈಸೂರು ಪ್ರಮಾಣಿತ ಪದ್ಧತಿಗಳನ್ನು ಆಧರಿಸಿವೆ.',
    mr: 'मानक पालन: शिफारशी केंद्रीय रेशीम मंडळ (CSB) आणि CSRTI म्हैसूरच्या प्रमाणित पद्धतींवर आधारित आहेत.'
  },
  'Rearing Method Notice: Whole shoot rearing requires ~15-20% higher gross biomass (including stems) compared to individual plucked leaf rearing.': {
    hi: 'पालन विधि सूचना: टहनी (शूट) पालन में डंठलों सहित पत्ती होने के कारण अलग पत्ती तोड़ने की तुलना में ~15-20% अधिक वजन लगता है।',
    kn: 'ಸಾಕಣೆ ವಿಧಾನದ ಸೂಚನೆ: ಕಡ್ಡಿ ಸಾಕಣೆಯಲ್ಲಿ ಕಾಂಡಗಳೂ ಇರುವುದರಿಂದ ಬಿಡಿ ಎಲೆ ಸಾಕಣೆಗಿಂತ ~15-20% ಹೆಚ್ಚು ತೂಕ ಬೇಕಾಗುತ್ತದೆ.',
    mr: 'संगोपन पद्धत सूचना: फांदी संगोपनात देठांसह पाला असल्याने सुट्या पानांच्या तुलनेत ~15-20% जास्त वजन लागते.'
  },
  'On-farm leaf yield varies by mulberry variety (e.g., V1, G4, S36, Kanva-2), soil fertility, and irrigation frequency.': {
    hi: 'खेत में पत्ती उत्पादन शहतूत किस्म (जैसे V1, G4, S36, कण्व-2), मिट्टी की उर्वरता और सिंचाई पर निर्भर करता है।',
    kn: 'ತೋಟದ ಎಲೆ ಇಳುವರಿಯು ಹಿಪ್ಪುನೇರಳೆ ತಳಿ (V1, G4, S36, ಕಣ್ವ-2), ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಮತ್ತು ನೀರಾವರಿಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ.',
    mr: 'शेतातील पाला उत्पादन तुतीची जात (V1, G4, S36, कण्व-2), जमिनीचा पोत आणि पाण्यावर अवलंबून असते.'
  },
  'Leaf moisture content should be 70-75% for chawki and 65-70% for late age; dry leaves reduce larval intake and cocoon quality.': {
    hi: 'चावकी के लिए पत्तियों में 70-75% और बड़ी उम्र के लिए 65-70% नमी होनी चाहिए; सूखे पत्ते कोकून गुणवत्ता कम करते हैं।',
    kn: 'ಚಾಕಿ ಹಂತಕ್ಕೆ ಎಲೆಯಲ್ಲಿ 70-75% ಮತ್ತು ದೊಡ್ಡ ಹುಳುಗಳಿಗೆ 65-70% ತೇವಾಂಶವಿರಬೇಕು; ಒಣ ಎಲೆಗಳು ಗೂಡಿನ ಗುಣಮಟ್ಟ ಕುಗ್ಗಿಸುತ್ತವೆ.',
    mr: 'चावकीसाठी पाल्यात 70-75% आणि मोठ्या अळ्यांसाठी 65-70% ओलावा असावा; सुकलेल्या पाल्यामुळे कोशांचा दर्जा खालावतो.'
  },
  'Always confirm brushing schedules with your local Sericulture Extension Officer (SEO) or Chawki Rearing Center (CRC).': {
    hi: 'अंडे ब्रश करने का समय हमेशा अपने स्थानीय रेशम विस्तार अधिकारी (SEO) या चाकी पालन केंद्र (CRC) से सत्यापित करें।',
    kn: 'ಮೊಟ್ಟೆ ಸಾಕಣೆ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಯಾವಾಗಲೂ ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿ (SEO) ಅಥವಾ ಚಾಕಿ ಕೇಂದ್ರದೊಂದಿಗೆ (CRC) ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    mr: 'अंडी उबवण्याचे वेळापत्रक नेहमी स्थानिक रेशीम विस्तार अधिकारी (SEO) किंवा चावकी केंद्राकडून (CRC) निश्चित करा.'
  },

  // Yield Prediction Exact Strings
  'Trained Demonstration Model (Central Silk Board Synthetic Benchmark)': {
    hi: 'प्रशिक्षित प्रदर्शन मॉडल (केंद्रीय रेशम बोर्ड सिंथेटिक बेंचमार्क)',
    kn: 'ತರಬೇತಿ ಪಡೆದ ಮಾದರಿ (ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಸಿಂಥೆಟಿಕ್ ಬೆಂಚ್‌ಮಾರ್ಕ್)',
    mr: 'प्रशिक्षित प्रात्यक्षिक मॉडेल (केंद्रीय रेशीम मंडळ सिंथेटिक बेंचमार्क)'
  },
  'Random Forest Regressor (Benchmark Trained)': {
    hi: 'रैंडम फ़ॉरेस्ट रिग्रेसर (बेंचमार्क प्रशिक्षित)',
    kn: 'ರಾಂಡಮ್ ಫಾರೆಸ್ಟ್ ರಿಗ್ರೆಸರ್ (ಬೆಂಚ್‌ಮಾರ್ಕ್ ತರಬೇತಿ)',
    mr: 'रँडम फॉरेस्ट रिग्रेसर (बेंचमार्क प्रशिक्षित)'
  },
  'Trained on synthetic calibration data (80 records based on Central Silk Board parameters), NOT multi-season commercial farm records.': {
    hi: 'केंद्रीय रेशम बोर्ड मानकों पर आधारित 80 सिंथेटिक रिकॉर्ड्स पर प्रशिक्षित, न कि बहु-मौसमी वास्तविक फार्म डेटा पर।',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ನಿಯತಾಂಕಗಳ 80 ಸಿಂಥೆಟಿಕ್ ದಾಖಲೆಗಳ ಮೇಲೆ ತರಬೇತಿ ಪಡೆದಿದೆ, ನೈಜ ತೋಟದ ದಾಖಲೆಗಳ ಮೇಲಲ್ಲ.',
    mr: 'केंद्रीय रेशीम मंडळाच्या 80 सिंथेटिक नोंदींवर प्रशिक्षित, प्रत्यक्ष बहु-हंगामी शेताच्या नोंदींवर नाही.'
  },
  'Does not account for sudden disease outbreaks (Grasserie, Flacherie, Muscardine, Pebrine) or leaf nutritional deterioration.': {
    hi: 'इसमें अचानक होने वाले रोग प्रकोप (ग्रासरी, फ्लेचरी, मस्कार्डिन, पेब्रिन) या पत्ती पोषण ह्रास की गणना शामिल नहीं है।',
    kn: 'ಹಠಾತ್ ರೋಗದ ಹರಡುವಿಕೆ (ಗ್ರಾಸ್ಸೇರಿ, ಫ್ಲಾಚೇರಿ, ಮಸ್ಕಾರ್ಡಿನ್, ಪೆಬ್ರಿನ್) ಅಥವಾ ಎಲೆಯ ಪೌಷ್ಟಿಕಾಂಶ ನಷ್ಟವನ್ನು ಇದು ಲೆಕ್ಕಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.',
    mr: 'अचानक येणारे रोग (ग्रासरी, फ्लेचरी, मस्कार्डिन, पेब्रिन) किंवा पाल्याच्या पोषणमूल्यातील घसरण यात गृहीत धरलेली नाही.'
  },
  'Farmers should consult local Sericulture Extension Officers (SEO) before making procurement or sales commitments.': {
    hi: 'खरीद या बिक्री के निर्णय लेने से पहले किसानों को स्थानीय रेशम विस्तार अधिकारी (SEO) से परामर्श अवश्य लेना चाहिए।',
    kn: 'ಖರೀದಿ ಅಥವಾ ಮಾರಾಟದ ನಿರ್ಧಾರಗಳ ಮೊದಲು ರೈತರು ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಗಳನ್ನು (SEO) ಸಂಪರ್ಕಿಸಬೇಕು.',
    mr: 'खरेदी किंवा विक्रीचे निर्णय घेण्यापूर्वी शेतकऱ्यांनी स्थानिक रेशीम विस्तार अधिकाऱ्यांचा (SEO) सल्ला घ्यावा.'
  },

  // Decision Engine, History & Assistant Supporting Strings
  'Action Required': { hi: 'तत्काल कार्रवाई आवश्यक', kn: 'ತಕ್ಷಣದ ಕ್ರಮ ಅಗತ್ಯವಿದೆ', mr: 'तातडीची कारवाई आवश्यक' },
  'Caution': { hi: 'सावधानी आवश्यक', kn: 'ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ', mr: 'सावधगिरी आवश्यक' },
  'integrated_dashboard': { hi: 'एकीकृत डैशबोर्ड सत्र', kn: 'ಸಂಯೋಜಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಅವಧಿ', mr: 'एकात्मिक डॅशबोर्ड सत्र' },
  'leaf_diagnosis': { hi: 'पत्ती रोग निदान', kn: 'ಎಲೆ ರೋಗ ಪತ್ತೆ', mr: 'पाला रोग निदान' },
  'rearing_recommendation': { hi: 'पालन मार्गदर्शन', kn: 'ಸಾಕಣೆ ಶಿಫಾರಸು', mr: 'संगोपन शिफारस' },
  'yield_estimate': { hi: 'उपज अनुमान', kn: 'ಇಳುವರಿ ಅಂದಾಜು', mr: 'उत्पादन अंदाज' },
  'Balanced': { hi: 'संतुलित', kn: 'ಸಮತೋಲಿತ', mr: 'संतुलित' },
  'Re-photograph mulberry leaf in bright, indirect daylight; current image is inconclusive.': {
    hi: 'तेज, अप्रत्यक्ष दिन के उजाले में शहतूत के पत्ते की दोबारा फोटो लें; वर्तमान छवि अस्पष्ट है।',
    kn: 'ಸ್ಪಷ್ಟವಾದ ಹಗಲು ಬೆಳಕಿನಲ್ಲಿ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಮರು-ತೆಗೆಯಿರಿ; ಪ್ರಸ್ತುತ ಚಿತ್ರ ಅಸ್ಪಷ್ಟವಾಗಿದೆ.',
    mr: 'स्वच्छ दिवसाच्या प्रकाशात तुतीच्या पानाचा पुन्हा फोटो घ्या; सध्याचा फोटो अस्पष्ट आहे.'
  },
  'Do NOT feed ambiguous leaf batches to chawki worms until pathology is confirmed.': {
    hi: 'रोग की पुष्टि होने तक संदिग्ध पत्तियों को चावकी कीड़ों को बिल्कुल न खिलाएं।',
    kn: 'ರೋಗ ದೃಢಪಡುವವರೆಗೆ ಅನುಮಾನಾಸ್ಪದ ಎಲೆಗಳನ್ನು ಚಾಕಿ ಹುಳುಗಳಿಗೆ ತಿನ್ನಿಸಬೇಡಿ.',
    mr: 'रोगाची खात्री होईपर्यंत संशयास्पद पाला चावकी अळ्यांना खाऊ घालू नका.'
  },
  'Leaf Analysis -> Rearing Safety': { hi: 'पत्ती विश्लेषण -> पालन सुरक्षा', kn: 'ಎಲೆ ವಿಶ್ಲೇಷಣೆ -> ಸಾಕಣೆ ಸುರಕ್ಷತೆ', mr: 'पाला विश्लेषण -> संगोपन सुरक्षा' },
  'Precautionary feeding hold on scanned mulberry plot': {
    hi: 'जांचे गए शहतूत भूखंड के पत्तों को खिलाने पर एहतियाती रोक',
    kn: 'ಪರೀಕ್ಷಿಸಿದ ತೋಟದ ಎಲೆಗಳನ್ನು ತಿನ್ನಿಸುವುದನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ತಡೆಹಿಡಿಯಲಾಗಿದೆ',
    mr: 'तपासलेल्या तुतीच्या बागेतील पाला देण्यास खबरदारीचा तात्पुरता मज्जाव'
  },
  'Feeding diseased leaves containing fungal toxins or viral polyhedra causes silkworm flacherie. Awaiting clear confirmation.': {
    hi: 'फफूंद विषाक्त पदार्थ या वायरल कणों वाले रोगग्रस्त पत्ते खिलाने से फ्लेचरी रोग होता है। स्पष्ट पुष्टि की प्रतीक्षा है।',
    kn: 'ಶಿಲೀಂಧ್ರ ಅಥವಾ ವೈರಸ್ ಯುಕ್ತ ಎಲೆಗಳನ್ನು ತಿನ್ನಿಸುವುದರಿಂದ ಫ್ಲಾಚರಿ ರೋಗ ಬರುತ್ತದೆ. ಸ್ಪಷ್ಟ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ.',
    mr: 'बुरशीचे विष किंवा विषाणू असलेली पाने खाऊ घातल्याने फ्लेचरी रोग होतो. स्पष्ट खात्रीची प्रतीक्षा आहे.'
  },
  'Foliar Health: Mulberry leaf displays healthy chlorophyll reflectance; safe for silkworms.': {
    hi: 'पत्ती स्वास्थ्य: शहतूत के पत्ते में स्वस्थ क्लोरोफिल परावर्तन है; रेशमकीटों के लिए सुरक्षित।',
    kn: 'ಎಲೆಯ ಆರೋಗ್ಯ: ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯು ಆರೋಗ್ಯಕರ ಕ್ಲೋರೊಫಿಲ್ ಹೊಂದಿದೆ; ರೇಷ್ಮೆಹುಳುಗಳಿಗೆ ಸುರಕ್ಷಿತ.',
    mr: 'पानांचे आरोग्य: तुतीच्या पानात निरोगी हरितद्रव्य आढळले; रेशीम कीटकांसाठी सुरक्षित.'
  },
  'Maintain standard feeding schedule: 3 feeds daily for shoot rearing, 4 for tray rearing.': {
    hi: 'मानक आहार समय-सारणी बनाए रखें: शाखा पालन में प्रतिदिन 3 बार, ट्रे पालन में 4 बार।',
    kn: 'ನಿಯಮಿತ ಆಹಾರ ವೇಳಾಪಟ್ಟಿ ಪಾಲಿಸಿ: ಕಡ್ಡಿ ಸಾಕಣೆಗೆ ದಿನಕ್ಕೆ 3 ಬಾರಿ, ತಟ್ಟೆ ಸಾಕಣೆಗೆ 4 ಬಾರಿ.',
    mr: 'नियमित आहार वेळापत्रक पाळा: फांदी संगोपनासाठी दिवसातून 3 वेळा, ट्रेसाठी 4 वेळा.'
  },
  'Disinfect rearing house with 2.5% bleaching powder in 0.3% slaked lime before brushing.': {
    hi: 'ब्रश करने से पहले पालन कक्ष को 0.3% बुझे चूने में 2.5% ब्लीचिंग पाउडर से कीटाणुरहित करें।',
    kn: 'ಮೊಟ್ಟೆ ಸಾಕಣೆಗೆ ಮುನ್ನ ಕೋಣೆಯನ್ನು 2.5% ಬ್ಲೀಚಿಂಗ್ ಪೌಡರ್ ಮತ್ತು 0.3% ಸುಣ್ಣದ ದ್ರಾವಣದಿಂದ ಶುದ್ಧೀಕರಿಸಿ.',
    mr: 'अंडी उबवण्यापूर्वी संगोपन गृह 0.3% चुन्यामध्ये 2.5% ब्लीचिंग पावडरने निर्जंतुक करा.'
  },
  'Dust bed disinfectant (Vijetha or Ankush @ 3-4g/sq ft) after each larval molt.': {
    hi: 'प्रत्येक मोल्टिंग के बाद बेड कीटाणुनाशक (विजेता या अंकुश @ 3-4 ग्राम/वर्ग फुट) छिड़कें।',
    kn: 'ಪ್ರತಿ ಪೊರೆ ಕಳಚುವಿಕೆಯ ನಂತರ ವಿಜೇತಾ ಅಥವಾ ಅಂಕುಶ್ ಪುಡಿಯನ್ನು (3-4 ಗ್ರಾಂ/ಚ.ಅಡಿ) ಸಿಂಪಡಿಸಿ.',
    mr: 'प्रत्येक कात टाकल्यानंतर विजेता किंवा अंकुश पावडर (3-4 ग्रॅम/चौ.फूट) धुरळा.'
  },
  'Comparison complete; record parameters inspected.': {
    hi: 'तुलना पूर्ण हुई; रिकॉर्ड मापदंडों की जांच की गई।',
    kn: 'ಹೋಲಿಕೆ ಪೂರ್ಣಗೊಂಡಿದೆ; ದಾಖಲೆ ಮಾನದಂಡಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ.',
    mr: 'तुलना पूर्ण झाली; नोंद मापदंडांची तपासणी केली गेली.'
  },
  // Assistant categories & default citations
  'Mulberry Pathology & Nutrition': { hi: 'शहतूत रोग एवं पोषण', kn: 'ಹಿಪ್ಪುನೇರಳೆ ರೋಗ ಮತ್ತು ಪೋಷಣೆ', mr: 'तुती रोग व पोषण' },
  'Rearing Capacity & Planning': { hi: 'पालन क्षमता एवं योजना', kn: 'ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಯೋಜನೆ', mr: 'संगोपन क्षमता व नियोजन' },
  'Silkworm Rearing Practices': { hi: 'रेशमकीट पालन पद्धतियाँ', kn: 'ರೇಷ್ಮೆಹುಳು ಸಾಕಣೆ ಪದ್ಧತಿಗಳು', mr: 'रेशीम कीटक संगोपन पद्धती' },
  'Silkworm Pathology & Health': { hi: 'रेशमकीट रोग एवं स्वास्थ्य', kn: 'ರೇಷ್ಮೆಹುಳು ರೋಗ ಮತ್ತು ಆರೋಗ್ಯ', mr: 'रेशीम कीटक रोग व आरोग्य' },
  'Cocoon Quality & Post-Cocoon Processing': { hi: 'कोकून गुणवत्ता एवं प्रसंस्करण', kn: 'ಗೂಡು ಗುಣಮಟ್ಟ ಮತ್ತು ಸಂಸ್ಕರಣೆ', mr: 'कोष गुणवत्ता व प्रक्रिया' },
  'Insect Pests & Vector Symptoms': { hi: 'कीट प्रकोप एवं लक्षण', kn: 'ಕೀಟ ಬಾಧೆ ಮತ್ತು ಲಕ್ಷಣಗಳು', mr: 'कीड प्रादुर्भाव व लक्षणे' },
  'Mulberry Pathology': { hi: 'शहतूत रोग विज्ञान', kn: 'ಹಿಪ್ಪುನೇರಳೆ ರೋಗಶಾಸ್ತ್ರ', mr: 'तुती रोगशास्त्र' },
  'Microclimate & Environmental Management': { hi: 'सूक्ष्म-जलवायु एवं पर्यावरण प्रबंधन', kn: 'ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ನಿರ್ವಹಣೆ', mr: 'सूक्ष्म हवामान व पर्यावरण व्यवस्थापन' },
  'Disease Management & Hygiene': { hi: 'रोग प्रबंधन एवं स्वच्छता', kn: 'ರೋಗ ನಿರ್ವಹಣೆ ಮತ್ತು ಸ್ವಚ್ಛತೆ', mr: 'रोग व्यवस्थापन व स्वच्छता' },
  'General Sericulture': { hi: 'सामान्य रेशमकीट पालन', kn: 'ಸಾಮಾನ್ಯ ರೇಷ್ಮೆ ಕೃಷಿ', mr: 'सामान्य रेशीम शेती' },
  'Central Silk Board (CSB) & CSRTI Mysuru Technical Bulletins': {
    hi: 'केंद्रीय रेशम बोर्ड (CSB) एवं CSRTI मैसूरु तकनीकी बुलेटिन',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಮತ್ತು CSRTI ಮೈಸೂರು ತಾಂತ್ರಿಕ ಬುಲೆಟಿನ್‌ಗಳು',
    mr: 'केंद्रीय रेशीम मंडळ (CSB) आणि CSRTI म्हैसूर तांत्रिक बुलेटिन'
  },
  'If larvae exhibit swelling, foul odor, or melting (Grasserie/Flacherie), urgent quarantine and SEO consultation is required.': {
    hi: 'यदि कीड़ों में सूजन, दुर्गंध या गलने (ग्रासरी/फ्लेचरी) के लक्षण दिखें, तो तत्काल अलगाव और रेशम विस्तार अधिकारी (SEO) से परामर्श आवश्यक है।',
    kn: 'ಹುಳುಗಳಲ್ಲಿ ಊತ, ದುರ್ವಾಸನೆ ಅಥವಾ ಕರಗುವಿಕೆ (ಗ್ರಾಸ್ಸೇರಿ/ಫ್ಲಾಚೇರಿ) ಕಂಡುಬಂದರೆ ತಕ್ಷಣ ಪ್ರತ್ಯೇಕಿಸಿ ಮತ್ತು SEO ಸಲಹೆ ಪಡೆಯಿರಿ.',
    mr: 'अळ्यांमध्ये सूज, दुर्गंधी किंवा वितळणे (ग्रासरी/फ्लेचरी) दिसल्यास त्वरित विलगीकरण आणि SEO सल्ला आवश्यक आहे.'
  },
  'Severe mealybug infestations spread rapidly across adjacent farms; notify your local SEO for community biocontrol release.': {
    hi: 'मिलीबग का गंभीर प्रकोप आसपास के खेतों में तेजी से फैलता है; सामुदायिक जैविक नियंत्रण के लिए अपने स्थानीय SEO को सूचित करें।',
    kn: 'ತೀವ್ರ ಹಿಟ್ಟುತಿಗಣೆ ಬಾಧೆ ಅಕ್ಕಪಕ್ಕದ ತೋಟಗಳಿಗೆ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ; ಜೈವಿಕ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ನಿಮ್ಮ ಸ್ಥಳೀಯ SEO ಗೆ ತಿಳಿಸಿ.',
    mr: 'पिठ्या ढेकणाचा तीव्र प्रादुर्भाव शेजारच्या शेतांत वेगाने पसरतो; सामूहिक जैविक नियंत्रणासाठी स्थानिक SEO ला कळवा.'
  },
  // Assistant Fallbacks & Sources (for running backend compatibility)
  'General Sericulture Guidance': {
    hi: 'सामान्य रेशमकीट पालन मार्गदर्शन',
    kn: 'ಸಾಮಾನ್ಯ ರೇಷ್ಮೆ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ',
    mr: 'सामान्य रेशीम शेती मार्गदर्शन'
  },
  'SILKMITRA AI strictly restricts agricultural guidance to verified Central Silk Board and CSRTI Mysuru literature to prevent misleading recommendations.': {
    hi: 'भ्रामक सलाह से बचने के लिए सिल्कमित्र AI केवल केंद्रीय रेशम बोर्ड और CSRTI मैसूरु के सत्यापित साहित्य तक ही कृषि मार्गदर्शन सीमित रखता है।',
    kn: 'ತಪ್ಪು ಮಾಹಿತಿ ತಡೆಯಲು ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಕೇವಲ ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಮತ್ತು CSRTI ಮೈಸೂರು ಪ್ರಮಾಣಿತ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ.',
    mr: 'चुकीचा सल्ला टाळण्यासाठी सिल्कमित्र AI केवळ केंद्रीय रेशीम मंडळ आणि CSRTI म्हैसूरच्या प्रमाणित साहित्यानुसारच मार्गदर्शन करते.'
  },
  'Rephrase your question focusing on specific symptoms, rearing instars, or climate conditions.': {
    hi: 'कृपया विशिष्ट लक्षणों, पालन चरणों या जलवायु स्थितियों के बारे में अपना प्रश्न पुनः पूछें।',
    kn: 'ದಯವಿಟ್ಟು ನಿರ್ದಿಷ್ಟ ರೋಗಲಕ್ಷಣಗಳು, ಸಾಕಣೆ ಹಂತಗಳು ಅಥವಾ ಹವಾಮಾನದ ಕುರಿತು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿ.',
    mr: 'कृपया विशिष्ट लक्षणे, संगोपनाची अवस्था किंवा हवामानावर लक्ष केंद्रित करून आपला प्रश्न पुन्हा विचारा.'
  },
  'Consult your nearest Sericulture Extension Officer (SEO) or Krishi Vigyan Kendra (KVK) for unlisted topics.': {
    hi: 'अन्य विषयों के लिए अपने नजदीकी रेशम विस्तार अधिकारी (SEO) या कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',
    kn: 'ಇತರ ವಿಷಯಗಳಿಗಾಗಿ ನಿಮ್ಮ ಹತ್ತಿರದ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿ (SEO) ಅಥವಾ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು (KVK) ಸಂಪರ್ಕಿಸಿ.',
    mr: 'इतर विषयांसाठी आपल्या जवळच्या रेशीम विस्तार अधिकाऱ्याशी (SEO) किंवा कृषी विज्ञान केंद्राशी (KVK) संपर्क साधा.'
  },
  'Unverified inquiry topic requires human agronomic expert advice.': {
    hi: 'असत्यापित विषय के लिए कृषि विशेषज्ञ की सलाह आवश्यक है।',
    kn: 'ಈ ವಿಷಯಕ್ಕೆ ಕೃಷಿ ತಜ್ಞರ ನೇರ ಸಲಹೆಯ ಅಗತ್ಯವಿದೆ.',
    mr: 'अप्रमाणित विषयासाठी कृषी तज्ञांचा सल्ला आवश्यक आहे.'
  },
  'Central Silk Board (CSB) Handbook of Sericulture Technologies (2014), Nutrient Deficiency Management': {
    hi: 'केंद्रीय रेशम बोर्ड (CSB) रेशमकीट प्रौद्योगिकी पुस्तिका (2014), पोषक तत्व प्रबंधन',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ರೇಷ್ಮೆ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನ ಕೈಪಿಡಿ (2014), ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ',
    mr: 'केंद्रीय रेशीम मंडळ (CSB) रेशीम तंत्रज्ञान पुस्तिका (2014), अन्नद्रव्य व्यवस्थापन'
  },
  'CSRTI Mysuru Technical Bulletin No. 12: Shoot Rearing Technology for Improved Silkworm Hybrids (2019)': {
    hi: 'CSRTI मैसूरु तकनीकी बुलेटिन संख्या 12: उन्नत संकरों के लिए शाखा पालन तकनीक (2019)',
    kn: 'CSRTI ಮೈಸೂರು ತಾಂತ್ರಿಕ ಬುಲೆಟಿನ್ 12: ಸುಧಾರಿತ ತಳಿಗಳಿಗೆ ಕಡ್ಡಿ ಸಾಕಣೆ ತಂತ್ರಜ್ಞಾನ (2019)',
    mr: 'CSRTI म्हैसूर तांत्रिक बुलेटिन क्र. 12: सुधारित संकरांसाठी फांदी संगोपन तंत्रज्ञान (2019)'
  },
  'Central Silk Board Standard Operating Procedure for Commercial Chawki Centers (2022)': {
    hi: 'केंद्रीय रेशम बोर्ड व्यावसायिक चावकी केंद्र मानक संचालन प्रक्रिया (2022)',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ವಾಣಿಜ್ಯ ಚಾಕಿ ಕೇಂದ್ರಗಳ ಕಾರ್ಯವಿಧಾನ (2022)',
    mr: 'केंद्रीय रेशीम मंडळ व्यावसायिक चावकी केंद्र मानक कार्यप्रणाली (2022)'
  },
  'CSRTI Mysuru Bulletin on Silkworm Disease Management and Hygiene (2021)': {
    hi: 'CSRTI मैसूरु रेशमकीट रोग प्रबंधन एवं स्वच्छता बुलेटिन (2021)',
    kn: 'CSRTI ಮೈಸೂರು ರೇಷ್ಮೆಹುಳು ರೋಗ ನಿರ್ವಹಣೆ ಮತ್ತು ಸ್ವಚ್ಛತೆ ಬುಲೆಟಿನ್ (2021)',
    mr: 'CSRTI म्हैसूर रेशीम कीटक रोग व्यवस्थापन आणि स्वच्छता बुलेटिन (2021)'
  },
  'Central Silk Board Post-Cocoon Technology Handbook (2020)': {
    hi: 'केंद्रीय रेशम बोर्ड कोकून-पश्चात प्रौद्योगिकी पुस्तिका (2020)',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಗೂಡು-ನಂತರದ ತಂತ್ರಜ್ಞಾನ ಕೈಪಿಡಿ (2020)',
    mr: 'केंद्रीय रेशीम मंडळ कोष-पश्चात तंत्रज्ञान पुस्तिका (2020)'
  },
  'Central Silk Board Technical Advisory Note: Management of Tukra Mealybug in Mulberry (2021)': {
    hi: 'केंद्रीय रेशम बोर्ड तकनीकी सलाह: शहतूत में टुकड़ा मिलीबग प्रबंधन (2021)',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ತಾಂತ್ರಿಕ ಸಲಹೆ: ಹಿಪ್ಪುನೇರಳೆಯಲ್ಲಿ ತುಕ್ರಾ ಹಿಟ್ಟುತಿಗಣೆ ನಿರ್ವಹಣೆ (2021)',
    mr: 'केंद्रीय रेशीम मंडळ तांत्रिक सल्ला: तुतीवरील तुकडा पिठ्या ढेकूण व्यवस्थापन (2021)'
  },
  'Central Silk Board (CSB) Pamphlet No. 42: Foliar Diseases of Mulberry and their Management': {
    hi: 'केंद्रीय रेशम बोर्ड (CSB) पुस्तिका संख्या 42: शहतूत के पत्तों के रोग और प्रबंधन',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಕಿರುಹೊತ್ತಿಗೆ 42: ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ರೋಗಗಳು ಮತ್ತು ನಿರ್ವಹಣೆ',
    mr: 'केंद्रीय रेशीम मंडळ (CSB) पुस्तिका क्र. 42: तुतीच्या पानांवरील रोग व व्यवस्थापन'
  },
  'Central Silk Board Guidelines for Microclimate Regulation in Tropical Rearing Houses (2021)': {
    hi: 'उष्णकटिबंधीय पालन कक्षों में सूक्ष्म-जलवायु नियंत्रण हेतु CSB दिशानिर्देश (2021)',
    kn: 'ಉಷ್ಣವಲಯದ ಸಾಕಣೆ ಗೃಹಗಳಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ CSB ಮಾರ್ಗಸೂಚಿ (2021)',
    mr: 'उष्णकटिबंधीय संगोपन गृहांमध्ये सूक्ष्म हवामान नियंत्रणासाठी CSB मार्गदर्शक तत्त्वे (2021)'
  },
  'Central Silk Board (CSB) Sericulture Extension Library': {
    hi: 'केंद्रीय रेशम बोर्ड (CSB) रेशमकीट विस्तार पुस्तकालय',
    kn: 'ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ರೇಷ್ಮೆ ವಿಸ್ತರಣಾ ಗ್ರಂಥಾಲಯ',
    mr: 'केंद्रीय रेशीम मंडळ (CSB) रेशीम विस्तार ग्रंथालय'
  }
};

/**
 * Localizes a single string using exact matching or parameterized regex matching
 */
export function localizeBackendText(text, lang) {
  if (!text || typeof text !== 'string') return text;
  if (!lang || lang === 'en') return text;

  const trimmed = text.trim();

  // 1. Check exact match
  if (EXACT_MAPPINGS[trimmed] && EXACT_MAPPINGS[trimmed][lang]) {
    return EXACT_MAPPINGS[trimmed][lang];
  }

  // 2. Weather condition (case-insensitive)
  const lowerCondition = trimmed.toLowerCase();
  if (WEATHER_CONDITIONS[lowerCondition] && WEATHER_CONDITIONS[lowerCondition][lang]) {
    return WEATHER_CONDITIONS[lowerCondition][lang];
  }

  // 3. Compound string handling (e.g. "; " joined notes)
  if (trimmed.includes('; ')) {
    const parts = trimmed.split('; ');
    return parts.map((p) => localizeBackendText(p, lang)).join('; ');
  }

  // 4. Dynamic Regex Matches with number preservation:

  // Observation: High chlorophyll green surface coverage (X%)
  let m = trimmed.match(/High chlorophyll green surface coverage \((\d+(?:\.\d+)?%)\)\. The sample predominantly reflects healthy vegetative wavelengths\./i);
  if (m) {
    const pct = m[1];
    if (lang === 'hi') return `उच्च क्लोरोफिल हरा कवरेज (${pct})। पत्ती में स्वस्थ वानस्पतिक तरंगदैर्ध्य की प्रधानता है।`;
    if (lang === 'kn') return `ಹೆಚ್ಚಿನ ಕ್ಲೋರೊಫಿಲ್ ಹಸಿರು ವಿಸ್ತೀರ್ಣ (${pct}). ಎಲೆಯು ಆರೋಗ್ಯಕರ ಹಸಿರು ವರ್ಣವನ್ನು ಪ್ರತಿಬಿಂಬಿಸುತ್ತದೆ.`;
    if (lang === 'mr') return `उत्तम क्लोरोफिल हिरवे कव्हरेज (${pct}). पानामध्ये निरोगी वनस्पती लहरींचे प्रमाण उत्तम आहे.`;
  }

  // Observation: Moderate green surface coverage (X%). Substantial presence of non-green hues (Y%) detected.
  m = trimmed.match(/Moderate green surface coverage \((\d+(?:\.\d+)?%)\)\. Substantial presence of non-green hues \((\d+(?:\.\d+)?%)\) detected\./i);
  if (m) {
    const [_, gPct, ngPct] = m;
    if (lang === 'hi') return `मध्यम हरा कवरेज (${gPct})। पत्ती में गैर-हरे रंग (${ngPct}) की उल्लेखनीय उपस्थिति दर्ज की गई।`;
    if (lang === 'kn') return `ಮಧ್ಯಮ ಹಸಿರು ವಿಸ್ತೀರ್ಣ (${gPct}). ಎಲೆಯಲ್ಲಿ ಇತರ ಬಣ್ಣಗಳ ಅಂಶ (${ngPct}) ಗಮನಾರ್ಹವಾಗಿದೆ.`;
    if (lang === 'mr') return `मध्यम हिरवे कव्हरेज (${gPct}). पानावर इतर छटांचे प्रमाण (${ngPct}) आढळून आले.`;
  }

  // Observation: Low green coverage (X%). Strong presence of yellow, brown, or background pixels (Y%).
  m = trimmed.match(/Low green coverage \((\d+(?:\.\d+)?%)\)\. Strong presence of yellow, brown, or background pixels \((\d+(?:\.\d+)?%)\)\./i);
  if (m) {
    const [_, gPct, ngPct] = m;
    if (lang === 'hi') return `कम हरा कवरेज (${gPct})। पत्ती में पीले, भूरे या पृष्ठभूमि पिक्सल (${ngPct}) की अधिकता है।`;
    if (lang === 'kn') return `ಕಡಿಮೆ ಹಸಿರು ವಿಸ್ತೀರ್ಣ (${gPct}). ಹಳದಿ, ಕಂದು ಅಥವಾ ಹಿನ್ನೆಲೆಯ ಅಂಶ (${ngPct}) ಹೆಚ್ಚಾಗಿದೆ.`;
    if (lang === 'mr') return `कमी हिरवे कव्हरेज (${gPct}). पिवळे, तपकिरी किंवा इतर भाग (${ngPct}) अधिक आहे.`;
  }

  // Observation: Average color balance
  m = trimmed.match(/Average color balance: R=(\d+(?:\.\d+)?), G=(\d+(?:\.\d+)?), B=(\d+(?:\.\d+)?) with HSV Hue center at (\d+(?:\.\d+)?)[°度]?\./i);
  if (m) {
    const [_, r, g, b, h] = m;
    if (lang === 'hi') return `औसत वर्ण संतुलन: R=${r}, G=${g}, B=${b} तथा HSV रंग कोण ${h}° पर केंद्रित।`;
    if (lang === 'kn') return `ಸರಾಸರಿ ಬಣ್ಣ ಸಮತೋಲನ: R=${r}, G=${g}, B=${b} ಮತ್ತು HSV ಬಣ್ಣದ ಕೋನ ${h}°.`;
    if (lang === 'mr') return `सरासरी रंग संतुलन: R=${r}, G=${g}, B=${b} आणि HSV रंग केंद्र ${h}° वर.`;
  }

  // Temperature evaluations from climate_service.py:
  // 1. optimal rearing range (23°C - 28°C)
  m = trimmed.match(/([\d.]+)°C is within the optimal rearing range \(23°C - 28°C\)\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C रेशमकीट पालन के लिए आदर्श सीमा (23°C - 28°C) के भीतर है।`;
    if (lang === 'kn') return `${temp}°C ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆಯ ಸೂಕ್ತ ಮಿತಿಯಲ್ಲಿದೆ (23°C - 28°C).`;
    if (lang === 'mr') return `${temp}°C रेशीम कीटक संगोपनासाठी आदर्श मर्यादेत (23°C - 28°C) आहे.`;
  }

  // 2. slightly cool
  m = trimmed.match(/([\d.]+)°C is slightly cool\. Silkworm feeding activity may slow\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C थोड़ा ठंडा है। रेशमकीटों की भोजन गतिविधि धीमी हो सकती है।`;
    if (lang === 'kn') return `${temp}°C ಸ್ವಲ್ಪ ತಂಪಾಗಿದೆ. ರೇಷ್ಮೆ ಹುಳುಗಳ ಆಹಾರ ಸೇವನೆ ನಿಧಾನವಾಗಬಹುದು.`;
    if (lang === 'mr') return `${temp}°C थोडे थंड आहे. अळ्यांचा पाला खाण्याचा वेग मंदावू शकतो.`;
  }

  // 3. significantly below optimal threshold
  m = trimmed.match(/([\d.]+)°C is significantly below optimal threshold\. Larval growth will be retarded\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C आदर्श सीमा से काफी कम है। रेशमकीटों की वृद्धि रुक सकती है।`;
    if (lang === 'kn') return `${temp}°C ಸಾಮಾನ್ಯಕ್ಕಿಂತ ತೀರಾ ಕಡಿಮೆಯಿದೆ. ಹುಳುಗಳ ಬೆಳವಣಿಗೆ ಕುಂಠಿತಗೊಳ್ಳಬಹುದು.`;
    if (lang === 'mr') return `${temp}°C आदर्श मर्यादेपेक्षा खूपच कमी आहे. अळ्यांची वाढ खुंटू शकते.`;
  }

  // 4. elevated
  m = trimmed.match(/([\d.]+)°C is elevated\. Thermal stress may begin to affect late-age larvae\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C अधिक है। बड़े कीड़ों पर गर्मी का तनाव पड़ सकता है।`;
    if (lang === 'kn') return `${temp}°C ಹೆಚ್ಚಾಗಿದೆ. ದೊಡ್ಡ ಹುಳುಗಳ ಮೇಲೆ ಉಷ್ಣತೆಯ ಒತ್ತಡ ಉಂಟಾಗಬಹುದು.`;
    if (lang === 'mr') return `${temp}°C जास्त आहे. मोठ्या अळ्यांवर उष्णतेचा ताण येऊ शकतो.`;
  }

  // 5. critical threshold
  m = trimmed.match(/([\d.]+)°C exceeds critical threshold \(31°C\+\)\. High risk of flacherie \/ grasserie diseases\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C संकट सीमा (31°C+) से अधिक है। फ्लेचरी व ग्रासरी रोगों का अत्यधिक जोखिम है।`;
    if (lang === 'kn') return `${temp}°C ಗಂಭೀರ ಮಿತಿಯನ್ನು (31°C+) ಮೀರಿದೆ. ಫ್ಲಾಚರಿ ಮತ್ತು ಗ್ರಾಸರಿ ರೋಗಗಳ ಹೆಚ್ಚಿನ ಅಪಾಯವಿದೆ.`;
    if (lang === 'mr') return `${temp}°C धोकादायक मर्यादेपेक्षा (31°C+) जास्त आहे. फ्लेचरी व ग्रासरी रोगांची मोठी भीती आहे.`;
  }

  // Humidity evaluations from climate_service.py:
  // 1. ideal humidity
  m = trimmed.match(/([\d.]+)% RH is ideal for silkworm rearing \(preserves leaf moisture and supports healthy molting\)\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH रेशमकीट पालन हेतु आदर्श है (पत्तियों की ताजगी व मोल्टिंग में सहायक)।`;
    if (lang === 'kn') return `${hum}% RH ರೇಷ್ಮೆ ಸಾಕಣೆಗೆ ಸೂಕ್ತವಾಗಿದೆ (ಎಲೆಯ ತೇವಾಂಶ ಉಳಿಸಿ, ಪೊರೆ ಕಳಚಲು ಸಹಕಾರಿ).`;
    if (lang === 'mr') return `${hum}% RH रेशीम संगोपनासाठी आदर्श आहे (पानांमधील ओलावा टिकून राहतो व कात टाकण्यास मदत होते).`;
  }

  // 2. too dry
  m = trimmed.match(/([\d.]+)% RH is too dry\. Mulberry leaves will wither and dry out within 1-2 hours\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH बहुत सूखा है। शहतूत के पत्ते 1-2 घंटे में सूखकर मुरझा जाएंगे।`;
    if (lang === 'kn') return `${hum}% RH ತೀರಾ ಒಣಗಿದೆ. ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು 1-2 ಗಂಟೆಗಳಲ್ಲಿ ಒಣಗಿ ಬಾಡುತ್ತವೆ.`;
    if (lang === 'mr') return `${hum}% RH अतिशय कोरडे आहे. तुतीची पाने 1-2 तासांत कोमेजून सुकतील.`;
  }

  // 3. marginally dry
  m = trimmed.match(/([\d.]+)% RH is marginally dry for chawki \(young age\) rearing, though acceptable for 5th instar\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH चाकी (छोटे कीड़ों) के लिए कुछ सूखा है, हालांकि 5वें चरण के लिए स्वीकार्य है।`;
    if (lang === 'kn') return `${hum}% RH ಚಾಕಿ ಸಾಕಣೆಗೆ ಕೊಂಚ ಒಣಗಿದೆ, ಆದರೆ 5ನೇ ಹಂತದ ಹುಳುಗಳಿಗೆ ಸರಿಹೊಂದುತ್ತದೆ.`;
    if (lang === 'mr') return `${hum}% RH चाकी अळ्यांसाठी थोडे कोरडे आहे, तरीही 5 व्या टप्प्यासाठी चालू शकते.`;
  }

  // 4. excessively high
  m = trimmed.match(/([\d.]+)% RH is excessively high \(>85%\)\. Damp beds encourage pathogenic fungal and bacterial proliferation\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH अत्यधिक अधिक है (>85%)। नम ट्रे में फफूंद व जीवाणु जनित रोगों का फैलाव होता है।`;
    if (lang === 'kn') return `${hum}% RH ಅತಿಯಾಗಿ ಹೆಚ್ಚಾಗಿದೆ (>85%). ಒದ್ದೆ ಟ್ರೇಗಳಲ್ಲಿ ಶಿಲೀಂಧ್ರ ಹಾಗೂ ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗಗಳು ಹರಡುತ್ತವೆ.`;
    if (lang === 'mr') return `${hum}% RH खूपच जास्त आहे (>85%)। दमट ट्रेमध्ये बुरशी व जिवाणूजन्य रोगांचा प्रादुर्भाव वाढतो.`;
  }

  // Why Step: Leaf Biomass
  m = trimmed.match(/Leaf Biomass: With (\d+(?:\.\d+)?) kg of fresh mulberry leaves, and a standard feed requirement of ([\d.]+) kg per DFL across 5 instars, leaf allowance supports up to (\d+) DFLs\./i);
  if (m) {
    const [_, leafKg, reqKg, dfls] = m;
    if (lang === 'hi') return `पत्ती बायोमास: ${leafKg} किलो ताज़ा शहतूत पत्तियों और 5 चरणों में प्रति DFL ${reqKg} किलो की मानक आवश्यकता के आधार पर, यह पत्ती ${dfls} DFLs तक पालन का समर्थन करती है।`;
    if (lang === 'kn') return `ಎಲೆಯ ಪ್ರಮಾಣ: ${leafKg} ಕೆಜಿ ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಮತ್ತು 5 ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿ ಡಿಎಫ್‌ಎಲ್‌ಗೆ ${reqKg} ಕೆಜಿ ಅಗತ್ಯವಿರುವುದರಿಂದ, ಈ ಎಲೆಯು ${dfls} DFLs ಸಾಕಣೆಗೆ ಸಾಕಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `पाला बायोमास: ${leafKg} किलो ताज्या पाल्यासह आणि 5 टप्प्यांत प्रति DFL ${reqKg} किलोच्या गरजेनुसार, हा पाला ${dfls} DFLs संगोपनास पुरेसा आहे.`;
  }

  // Why Step: Bed Space specified
  m = trimmed.match(/Bed Space: With (\d+(?:\.\d+)?) sq ft of rearing tray floor space, and ([\d.]+) sq ft required per DFL in late age \(5th instar\), your tray capacity supports up to (\d+) DFLs\./i);
  if (m) {
    const [_, space, reqSpace, dfls] = m;
    if (lang === 'hi') return `ट्रे क्षेत्रफल: ${space} वर्ग फुट ट्रे स्थान और 5वें चरण में प्रति DFL ${reqSpace} वर्ग फुट की आवश्यकता के अनुसार, ट्रे क्षमता ${dfls} DFLs का समर्थन करती है।`;
    if (lang === 'kn') return `ಸಾಕಣೆ ಜಾಗ: ${space} ಚದರ ಅಡಿ ಟ್ರೇ ವಿಸ್ತೀರ್ಣ ಮತ್ತು 5ನೇ ಹಂತದಲ್ಲಿ ಪ್ರತಿ ಡಿಎಫ್‌ಎಲ್‌ಗೆ ${reqSpace} ಚದರ ಅಡಿ ಅಗತ್ಯವಿರುವುದರಿಂದ, ನಿಮ್ಮ ಟ್ರೇ ಸಾಮರ್ಥ್ಯವು ${dfls} DFLs ಗೆ ಸೂಕ್ತವಾಗಿದೆ.`;
    if (lang === 'mr') return `ट्रे जागा: ${space} चौरस फूट ट्रे जागा आणि 5 व्या टप्प्यात प्रति DFL ${reqSpace} चौ. फुटांच्या गरजेनुसार, ट्रे क्षमता ${dfls} DFLs पर्यंत आधार देते.`;
  }

  // Why Step: Bed Space NOT specified
  m = trimmed.match(/Bed Space: Not specified\. To rear (\d+) DFLs safely, you will need approximately (\d+(?:\.\d+)?) sq ft of clean rearing trays during the 5th instar\./i);
  if (m) {
    const [_, dfls, neededSpace] = m;
    if (lang === 'hi') return `ट्रे क्षेत्रफल: निर्दिष्ट नहीं। ${dfls} DFLs को सुरक्षित पालने के लिए 5वें चरण में लगभग ${neededSpace} वर्ग फुट स्वच्छ ट्रे स्थान की आवश्यकता होगी।`;
    if (lang === 'kn') return `ಸಾಕಣೆ ಜಾಗ: ನಮೂದಿಸಿಲ್ಲ. ${dfls} DFLs ಹುಳುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಾಕಲು 5ನೇ ಹಂತದಲ್ಲಿ ಸುಮಾರು ${neededSpace} ಚದರ ಅಡಿ ಸ್ವಚ್ಛ ಟ್ರೇ ಜಾಗ ಬೇಕಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `ट्रे जागा: नमूद केलेली नाही. ${dfls} DFLs सुरक्षितपणे वाढवण्यासाठी 5 व्या टप्प्यात सुमारे ${neededSpace} चौ. फूट स्वच्छ ट्रेची जागा लागेल.`;
  }

  // Why Step: Bottleneck rearing space
  m = trimmed.match(/Bottleneck Analysis: Your rearing space \((\d+(?:\.\d+)?) sq ft\) is the limiting constraint\. Overcrowding silkworms leads to microclimate overheating, injury, and grasserie disease\./i);
  if (m) {
    const space = m[1];
    if (lang === 'hi') return `बाधा विश्लेषण: आपका ट्रे स्थान (${space} वर्ग फुट) मुख्य सीमा है। कीड़ों में अत्यधिक भीड़ से गर्मी, चोट और ग्रासरी रोग का खतरा रहता है।`;
    if (lang === 'kn') return `ವಿಶ್ಲೇಷಣೆ: ನಿಮ್ಮ ಸಾಕಣೆ ಸ್ಥಳವು (${space} ಚದರ ಅಡಿ) ಮುಖ್ಯ ಮಿತಿಯಾಗಿದೆ. ಹುಳುಗಳ ದಟ್ಟಣೆಯು ಉಷ್ಣತೆ, ಗಾಯ ಮತ್ತು ಗ್ರಾಸರಿ ರೋಗಕ್ಕೆ ಕಾರಣವಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `अडथळा विश्लेषण: तुमची ट्रेची जागा (${space} चौ. फूट) मुख्य मर्यादा आहे. अळ्यांच्या गर्दीमुळे उष्णता, इजा आणि ग्रासरी रोगाचा धोका उद्भवतो.`;
  }

  // Why Step: Bottleneck leaf quantity
  m = trimmed.match(/Bottleneck Analysis: Leaf quantity \((\d+(?:\.\d+)?) kg\) is the limiting factor\. Your tray space could accommodate more, but leaf supplies must not be stretched thin\./i);
  if (m) {
    const leaf = m[1];
    if (lang === 'hi') return `बाधा विश्लेषण: पत्ती की मात्रा (${leaf} किलो) मुख्य सीमित कारक है। आपके पास जगह अधिक है, लेकिन पत्ती कम होने से कीड़ों को भूखा न रखें।`;
    if (lang === 'kn') return `ವಿಶ್ಲೇಷಣೆ: ಎಲೆಯ ಪ್ರಮಾಣವು (${leaf} ಕೆಜಿ) ಸೀಮಿತಗೊಳಿಸುವ ಅಂಶವಾಗಿದೆ. ಜಾಗವಿದ್ದರೂ, ಎಲೆಗಳ ಕೊರತೆಯಾಗದಂತೆ ಎಚ್ಚರ ವಹಿಸಬೇಕು.`;
    if (lang === 'mr') return `अडथळा विश्लेषण: पाल्याचे प्रमाण (${leaf} किलो) मर्यादा घालणारा घटक आहे. ट्रेमध्ये जागा जास्त असली तरी पाला कमी पडू देऊ नये.`;
  }

  // Why Step: Thermal Stress Adjustment
  m = trimmed.match(/Thermal Stress Adjustment: Ambient temperature ([\d.]+)°C requires lower rearing density and extra ventilation\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `तापमान समायोजन: परिवेशी तापमान ${temp}°C के कारण ट्रे में कीड़ों का घनत्व कम रखें और हवा का प्रवाह बढ़ाएं।`;
    if (lang === 'kn') return `ತಾಪಮಾನ ಹೊಂದಾಣಿಕೆ: ಸುತ್ತಲಿನ ಉಷ್ಣಾಂಶ ${temp}°C ಇರುವುದರಿಂದ ಹುಳುಗಳ ದಟ್ಟಣೆ ಕಡಿಮೆ ಮಾಡಿ ಗಾಳಿಯಾಡುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.`;
    if (lang === 'mr') return `तापमान समायोजन: सभोवतालचे तापमान ${temp}°C असल्याने कीटकांची घनता कमी ठेवा व हवा खेळती ठेवा.`;
  }

  // Suggested Action: Limit your rearing to X DFLs, or expand tray bed racks by Y sq ft
  m = trimmed.match(/Limit your rearing to (\d+) DFLs, or expand tray bed racks by (\d+(?:\.\d+)?) sq ft to utilize your excess leaf\./i);
  if (m) {
    const [_, dfls, extraSpace] = m;
    if (lang === 'hi') return `अपना पालन ${dfls} DFLs तक सीमित रखें, अथवा अतिरिक्त पत्ती का उपयोग करने के लिए ट्रे क्षेत्र में ${extraSpace} वर्ग फुट की वृद्धि करें।`;
    if (lang === 'kn') return `ನಿಮ್ಮ ಸಾಕಣೆಯನ್ನು ${dfls} DFLs ಗೆ ಸೀಮಿತಗೊಳಿಸಿ, ಅಥವಾ ಹೆಚ್ಚುವರಿ ಎಲೆಯನ್ನು ಬಳಸಲು ಟ್ರೇ ಜಾಗವನ್ನು ${extraSpace} ಚದರ ಅಡಿ ವಿಸ್ತರಿಸಿ.`;
    if (lang === 'mr') return `आपले संगोपन ${dfls} DFLs पर्यंत मर्यादित ठेवा, किंवा जास्त पाला वापरण्यासाठी ट्रेची जागा ${extraSpace} चौ. फुटांनी वाढवा.`;
  }

  // Suggested Action: Procure X DFLs (Breed). Your Y sq ft tray space has comfortable margin.
  // Using greedy matching to correctly capture breeds with embedded parentheses e.g. "Crossbreed (PM x CSR2)"
  m = trimmed.match(/^Procure\s+(\d+)\s+DFLs\s+\((.+)\)\.\s+Your\s+([\d.]+)\s+sq\s+ft\s+tray\s+space\s+has\s+comfortable\s+margin\.?$/i);
  if (m) {
    const [_, dfls, breed, space] = m;
    const localizedBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `${dfls} DFLs (${localizedBreed}) प्राप्त करें। आपके पास ${space} वर्ग फुट ट्रे की पर्याप्त जगह है।`;
    if (lang === 'kn') return `${dfls} DFLs (${localizedBreed}) ಪಡೆದುಕೊಳ್ಳಿ. ನಿಮ್ಮ ${space} ಚದರ ಅಡಿ ಟ್ರೇ ಜಾಗವು ಆರಾಮದಾಯಕವಾಗಿದೆ.`;
    if (lang === 'mr') return `${dfls} DFLs (${localizedBreed}) खरेदी करा. तुमच्या ${space} चौ. फूट जागेत भरपूर वाव आहे.`;
  }

  // Suggested Action: Procure up to X DFLs (Breed). Ensure at least Y sq ft tray space
  m = trimmed.match(/^Procure\s+up\s+to\s+(\d+)\s+DFLs\s+\((.+)\)\.\s+Ensure\s+at\s+least\s+([\d.]+)\s+sq\s+ft\s+tray\s+space\s+is\s+prepared\s+before\s+the\s+4th\s+instar\.?$/i);
  if (m) {
    const [_, dfls, breed, space] = m;
    const localizedBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `अधिकतम ${dfls} DFLs (${localizedBreed}) प्राप्त करें। सुनिश्चित करें कि चौथे चरण से पहले कम से कम ${space} वर्ग फुट ट्रे तैयार हो।`;
    if (lang === 'kn') return `ಗರಿಷ್ಠ ${dfls} DFLs (${localizedBreed}) ಪಡೆಯಿರಿ. 4ನೇ ಹಂತದ ಮೊದಲು ಕನಿಷ್ಠ ${space} ಚದರ ಅಡಿ ಟ್ರೇ ಜಾಗ ಸಿದ್ಧವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.`;
    if (lang === 'mr') return `कमाल ${dfls} DFLs (${localizedBreed}) मिळवा. चौथ्या टप्प्यापूर्वी किमान ${space} चौ. फूट ट्रेची जागा तयार ठेवा.`;
  }

  // Climate Advisory: High temperature alert
  m = trimmed.match(/High temperature \(([\d.]+)°C\) alert: Reduced recommendation by ~15% to prevent bed heat buildup and flacherie\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `उच्च तापमान (${temp}°C) चेतावनी: ट्रे में गर्मी और फ्लेचरी बीमारी रोकने हेतु सिफारिश में ~15% की कमी की गई है।`;
    if (lang === 'kn') return `ಹೆಚ್ಚಿನ ತಾಪಮಾನ (${temp}°C) ಎಚ್ಚರಿಕೆ: ಬಿಸಿಲಿನ ತಾಪ ಮತ್ತು ಫ್ಲಾಚರಿ ರೋಗ ತಡೆಯಲು ಶಿಫಾರಸನ್ನು ~15% ರಷ್ಟು ಕಡಿಮೆ ಮಾಡಲಾಗಿದೆ.`;
    if (lang === 'mr') return `जास्त तापमान (${temp}°C) चेतावणी: ट्रेमधील उष्णता व फ्लेचरी रोग टाळण्यासाठी शिफारशीत ~15% कपात केली आहे.`;
  }

  // Climate Advisory: Cool temperature
  m = trimmed.match(/Cool temperature \(([\d.]+)°C\): Rearing duration will extend by 3-5 days\. Ensure leaf supply lasts longer\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `ठंडा तापमान (${temp}°C): पालन चक्र 3-5 दिन लंबा हो सकता है। सुनिश्चित करें कि पत्ती की आपूर्ति अधिक दिनों तक चले।`;
    if (lang === 'kn') return `ಕಡಿಮೆ ತಾಪಮಾನ (${temp}°C): ಸಾಕಣೆ ಅವಧಿ 3-5 ದಿನ ಹೆಚ್ಚಾಗಬಹುದು. ಎಲೆಗಳ ಪೂರೈಕೆ ದೀರ್ಘಕಾಲ ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.`;
    if (lang === 'mr') return `कमी तापमान (${temp}°C): संगोपन कालावधी 3-5 दिवसांनी वाढू शकतो. पाल्याचा पुरवठा जास्त दिवस पुरेल याची खात्री करा.`;
  }

  // Climate Advisory: Low humidity
  m = trimmed.match(/Low humidity \(([\d.]+)%\): Leaves will dry out fast\. Feed chopped leaves under paraffin paper in early instars\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `कम आर्द्रता (${hum}%): पत्ते जल्दी सूखेंगे। शुरुआती चरणों में कटे हुए पत्तों को पैराफिन पेपर के नीचे खिलाएं।`;
    if (lang === 'kn') return `ಕಡಿಮೆ ತೇವಾಂಶ (${hum}%): ಎಲೆಗಳು ಬೇಗನೆ ಒಣಗುತ್ತವೆ. ಆರಂಭಿಕ ಹಂತಗಳಲ್ಲಿ ಕತ್ತರಿಸಿದ ಎಲೆಗಳನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದ ಕೆಳಗೆ ನೀಡಿ.`;
    if (lang === 'mr') return `कमी आर्द्रता (${hum}%): पाने लवकर सुकतील. सुरुवातीच्या टप्प्यात कापलेला पाला पॅराफिन कागदाखाली खायला द्या.`;
  }

  // Diagnostic Detection: DIAGNOSTIC DETECTION: Class (Pathogen) identified with X% confidence.
  m = trimmed.match(/^DIAGNOSTIC DETECTION:\s*(.+?)\s*\((.+?)\)\s*identified with\s*([\d.]+)%\s*confidence\.?$/i);
  if (m) {
    const [_, cls, pathogen, conf] = m;
    const locCls = EXACT_MAPPINGS[cls]?.[lang] || cls;
    const locPathogen = EXACT_MAPPINGS[pathogen]?.[lang] || pathogen;
    if (lang === 'hi') return `रोग निदान पहचान: ${locCls} (${locPathogen}) को ${conf}% सटीकता के साथ पहचाना गया।`;
    if (lang === 'kn') return `ರೋಗ ಪತ್ತೆ ಗುರುತಿಸುವಿಕೆ: ${locCls} (${locPathogen}) ಅನ್ನು ${conf}% ನಿಖರತೆಯೊಂದಿಗೆ ಗುರುತಿಸಲಾಗಿದೆ.`;
    if (lang === 'mr') return `रोग निदान ओळख: ${locCls} (${locPathogen}) ची ${conf}% अचूकतेने ओळख झाली.`;
  }

  // Feeding Advisory: FEEDING ADVISORY: ...
  m = trimmed.match(/^FEEDING ADVISORY:\s*(.+)$/i);
  if (m) {
    const adv = m[1].trim();
    const locAdv = EXACT_MAPPINGS[adv]?.[lang] || adv;
    if (lang === 'hi') return `आहार सलाह: ${locAdv}`;
    if (lang === 'kn') return `ಆಹಾರ ಸಲಹೆ: ${locAdv}`;
    if (lang === 'mr') return `आहार सल्ला: ${locAdv}`;
  }

  // Active Diagnostic Mode
  m = trimmed.match(/^ACTIVE DIAGNOSTIC MODE — 48-D SVM Classifier \(97\.2% Benchmark Accuracy\)\.\s*Diagnosed:\s*(.+?)\.?$/i);
  if (m) {
    const diag = m[1].trim();
    const locDiag = EXACT_MAPPINGS[diag]?.[lang] || diag;
    if (lang === 'hi') return `सक्रिय निदान मोड — 48-डी एसवीएम क्लासिफायर (97.2% बेंचमार्क सटीकता)। निदान: ${locDiag}`;
    if (lang === 'kn') return `ಸಕ್ರಿಯ ರೋಗ ಪತ್ತೆ ಮೋಡ್ — 48-D SVM ಮಾದರಿ (97.2% ನಿಖರತೆ). ರೋಗ ಪತ್ತೆ: ${locDiag}`;
    if (lang === 'mr') return `सक्रिय निदान मोड — 48-D SVM मॉडेल (97.2% अचूकता). निदान: ${locDiag}`;
  }

  // Spatial Localization (YOLOv8)
  m = trimmed.match(/^SPATIAL LOCALIZATION \(YOLOv8\):\s*Identified\s+(\d+)\s+candidate\s+foliar\s+lesion\s+region\(s\)\s+\[Dominant pattern:\s*(.+?),\s*peak confidence\s*([\d.]+)%\]\.?$/i);
  if (m) {
    const [_, count, dominant, conf] = m;
    if (lang === 'hi') return `स्थानिक पहचान (YOLOv8): पत्ती पर ${count} संभावित रोगग्रस्त क्षेत्र पहचाने गए [प्रमुख लक्षण: ${dominant}, उच्चतम विश्वास: ${conf}%]।`;
    if (lang === 'kn') return `ಪ್ರಾದೇಶಿಕ ಪತ್ತೆ (YOLOv8): ಎಲೆಯ ಮೇಲೆ ${count} ಸಂಭವನೀಯ ರೋಗದ ಪ್ರದೇಶಗಳು ಪತ್ತೆಯಾಗಿವೆ [ಪ್ರಮುಖ ಮಾದರಿ: ${dominant}, ಗರಿಷ್ಠ ನಿಖರತೆ: ${conf}%].`;
    if (lang === 'mr') return `स्थानिक ओळख (YOLOv8): पानावर ${count} संभाव्य रोगग्रस्त भाग आढळले [प्रमुख लक्षण: ${dominant}, कमाल अचूकता: ${conf}%].`;
  }

  // Spatial Localization (No lesions)
  if (trimmed.includes('No focal lesion clusters detected above confidence threshold')) {
    if (lang === 'hi') return 'स्थानिक पहचान (YOLOv8): कोई केंद्रित घाव या धब्बे नहीं मिले; संपूर्ण पत्ती का 48-डी एसवीएम द्वारा मूल्यांकन किया गया।';
    if (lang === 'kn') return 'ಪ್ರಾದೇಶಿಕ ಪತ್ತೆ (YOLOv8): ಯಾವುದೇ ಪ್ರತ್ಯೇಕ ರೋಗದ ಕಲೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ; ಸಂಪೂರ್ಣ ಎಲೆಯನ್ನು 48-D SVM ಮೂಲಕ ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗಿದೆ.';
    if (lang === 'mr') return 'स्थानिक ओळख (YOLOv8): कोणतेही केंद्रित डाग आढळले नाहीत; संपूर्ण पानाचे 48-D SVM द्वारे मूल्यांकन केले गेले.';
  }

  // Two-Stage ROI Validation
  m = trimmed.match(/^TWO-STAGE ROI VALIDATION:\s*Candidate region\(s\) classified by 48-D SVM\s*->\s*(.+)\.?$/i);
  if (m) {
    const rois = m[1];
    if (lang === 'hi') return `दो-चरणीय क्षेत्र सत्यापन: 48-डी एसवीएम द्वारा वर्गीकृत संभावित क्षेत्र -> ${rois}।`;
    if (lang === 'kn') return `ದ್ವಿ-ಹಂತದ ROI ಮೌಲ್ಯೀಕರಣ: 48-D SVM ನಿಂದ ವರ್ಗೀಕರಿಸಲಾದ ಸಂಭವನೀಯ ಪ್ರದೇಶಗಳು -> ${rois}.`;
    if (lang === 'mr') return `दोन-टप्प्यांची पडताळणी: 48-D SVM द्वारे वर्गीकृत केलेले भाग -> ${rois}.`;
  }

  // Surface Texture (LBP)
  m = trimmed.match(/^SURFACE TEXTURE \(LBP\):\s*(.+?)\s*\(Uniformity:\s*([\d.]+),\s*Roughness:\s*([\d.]+)\)\.?$/i);
  if (m) {
    const [_, interp, uni, rough] = m;
    const locInterp = EXACT_MAPPINGS[interp]?.[lang] || interp;
    if (lang === 'hi') return `सतह की बनावट (LBP): ${locInterp} (एकरूपता: ${uni}, खुरदरापन: ${rough})।`;
    if (lang === 'kn') return `ಮೇಲ್ಮೈ ವಿನ್ಯಾಸ (LBP): ${locInterp} (ಏಕರೂಪತೆ: ${uni}, ಒರಟುತನ: ${rough}).`;
    if (lang === 'mr') return `पृष्ठभागाची रचना (LBP): ${locInterp} (एकसारखेपणा: ${uni}, खडबडीतपणा: ${rough}).`;
  }

  // Leaf Morphology
  m = trimmed.match(/^LEAF MORPHOLOGY:\s*(.+?)\s*\(Solidity:\s*([\d.]+),\s*Compactness:\s*([\d.]+)\)\.?$/i);
  if (m) {
    const [_, interp, sol, comp] = m;
    const locInterp = EXACT_MAPPINGS[interp]?.[lang] || interp;
    if (lang === 'hi') return `पत्ती की आकृति विज्ञान: ${locInterp} (दृढ़ता: ${sol}, सघनता: ${comp})।`;
    if (lang === 'kn') return `ಎಲೆಯ ರಚನಾಶಾಸ್ತ್ರ: ${locInterp} (ದೃಢತೆ: ${sol}, ಸಾಂದ್ರತೆ: ${comp}).`;
    if (lang === 'mr') return `पानाचा आकार व रचना: ${locInterp} (घनता: ${sol}, सुसंबद्धता: ${comp}).`;
  }

  // Climate: critically dry (<60%) and excessively high (>85%)
  m = trimmed.match(/^([\d.]+)% RH is critically dry \(<60%\)\. Ambient dryness accelerates foliar moisture depletion\.?$/i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH अत्यंत शुष्क (<60%) है। सूखी हवा पत्तियों की नमी को तेजी से कम करती है।`;
    if (lang === 'kn') return `${hum}% RH ತೀರಾ ಒಣಗಿದೆ (<60%). ಗಾಳಿಯ ಶುಷ್ಕತೆಯಿಂದ ಎಲೆಗಳ ತೇವಾಂಶ ಬೇಗನೆ ಆವಿಯಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `${hum}% RH अतिशय कोरडे (<60%) आहे. कोरड्या हवेमुळे पाल्यातील ओलावा वेगाने कमी होतो.`;
  }

  m = trimmed.match(/^([\d.]+)% RH is excessively high \(>85%\)\. Damp beds encourage pathogenic fungal \(muscardine\) and bacterial proliferation\.?$/i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH अत्यधिक अधिक (>85%) है। नम बेड में फफूंद (मस्कार्डिन) और जीवाणु रोग पनपते हैं।`;
    if (lang === 'kn') return `${hum}% RH ಅತಿಯಾಗಿ ಹೆಚ್ಚಾಗಿದೆ (>85%). ಒದ್ದೆ ಹಾಸಿಗೆಯಲ್ಲಿ ಶಿಲೀಂಧ್ರ (ಮಸ್ಕಾರ್ಡಿನ್) ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗಗಳು ಹರಡುತ್ತವೆ.`;
    if (lang === 'mr') return `${hum}% RH खूपच जास्त (>85%) आहे. दमट बेडमध्ये बुरशीजन्य (मस्कार्डिन) व जिवाणू रोग वाढतात.`;
  }

  // Climate coordinates / estimated location
  m = trimmed.match(/^Coordinates \(([\d.\-]+),\s*([\d.\-]+)\)$/i);
  if (m) {
    const [_, lat, lon] = m;
    if (lang === 'hi') return `निर्देशांक (${lat}, ${lon})`;
    if (lang === 'kn') return `ನಿರ್ದೇಶಾಂಕಗಳು (${lat}, ${lon})`;
    if (lang === 'mr') return `निर्देशांक (${lat}, ${lon})`;
  }

  m = trimmed.match(/^(.+?)\s*\(Estimated Sericulture Region\)$/i);
  if (m) {
    const loc = m[1];
    if (lang === 'hi') return `${loc} (अनुमानित रेशम क्षेत्र)`;
    if (lang === 'kn') return `${loc} (ಅಂದಾಜು ರೇಷ್ಮೆ ಪ್ರದೇಶ)`;
    if (lang === 'mr') return `${loc} (अंदाजित रेशीम क्षेत्र)`;
  }

  // Yield: Held-out test Mean Absolute Error
  m = trimmed.match(/^Held-out test Mean Absolute Error is ±([\d.]+) kg green cocoons\.$/i);
  if (m) {
    const mae = m[1];
    if (lang === 'hi') return `परीक्षण डेटा पर औसत त्रुटि (MAE) ±${mae} किलो ताज़ा हरे कोकून है।`;
    if (lang === 'kn') return `ಪರೀಕ್ಷಾ ದತ್ತಾಂಶದ ಸರಾಸರಿ ದೋಷ (MAE) ±${mae} ಕೆಜಿ ತಾಜಾ ಹಸಿರು ಗೂಡುಗಳು.`;
    if (lang === 'mr') return `चाचणी डेटावर सरासरी त्रुटी (MAE) ±${mae} किलो ताजे हिरवे कोष आहे.`;
  }

  // Recommendation.py Steps 1-8 & Suggested Actions & Climate Notes
  m = trimmed.match(/^1\. Available Foliar Biomass:\s*([\d.]+) kg available for (.+?)\. At verified CSB norm of ([\d.]+) kg\/DFL \((.+?)\), your supply supports up to (\d+) DFLs\.$/i);
  if (m) {
    const [_, leafKg, method, norm, src, dfls] = m;
    const locMethod = EXACT_MAPPINGS[method]?.[lang] || method;
    if (lang === 'hi') return `1. उपलब्ध पत्ती बायोमास: ${locMethod} के लिए ${leafKg} किग्रा उपलब्ध। CSB मानक ${norm} किग्रा/DFL के अनुसार, आपकी आपूर्ति ${dfls} DFLs तक पालन कर सकती है।`;
    if (lang === 'kn') return `1. ಲಭ್ಯವಿರುವ ಎಲೆ ಪ್ರಮಾಣ: ${locMethod} ಗೆ ${leafKg} ಕೆಜಿ ಲಭ್ಯವಿದೆ. CSB ಮಾನದಂಡ ${norm} ಕೆಜಿ/DFL ಪ್ರಕಾರ, ${dfls} DFLs ವರೆಗೆ ಸಾಕಬಹುದು.`;
    if (lang === 'mr') return `1. उपलब्ध पाला: ${locMethod} साठी ${leafKg} किलो उपलब्ध. CSB मानक ${norm} किलो/DFL नुसार, तुम्ही ${dfls} DFLs पर्यंत संगोपन करू शकता.`;
  }

  m = trimmed.match(/^2\. Rearing Bed Space:\s*([\d.]+) sq ft available\. At late-age requirement of ([\d.]+) sq ft\/DFL in the 5th instar, bed space accommodates up to (\d+) DFLs\.$/i);
  if (m) {
    const [_, sqft, norm, dfls] = m;
    if (lang === 'hi') return `2. पालन बेड स्थान: ${sqft} वर्ग फुट उपलब्ध। 5वें चरण में ${norm} वर्ग फुट/DFL आवश्यकता के अनुसार, यह स्थान ${dfls} DFLs तक के लिए पर्याप्त है।`;
    if (lang === 'kn') return `2. ಸಾಕಣೆ ಟ್ರೇ ಸ್ಥಳ: ${sqft} ಚದರ ಅಡಿ ಲಭ್ಯವಿದೆ. 5ನೇ ಹಂತದಲ್ಲಿ ${norm} ಚ.ಅಡಿ/DFL ಪ್ರಕಾರ ${dfls} DFLs ಸಾಕಬಹುದು.`;
    if (lang === 'mr') return `2. संगोपन बेड जागा: ${sqft} चौ.फूट उपलब्ध. 5 व्या अवस्थेत ${norm} चौ.फूट/DFL प्रमाणे ${dfls} DFLs बसू शकतात.`;
  }

  m = trimmed.match(/^2\. Rearing Bed Space: Not specified\. To safely rear (\d+) DFLs without overcrowding, you will need approximately (\d+) sq ft of rearing bed floor space in the 5th instar\.$/i);
  if (m) {
    const [_, dfls, sqft] = m;
    if (lang === 'hi') return `2. पालन बेड स्थान: निर्दिष्ट नहीं। बिना भीड़ के ${dfls} DFLs पालने के लिए 5वें चरण में लगभग ${sqft} वर्ग फुट बेड स्थान आवश्यक होगा।`;
    if (lang === 'kn') return `2. ಸಾಕಣೆ ಸ್ಥಳ: ನಮೂದಿಸಿಲ್ಲ. ದಟ್ಟಣೆಯಿಲ್ಲದೆ ${dfls} DFLs ಸಾಕಲು 5ನೇ ಹಂತದಲ್ಲಿ ಸುಮಾರು ${sqft} ಚದರ ಅಡಿ ಸ್ಥಳ ಬೇಕಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `2. संगोपन जागा: नमूद नाही. गर्दीशिवाय ${dfls} DFLs वाढवण्यासाठी 5 व्या अवस्थेत सुमारे ${sqft} चौ.फूट जागा लागेल.`;
  }

  m = trimmed.match(/^3\. Bottleneck Analysis: Rearing bed space \((\d+) sq ft\) is the limiting constraint\. Overcrowding silkworms leads to poor ventilation, microclimate heating, and grasserie\/flacherie outbreaks\.$/i);
  if (m) {
    const sqft = m[1];
    if (lang === 'hi') return `3. मुख्य सीमा विश्लेषण: पालन बेड स्थान (${sqft} वर्ग फुट) सीमित कारक है। कीड़ों की भीड़ से हवा रुकती है और ग्रासरी/फ्लेचरी रोग का खतरा बढ़ता है।`;
    if (lang === 'kn') return `3. ಮಿತಿ ವಿಶ್ಲೇಷಣೆ: ಸಾಕಣೆ ಸ್ಥಳ (${sqft} ಚದರ ಅಡಿ) ಸೀಮಿತವಾಗಿದೆ. ಹುಳುಗಳ ದಟ್ಟಣೆಯಿಂದ ಗಾಳಿಯಾಡುವಿಕೆ ಕಡಿಮೆಯಾಗಿ ಗ್ರಾಸ್ಸೇರಿ/ಫ್ಲಾಚೇರಿ ರೋಗ ಬರಬಹುದು.`;
    if (lang === 'mr') return `3. मर्यादा विश्लेषण: संगोपन जागा (${sqft} चौ.फूट) कमी आहे. अळ्यांच्या गर्दीमुळे उष्णता वाढून ग्रासरी/फ्लेचरी रोग होऊ शकतो.`;
  }

  m = trimmed.match(/^3\. Bottleneck Analysis: Leaf quantity \((\d+) kg\) is the limiting factor\. Your tray space could physically hold more, but feeding must never be rationed below ([\d.]+) kg\/DFL\.$/i);
  if (m) {
    const [_, leafKg, norm] = m;
    if (lang === 'hi') return `3. मुख्य सीमा विश्लेषण: पत्ती मात्रा (${leafKg} किग्रा) सीमित कारक है। ट्रे स्थान अधिक है, लेकिन आहार कभी भी ${norm} किग्रा/DFL से कम नहीं होना चाहिए।`;
    if (lang === 'kn') return `3. ಮಿತಿ ವಿಶ್ಲೇಷಣೆ: ಎಲೆ ಪ್ರಮಾಣ (${leafKg} ಕೆಜಿ) ಸೀಮಿತವಾಗಿದೆ. ಟ್ರೇ ಜಾಗ ಹೆಚ್ಚಿದ್ದರೂ, ಆಹಾರವನ್ನು ${norm} ಕೆಜಿ/DFL ಗಿಂತ ಕಡಿಮೆ ಮಾಡಬಾರದು.`;
    if (lang === 'mr') return `3. मर्यादा विश्लेषण: पाल्याचे प्रमाण (${leafKg} किलो) मर्यादित आहे. ट्रेची जागा जास्त असली तरी आहार ${norm} किलो/DFL पेक्षा कमी करू नये.`;
  }

  m = trimmed.match(/^4\. Climate Assessment: Temperature ([\d.]+)°C is within optimal rearing bounds \(23-28°C\)\.$/i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `4. जलवायु मूल्यांकन: तापमान ${temp}°C आदर्श पालन सीमा (23-28°C) के भीतर है।`;
    if (lang === 'kn') return `4. ಹವಾಮಾನ ಮೌಲ್ಯಮಾಪನ: ತಾಪಮಾನ ${temp}°C ಸೂಕ್ತ ಸಾಕಣೆ ಮಿತಿಯಲ್ಲಿದೆ (23-28°C).`;
    if (lang === 'mr') return `4. हवामान मूल्यांकन: तापमान ${temp}°C आदर्श संगोपन मर्यादेत (23-28°C) आहे.`;
  }

  m = trimmed.match(/^4\. Climate Adjustment: Ambient temperature ([\d.]+)°C exceeds optimal 28°C threshold\. Reduced stocking density by 15% to lower bed humidity and metabolic temperature\.$/i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `4. जलवायु समायोजन: तापमान ${temp}°C आदर्श 28°C से अधिक है। गर्मी कम करने हेतु कीट घनत्व 15% घटाया गया है।`;
    if (lang === 'kn') return `4. ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ: ತಾಪಮಾನ ${temp}°C ಸೂಕ್ತ 28°C ಮೀರಿದೆ. ಶಾಖ ತಗ್ಗಿಸಲು ಸಾಕಣೆ ದಟ್ಟಣೆಯನ್ನು 15% ಕಡಿಮೆ ಮಾಡಲಾಗಿದೆ.`;
    if (lang === 'mr') return `4. हवामान समायोजन: तापमान ${temp}°C आदर्श 28°C पेक्षा जास्त आहे. उष्णता कमी करण्यासाठी घनता 15% घटवली आहे.`;
  }

  m = trimmed.match(/^4\. Climate Adjustment: Temperature ([\d.]+)°C slows silkworm metabolism; rearing cycle will take 3-5 extra days\.$/i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `4. जलवायु समायोजन: ${temp}°C तापमान चयापचय धीमा करता है; पालन चक्र 3-5 अतिरिक्त दिन लेगा।`;
    if (lang === 'kn') return `4. ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ: ${temp}°C ತಾಪಮಾನವು ಜೀರ್ಣಕ್ರಿಯೆ ನಿಧಾನಗೊಳಿಸುತ್ತದೆ; ಸಾಕಣೆ ಅವಧಿ 3-5 ದಿನ ಹೆಚ್ಚಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `4. हवामान समायोजन: ${temp}°C तापमान वाढ मंदावते; संगोपन कालावधी 3-5 दिवस वाढेल.`;
  }

  m = trimmed.match(/^5\. Feed Schedule Breakdown: Total ([\d.]+) kg leaf needed across instars -> Chawki \(1st & 2nd\): ([\d.]+) kg \(4%\), 3rd instar: ([\d.]+) kg \(9%\), 4th instar: ([\d.]+) kg \(17%\), 5th instar: ([\d.]+) kg \(70%, peak silk gland synthesis\)\.$/i);
  if (m) {
    const [_, tot, c, i3, i4, i5] = m;
    if (lang === 'hi') return `5. आहार चरण विभाजन: कुल ${tot} किग्रा पत्ती आवश्यक -> चावकी (1-2 चरण): ${c} किग्रा (4%), 3रा चरण: ${i3} किग्रा (9%), 4था चरण: ${i4} किग्रा (17%), 5वां चरण: ${i5} किग्रा (70%, रेशम ग्रंथि विकास)।`;
    if (lang === 'kn') return `5. ಆಹಾರ ಹಂಚಿಕೆ: ಒಟ್ಟು ${tot} ಕೆಜಿ ಎಲೆ ಬೇಕು -> ಚಾಕಿ (1-2 ಹಂತ): ${c} ಕೆಜಿ (4%), 3ನೇ ಹಂತ: ${i3} ಕೆಜಿ (9%), 4ನೇ ಹಂತ: ${i4} ಕೆಜಿ (17%), 5ನೇ ಹಂತ: ${i5} ಕೆಜಿ (70%).`;
    if (lang === 'mr') return `5. आहार टप्पे: एकूण ${tot} किलो पाला आवश्यक -> चावकी (1-2 अवस्था): ${c} किलो (4%), 3री अवस्था: ${i3} किलो (9%), 4थी अवस्था: ${i4} किलो (17%), 5वी अवस्था: ${i5} किलो (70%).`;
  }

  m = trimmed.match(/^6\. Larvae & Space Summary:\s*(\d+) DFLs yield ~([\d,]+) larvae\. Requires (\d+) sq ft bed space at peak 5th instar \(Chawki beds start at ([\d.]+) sq ft\)\.$/i);
  if (m) {
    const [_, dfls, larvae, peakSqft, chawkiSqft] = m;
    if (lang === 'hi') return `6. कीट व स्थान सारांश: ${dfls} DFLs से ~${larvae} कीड़े प्राप्त होंगे। 5वें चरण में ${peakSqft} वर्ग फुट बेड स्थान आवश्यक है (चावकी ${chawkiSqft} वर्ग फुट से शुरू)।`;
    if (lang === 'kn') return `6. ಹುಳು ಮತ್ತು ಸ್ಥಳ ಸಾರಾಂಶ: ${dfls} DFLs ನಿಂದ ~${larvae} ಹುಳುಗಳು. 5ನೇ ಹಂತದಲ್ಲಿ ${peakSqft} ಚ.ಅಡಿ ಸ್ಥಳ ಬೇಕು (ಚಾಕಿ ${chawkiSqft} ಚ.ಅಡಿಯಿಂದ ಪ್ರಾರಂಭ).`;
    if (lang === 'mr') return `6. अळ्या व जागा सारांश: ${dfls} DFLs मधून ~${larvae} अळ्या मिळतील. 5 व्या अवस्थेत ${peakSqft} चौ.फूट जागा लागेल (चावकी ${chawkiSqft} चौ.फूट पासून).`;
  }

  m = trimmed.match(/^7\. Agronomic Assumptions: Assumes healthy mulberry garden foliage, recommended feeding frequency \((.+?)\), and 85-90% effective egg hatch rate\.$/i);
  if (m) {
    const freq = localizeBackendText(m[1], lang);
    if (lang === 'hi') return `7. कृषि मान्यताएं: स्वस्थ शहतूत पत्तियां, अनुशंसित आहार समय (${freq}), और 85-90% अंडा स्फुटन दर मानी गई है।`;
    if (lang === 'kn') return `7. ಕೃಷಿ ಊಹೆಗಳು: ಆರೋಗ್ಯಕರ ಎಲೆಗಳು, ಶಿಫಾರಸು ಮಾಡಿದ ಆಹಾರ ವೇಳಾಪಟ್ಟಿ (${freq}), ಮತ್ತು 85-90% ಮೊಟ್ಟೆ ಒಡೆಯುವ ಪ್ರಮಾಣವನ್ನು ಆಧರಿಸಿದೆ.`;
    if (lang === 'mr') return `7. कृषी गृहीतके: निरोगी तुती पाला, शिफारस केलेले वेळापत्रक (${freq}), आणि 85-90% अंडी उबवण दर गृहीत धरला आहे.`;
  }

  m = trimmed.match(/^8\. Alert on Missing Inputs:\s*(.+?)\.\s*Recommendation used standard CSB default parameters\.$/i);
  if (m) {
    const missingTxt = localizeBackendText(m[1], lang);
    if (lang === 'hi') return `8. अनुपलब्ध इनपुट सूचना: ${missingTxt}। सिफारिश में मानक CSB डिफ़ॉल्ट मापदंडों का उपयोग किया गया।`;
    if (lang === 'kn') return `8. ಲಭ್ಯವಿಲ್ಲದ ಮಾಹಿತಿ ಸೂಚನೆ: ${missingTxt}. ಶಿಫಾರಸಿನಲ್ಲಿ ಪ್ರಮಾಣಿತ CSB ಮಾನದಂಡಗಳನ್ನು ಬಳಸಲಾಗಿದೆ.`;
    if (lang === 'mr') return `8. अपुऱ्या माहितीची सूचना: ${missingTxt}. शिफारशीत मानक CSB निकष वापरले आहेत.`;
  }

  m = trimmed.match(/^Procure (\d+) DFLs of (.+?)\. Your (\d+) sq ft tray space provides comfortable spacing margin\.$/i);
  if (m) {
    const [_, dfls, breed, sqft] = m;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `${locBreed} के ${dfls} DFLs लें। आपका ${sqft} वर्ग फुट ट्रे स्थान पर्याप्त जगह प्रदान करता है।`;
    if (lang === 'kn') return `${locBreed} ತಳಿಯ ${dfls} DFLs ಖರೀದಿಸಿ. ನಿಮ್ಮ ${sqft} ಚದರ ಅಡಿ ಟ್ರೇ ಜಾಗ ಆರಾಮದಾಯಕವಾಗಿದೆ.`;
    if (lang === 'mr') return `${locBreed} चे ${dfls} DFLs घ्या. तुमची ${sqft} चौ.फूट ट्रे जागा पुरेशी आहे.`;
  }

  m = trimmed.match(/^Limit rearing to (\d+) DFLs \((.+?)\) to prevent bed overcrowding\. Expand bed racks by (\d+) sq ft if you wish to use remaining (\d+) kg leaf\.$/i);
  if (m) {
    const [_, dfls, breed, extraSqft, remLeaf] = m;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `भीड़भाड़ रोकने के लिए पालन ${dfls} DFLs (${locBreed}) तक सीमित रखें। शेष ${remLeaf} किग्रा पत्ती उपयोग हेतु रैक ${extraSqft} वर्ग फुट बढ़ाएं।`;
    if (lang === 'kn') return `ದಟ್ಟಣೆ ತಪ್ಪಿಸಲು ಸಾಕಣೆಯನ್ನು ${dfls} DFLs (${locBreed}) ಗೆ ಮಿತಿಗೊಳಿಸಿ. ಉಳಿದ ${remLeaf} ಕೆಜಿ ಎಲೆ ಬಳಸಲು ರ್ಯಾಕ್ ಅನ್ನು ${extraSqft} ಚ.ಅಡಿ ವಿಸ್ತರಿಸಿ.`;
    if (lang === 'mr') return `गर्दी टाळण्यासाठी संगोपन ${dfls} DFLs (${locBreed}) पर्यंत मर्यादित ठेवा. उरलेला ${remLeaf} किलो पाला वापरण्यासाठी रॅक ${extraSqft} चौ.फुटांनी वाढवा.`;
  }

  m = trimmed.match(/^Procure up to (\d+) DFLs of (.+?)\. Ensure at least (\d+) sq ft of clean rearing trays are prepared by the 4th instar\.$/i);
  if (m) {
    const [_, dfls, breed, sqft] = m;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `${locBreed} के अधिकतम ${dfls} DFLs लें। चौथे चरण तक कम से कम ${sqft} वर्ग फुट स्वच्छ ट्रे तैयार रखें।`;
    if (lang === 'kn') return `${locBreed} ತಳಿಯ ಗರಿಷ್ಠ ${dfls} DFLs ಪಡೆಯಿರಿ. 4ನೇ ಹಂತದ ವೇಳೆಗೆ ಕನಿಷ್ಠ ${sqft} ಚದರ ಅಡಿ ಸ್ವಚ್ಛ ಟ್ರೇಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ.`;
    if (lang === 'mr') return `${locBreed} चे कमाल ${dfls} DFLs घ्या. चौथ्या अवस्थेपर्यंत किमान ${sqft} चौ.फूट स्वच्छ ट्रे तयार ठेवा.`;
  }

  m = trimmed.match(/^Thermal stress warning \(([\d.]+)°C\): Recommended layings reduced by 15% to maintain wider bed spacing and prevent heat accumulation\.$/i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `तापीय तनाव चेतावनी (${temp}°C): गर्मी संचय रोकने और पर्याप्त दूरी बनाए रखने के लिए DFLs में 15% कमी की गई है।`;
    if (lang === 'kn') return `ಉಷ್ಣ ಒತ್ತಡದ ಎಚ್ಚರಿಕೆ (${temp}°C): ಶಾಖ ತಡೆಯಲು ಮತ್ತು ಸಾಕಷ್ಟು ಅಂತರ ಕಾಯ್ದುಕೊಳ್ಳಲು DFLs ಪ್ರಮಾಣವನ್ನು 15% ಕಡಿಮೆ ಮಾಡಲಾಗಿದೆ.`;
    if (lang === 'mr') return `उष्णतेचा ताण चेतावणी (${temp}°C): उष्णता साठणे टाळण्यासाठी शिफारसीत DFLs मध्ये 15% कपात केली आहे.`;
  }

  m = trimmed.match(/^Low relative humidity \(([\d.]+)%\): Mulberry leaves will wilt rapidly\. Feed freshly harvested chopped leaves and cover beds with paraffin paper\.$/i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `कम आर्द्रता (${hum}%): शहतूत के पत्ते तेजी से मुरझाएंगे। ताज़ी कटी पत्तियां खिलाएं और बेड को पैराफिन पेपर से ढकें।`;
    if (lang === 'kn') return `ಕಡಿಮೆ ತೇವಾಂಶ (${hum}%): ಎಲೆಗಳು ಬೇಗನೆ ಬಾಡುತ್ತವೆ. ತಾಜಾ ಕತ್ತರಿಸಿದ ಎಲೆಗಳನ್ನು ನೀಡಿ ಮತ್ತು ಹಾಸಿಗೆಯನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಿಂದ ಮುಚ್ಚಿ.`;
    if (lang === 'mr') return `कमी आर्द्रता (${hum}%): पाने वेगाने कोमेजतील. ताजा चिरलेला पाला द्या आणि पात्रे पॅराफिन पेपरने झाका.`;
  }

  // Leaf Disease Symptom Explanations (from disease_model_loader.py)
  m = trimmed.match(/^Strong chlorophyll reflectance detected \(Green ratio:\s*([\d.]+)%,\s*Excess Green Index:\s*([\d.\-]+)\)\.\s*Low texture dissimilarity and minimal chlorotic \(([\d.]+)%\) or necrotic \(([\d.]+)%\) pixel clustering\.$/i);
  if (m) {
    const [_, gr, exg, yel, br] = m;
    if (lang === 'hi') return `मजबूत क्लोरोफिल परावर्तन पाया गया (हरा अनुपात: ${gr}%, ExG सूचकांक: ${exg})। पत्ती में पीलापन (${yel}%) व सूखापन (${br}%) अत्यंत कम है।`;
    if (lang === 'kn') return `ಬಲವಾದ ಕ್ಲೋರೊಫಿಲ್ ಪ್ರತಿಫಲನ ಕಂಡುಬಂದಿದೆ (ಹಸಿರು ಪ್ರಮಾಣ: ${gr}%, ExG: ${exg}). ಹಳದಿ (${yel}%) ಮತ್ತು ಕಂದು (${br}%) ಕಲೆಗಳು ಅತ್ಯಲ್ಪವಾಗಿವೆ.`;
    if (lang === 'mr') return `उत्तम हरितद्रव्य परावर्तन आढळले (हिरवे प्रमाण: ${gr}%, ExG: ${exg}). पिवळेपणा (${yel}%) व काळे डाग (${br}%) अत्यंत कमी आहेत.`;
  }

  m = trimmed.match(/^Elevated reddish-brown and chlorotic reflectance detected \(Yellow:\s*([\d.]+)%,\s*Brown:\s*([\d.]+)%,\s*Green:\s*([\d.]+)%\)\.\s*Moderate-to-high GLCM texture contrast \(([\d.]+)\) characteristic of powdery rust pustules on foliar lamina\.$/i);
  if (m) {
    const [_, yel, br, gr, contrast] = m;
    if (lang === 'hi') return `लाल-भूरे और पीले धब्बों का परावर्तन बढ़ा है (पीला: ${yel}%, भूरा: ${br}%, हरा: ${gr}%)। बनावट विषमता (${contrast}) पत्ती रतुआ के दानों का संकेत देती है।`;
    if (lang === 'kn') return `ಕೆಂಪು-ಕಂದು ಮತ್ತು ಹಳದಿ ಬಣ್ಣದ ಪ್ರತಿಫಲನ ಹೆಚ್ಚಾಗಿದೆ (ಹಳದಿ: ${yel}%, ಕಂದು: ${br}%, ಹಸಿರು: ${gr}%). ವಿನ್ಯಾಸ ವ್ಯತ್ಯಾಸ (${contrast}) ಎಲೆ ತುಕ್ಕು ಗುಳ್ಳೆಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ.`;
    if (lang === 'mr') return `तांबूस-तपकिरी व पिवळे परावर्तन वाढले आहे (पिवळे: ${yel}%, तपकिरी: ${br}%, हिरवे: ${gr}%). पोत फरक (${contrast}) तांबेरा रोगाची लक्षणे दर्शवतो.`;
  }

  m = trimmed.match(/^Localized necrotic spots detected \(Necrotic\/Brown:\s*([\d.]+)%,\s*Chlorotic halos:\s*([\d.]+)%\)\.\s*High GLCM texture contrast \(([\d.]+)\) and sharp boundary transitions indicative of Cercospora circular necrotic lesions\.$/i);
  if (m) {
    const [_, br, yel, contrast] = m;
    if (lang === 'hi') return `स्थानीय मृत धब्बे पहचाने गए (भूरे धब्बे: ${br}%, पीले घेरे: ${yel}%)। उच्च बनावट विषमता (${contrast}) सर्कोस्पोरा पत्ती धब्बा रोग का संकेत देती है।`;
    if (lang === 'kn') return `ಸತ್ತ ಕಲೆಗಳು ಪತ್ತೆಯಾಗಿವೆ (ಕಂದು ಕಲೆಗಳು: ${br}%, ಹಳದಿ ವಲಯ: ${yel}%). ಹೆಚ್ಚಿನ ವಿನ್ಯಾಸ ವ್ಯತ್ಯಾಸ (${contrast}) ಸರ್ಕೋಸ್ಪೊರಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗವನ್ನು ಸೂಚಿಸುತ್ತದೆ.`;
    if (lang === 'mr') return `मृत ठिपके आढळले आहेत (तपकिरी ठिपके: ${br}%, पिवळी कडा: ${yel}%). उच्च पोत फरक (${contrast}) सर्कोस्पोरा ठिपके रोग दर्शवतो.`;
  }

  m = trimmed.match(/^Visual features show ambiguous reflectance \(Green foliage:\s*([\d.]+)%,\s*Chlorotic\/Yellowing:\s*([\d.]+)%,\s*Necrotic\/Brown:\s*([\d.]+)%,\s*Texture Contrast:\s*([\d.]+)\)\. Confidence score does not meet the 60% threshold for reliable discrimination\. Clinical examination required\.$/i);
  if (m) {
    const [_, gr, yel, br, contrast] = m;
    if (lang === 'hi') return `दृश्य लक्षण अस्पष्ट हैं (हरा: ${gr}%, पीला: ${yel}%, भूरा: ${br}%, बनावट: ${contrast})। सटीक पहचान हेतु 60% विश्वास स्तर से कम है; प्रत्यक्ष जांच आवश्यक है।`;
    if (lang === 'kn') return `ದೃಶ್ಯ ಲಕ್ಷಣಗಳು ಅಸ್ಪಷ್ಟವಾಗಿವೆ (ಹಸಿರು: ${gr}%, ಹಳದಿ: ${yel}%, ಕಂದು: ${br}%, ವಿನ್ಯಾಸ: ${contrast}). 60% ವಿಶ್ವಾಸ ಮಿತಿಗಿಂತ ಕಡಿಮೆಯಿದ್ದು, ನೇರ ಪರೀಕ್ಷೆ ಅಗತ್ಯ.`;
    if (lang === 'mr') return `दृश्य लक्षणे अस्पष्ट आहेत (हिरवे: ${gr}%, पिवळे: ${yel}%, तपकिरी: ${br}%, पोत: ${contrast}). अचूक निदानासाठी 60% पेक्षा कमी विश्वास पातळी; प्रत्यक्ष तपासणी आवश्यक.`;
  }

  // Decision Engine & History Dynamic Strings
  m = trimmed.match(/^Foliage and environmental conditions are suitable for rearing\. Maximum recommended capacity is ([\d,]+) silkworms \((.+?)\)\.$/i);
  if (m) {
    const [_, worms, breed] = m;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `पत्तियां और मौसम रेशमकीट पालन के लिए उपयुक्त हैं। अधिकतम अनुशंसित क्षमता ${worms} रेशमकीट (${locBreed}) है।`;
    if (lang === 'kn') return `ಎಲೆಗಳು ಮತ್ತು ಹವಾಮಾನವು ಸಾಕಣೆಗೆ ಸೂಕ್ತವಾಗಿದೆ. ಗರಿಷ್ಠ ಶಿಫಾರಸು ಮಾಡಿದ ಸಾಮರ್ಥ್ಯ ${worms} ರೇಷ್ಮೆ ಹುಳುಗಳು (${locBreed}).`;
    if (lang === 'mr') return `पाने आणि हवामान संगोपनासाठी अनुकूल आहे. कमाल शिफारस केलेली क्षमता ${worms} रेशीम अळ्या (${locBreed}) आहे.`;
  }

  m = trimmed.match(/^Foliage and environmental conditions are suitable for rearing\. Maximum recommended capacity is (.+?) \((.+?)\)\.$/i);
  if (m) {
    const [_, cap, breed] = m;
    const locCap = EXACT_MAPPINGS[cap]?.[lang] || cap;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `पत्तियां और मौसम रेशमकीट पालन के लिए उपयुक्त हैं। अधिकतम अनुशंसित क्षमता ${locCap} (${locBreed}) है।`;
    if (lang === 'kn') return `ಎಲೆಗಳು ಮತ್ತು ಹವಾಮಾನವು ಸಾಕಣೆಗೆ ಸೂಕ್ತವಾಗಿದೆ. ಗರಿಷ್ಠ ಶಿಫಾರಸು ಮಾಡಿದ ಸಾಮರ್ಥ್ಯ ${locCap} (${locBreed}).`;
    if (lang === 'mr') return `पाने आणि हवामान संगोपनासाठी अनुकूल आहे. कमाल शिफारस केलेली क्षमता ${locCap} (${locBreed}) आहे.`;
  }

  m = trimmed.match(/^Proceed with rearing planning for ([\d,]+) silkworms \((.+?)\)\.$/i);
  if (m) {
    const [_, worms, breed] = m;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `${worms} रेशमकीटों (${locBreed}) के पालन की योजना के साथ आगे बढ़ें।`;
    if (lang === 'kn') return `${worms} ರೇಷ್ಮೆ ಹುಳುಗಳ (${locBreed}) ಸಾಕಣೆ ಯೋಜನೆಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ.`;
    if (lang === 'mr') return `${worms} रेशीम अळ्यांच्या (${locBreed}) संगोपन नियोजनासह पुढे जा.`;
  }

  m = trimmed.match(/^Proceed with rearing planning for (.+?) \((.+?)\)\.$/i);
  if (m) {
    const [_, cap, breed] = m;
    const locCap = EXACT_MAPPINGS[cap]?.[lang] || cap;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `${locCap} (${locBreed}) के पालन की योजना के साथ आगे बढ़ें।`;
    if (lang === 'kn') return `${locCap} (${locBreed}) ಸಾಕಣೆ ಯೋಜನೆಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ.`;
    if (lang === 'mr') return `${locCap} (${locBreed}) च्या संगोपन नियोजनासह पुढे जा.`;
  }

  m = trimmed.match(/^Significant intervention required:\s*(.+?)\s*detected on mulberry foliage\. Cull infected leaves immediately and review rearing capacity \((.+?)\)\.$/i);
  if (m) {
    const [_, cls, cap] = m;
    const locCls = EXACT_MAPPINGS[cls]?.[lang] || cls;
    const locCap = cap.replace(/(\d[\d,]*) silkworms/i, (_, n) => lang === 'hi' ? `${n} कीट` : lang === 'kn' ? `${n} ಹುಳುಗಳು` : `${n} अळ्या`);
    if (lang === 'hi') return `तत्काल हस्तक्षेप आवश्यक: शहतूत की पत्तियों पर ${locCls} पाया गया। संक्रमित पत्तियां तुरंत हटाएं और पालन क्षमता (${locCap}) की समीक्षा करें।`;
    if (lang === 'kn') return `ತಕ್ಷಣದ ಕ್ರಮ ಅಗತ್ಯ: ಎಲೆಗಳಲ್ಲಿ ${locCls} ಪತ್ತೆಯಾಗಿದೆ. ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ ಮತ್ತು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ (${locCap}) ಪರಿಶೀಲಿಸಿ.`;
    if (lang === 'mr') return `तातडीची उपाययोजना आवश्यक: तुतीच्या पाल्यावर ${locCls} आढळले. बाधित पाने त्वरित काढा आणि संगोपन क्षमता (${locCap}) तपासा.`;
  }

  m = trimmed.match(/^Foliar or climate conditions require management adjustments\. Regulate rearing shed microclimate and review leaf quality \((.+?)\)\.$/i);
  if (m) {
    const cap = m[1];
    const locCap = cap.replace(/(\d[\d,]*) silkworms/i, (_, n) => lang === 'hi' ? `${n} कीट` : lang === 'kn' ? `${n} ಹುಳುಗಳು` : `${n} अळ्या`);
    if (lang === 'hi') return `पत्ती या मौसम की स्थिति में सुधार आवश्यक है। शेड का सूक्ष्म-जलवायु नियंत्रित करें और पत्ती की गुणवत्ता की समीक्षा करें (${locCap})।`;
    if (lang === 'kn') return `ಎಲೆ ಅಥವಾ ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗೆ ನಿರ್ವಹಣಾ ಬದಲಾವಣೆ ಅಗತ್ಯವಿದೆ. ಶೆಡ್ ಹವಾಮಾನವನ್ನು ನಿಯಂತ್ರಿಸಿ ಮತ್ತು ಎಲೆಯ ಗುಣಮಟ್ಟ ಪರಿಶೀಲಿಸಿ (${locCap}).`;
    if (lang === 'mr') return `पाने किंवा हवामानाच्या स्थितीत सुधारणा आवश्यक आहे. शेडचे सूक्ष्म हवामान नियंत्रित करा आणि पाल्याची गुणवत्ता तपासा (${locCap}).`;
  }

  m = trimmed.match(/^Adjusted recommended silkworms from ([\d,]+) down to ([\d,]+) silkworms$/i);
  if (m) {
    const [_, origW, adjW] = m;
    if (lang === 'hi') return `अनुशंसित रेशमकीटों को ${origW} से घटाकर ${adjW} रेशमकीट किया गया`;
    if (lang === 'kn') return `ಶಿಫಾರಸು ಮಾಡಿದ ರೇಷ್ಮೆ ಹುಳುಗಳನ್ನು ${origW} ರಿಂದ ${adjW} ಹುಳುಗಳಿಗೆ ಇಳಿಸಲಾಗಿದೆ`;
    if (lang === 'mr') return `शिफारस केलेल्या रेशीम अळ्या ${origW} वरून ${adjW} अळ्यांपर्यंत कमी केल्या`;
  }

  m = trimmed.match(/^Compensates for ~(\d+)% culled diseased foliage, ensuring remaining silkworms do not starve\.$/i);
  if (m) {
    const pct = m[1];
    if (lang === 'hi') return `लगभग ${pct}% हटाई गई रोगग्रस्त पत्तियों की भरपाई करता है ताकि शेष रेशमकीट भूखे न रहें।`;
    if (lang === 'kn') return `ಸುಮಾರು ${pct}% ತೆಗೆದುಹಾಕಿದ ರೋಗಪೀಡಿತ ಎಲೆಗಳ ಕೊರತೆಯನ್ನು ಸರಿದೂಗಿಸುತ್ತದೆ, ಇದರಿಂದ ಹುಳುಗಳಿಗೆ ಆಹಾರ ಕೊರತೆಯಾಗುವುದಿಲ್ಲ.`;
    if (lang === 'mr') return `सुमारे ${pct}% बाजूला काढलेल्या रोगट पाल्याची भरपाई करते, जेणेकरून उर्वरित अळ्या उपाशी राहणार नाहीत.`;
  }

  m = trimmed.match(/^Capacity Recalibration: Due to foliar culling, safe rearing capacity is adjusted to ([\d,]+) silkworms\.$/i);
  if (m) {
    const adjW = m[1];
    if (lang === 'hi') return `क्षमता पुनर्गणना: रोगग्रस्त पत्तियाँ हटाने के कारण सुरक्षित पालन क्षमता ${adjW} रेशमकीट निर्धारित की गई है।`;
    if (lang === 'kn') return `ಸಾಮರ್ಥ್ಯ ಮರುಹೊಂದಾಣಿಕೆ: ಎಲೆ ಬೇರ್ಪಡಿಸುವಿಕೆಯಿಂದ ಸುರಕ್ಷಿತ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ${adjW} ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹೊಂದಿಸಲಾಗಿದೆ.`;
    if (lang === 'mr') return `क्षमता पुनर्गणना: रोगट पाने काढल्यामुळे सुरक्षित संगोपन क्षमता ${adjW} रेशीम अळ्या इतकी निश्चित केली आहे.`;
  }

  m = trimmed.match(/^Foliage and environmental conditions are suitable for rearing\. Recommended capacity is (\d+) DFLs \(~([\d,]+) silkworms\) under (.+?)\.$/i);
  if (m) {
    const [_, dfls, worms, method] = m;
    const locMethod = EXACT_MAPPINGS[method]?.[lang] || method;
    if (lang === 'hi') return `पत्तियां और मौसम रेशमकीट पालन के लिए उपयुक्त हैं। ${locMethod} के अंतर्गत अनुशंसित क्षमता ${dfls} DFLs (~${worms} कीड़े) है।`;
    if (lang === 'kn') return `ಎಲೆಗಳು ಮತ್ತು ಹವಾಮಾನವು ಸಾಕಣೆಗೆ ಸೂಕ್ತವಾಗಿದೆ. ${locMethod} ಅಡಿಯಲ್ಲಿ ಶಿಫಾರಸು ಮಾಡಿದ ಸಾಮರ್ಥ್ಯ ${dfls} DFLs (~${worms} ಹುಳುಗಳು).`;
    if (lang === 'mr') return `पाने आणि हवामान संगोपनासाठी अनुकूल आहे. ${locMethod} अंतर्गत शिफारस केलेली क्षमता ${dfls} DFLs (~${worms} अळ्या) आहे.`;
  }

  m = trimmed.match(/^Proceed with scheduled brushing of (\d+) DFLs \((.+?)\)\.$/i);
  if (m) {
    const [_, dfls, breed] = m;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `${dfls} DFLs (${locBreed}) की निर्धारित ब्रशिंग के साथ आगे बढ़ें।`;
    if (lang === 'kn') return `${dfls} DFLs (${locBreed}) ನಿಗದಿತ ಮೊಟ್ಟೆ ಸಾಕಣೆಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ.`;
    if (lang === 'mr') return `${dfls} DFLs (${locBreed}) च्या नियोजित अंडी उबवणीसह पुढे जा.`;
  }

  m = trimmed.match(/^Significant intervention required:\s*(.+?)\s*detected on mulberry foliage\. Cull infected leaves immediately and adjust rearing to (.+?) DFLs\.$/i);
  if (m) {
    const [_, cls, dfls] = m;
    const locCls = EXACT_MAPPINGS[cls]?.[lang] || cls;
    if (lang === 'hi') return `तत्काल हस्तक्षेप आवश्यक: शहतूत की पत्तियों पर ${locCls} पाया गया। संक्रमित पत्तियां तुरंत हटाएं और पालन को ${dfls} DFLs तक समायोजित करें।`;
    if (lang === 'kn') return `ತಕ್ಷಣದ ಕ್ರಮ ಅಗತ್ಯ: ಎಲೆಗಳಲ್ಲಿ ${locCls} ಪತ್ತೆಯಾಗಿದೆ. ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ ಮತ್ತು ಸಾಕಣೆಯನ್ನು ${dfls} DFLs ಗೆ ಹೊಂದಿಸಿ.`;
    if (lang === 'mr') return `तातडीची उपाययोजना आवश्यक: तुतीच्या पाल्यावर ${locCls} आढळले. बाधित पाने त्वरित काढा आणि संगोपन ${dfls} DFLs वर समायोजित करा.`;
  }

  m = trimmed.match(/^Foliar or climate conditions require management adjustments\. Regulate rearing room microclimate and review leaf quality before brushing (.+?) DFLs\.$/i);
  if (m) {
    const dfls = m[1];
    if (lang === 'hi') return `पत्ती या मौसम की स्थिति में सुधार आवश्यक है। ${dfls} DFLs शुरू करने से पहले कक्ष का तापमान नियंत्रित करें और पत्ती की गुणवत्ता जांचें।`;
    if (lang === 'kn') return `ಎಲೆ ಅಥವಾ ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗೆ ನಿರ್ವಹಣಾ ಬದಲಾವಣೆ ಅಗತ್ಯವಿದೆ. ${dfls} DFLs ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಕೋಣೆಯ ಹವಾಮಾನ ಮತ್ತು ಎಲೆಯ ಗುಣಮಟ್ಟ ಪರಿಶೀಲಿಸಿ.`;
    if (lang === 'mr') return `पाने किंवा हवामानाच्या स्थितीत सुधारणा आवश्यक आहे. ${dfls} DFLs सुरू करण्यापूर्वी खोलीचे तापमान नियंत्रित करा आणि पाल्याची गुणवत्ता तपासा.`;
  }

  m = trimmed.match(/^Integrated dashboard audit \((.+?)\)$/i);
  if (m) {
    const st = EXACT_MAPPINGS[m[1]]?.[lang] || m[1];
    if (lang === 'hi') return `एकीकृत डैशबोर्ड ऑडिट (${st})`;
    if (lang === 'kn') return `ಸಂಯೋಜಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತಪಾಸಣೆ (${st})`;
    if (lang === 'mr') return `एकात्मिक डॅशबोर्ड तपासणी (${st})`;
  }

  m = trimmed.match(/^Leaf health remained stable \('(.+?)'\)$/i);
  if (m) {
    const c = EXACT_MAPPINGS[m[1]]?.[lang] || m[1];
    if (lang === 'hi') return `पत्ती का स्वास्थ्य स्थिर रहा ('${c}')`;
    if (lang === 'kn') return `ಎಲೆಯ ಆರೋಗ್ಯ ಸ್ಥಿರವಾಗಿದೆ ('${c}')`;
    if (lang === 'mr') return `पानांचे आरोग्य स्थिर राहिले ('${c}')`;
  }

  m = trimmed.match(/^Leaf health changed from '(.+?)' to '(.+?)'$/i);
  if (m) {
    const c1 = EXACT_MAPPINGS[m[1]]?.[lang] || m[1];
    const c2 = EXACT_MAPPINGS[m[2]]?.[lang] || m[2];
    if (lang === 'hi') return `पत्ती का स्वास्थ्य '${c1}' से बदलकर '${c2}' हुआ`;
    if (lang === 'kn') return `ಎಲೆಯ ಆರೋಗ್ಯ '${c1}' ನಿಂದ '${c2}' ಕ್ಕೆ ಬದಲಾಗಿದೆ`;
    if (lang === 'mr') return `पानांचे आरोग्य '${c1}' वरून '${c2}' मध्ये बदलले`;
  }

  // --- Silkworm Rearing Capacity Dynamic Patterns ---
  m = trimmed.match(/^Uses Central Silk Board \(CSB\) Shoot Rearing standards \((.+?)\), which assume whole-shoot feeding biomass \(~15–20% higher gross weight than plucked individual leaves\)\.$/i);
  if (m) {
    const src = m[1];
    if (lang === 'hi') return `केंद्रीय रेशम बोर्ड (CSB) शाखा-पालन मानकों (${src}) का उपयोग किया गया है, जो संपूर्ण टहनी चारे पर आधारित हैं (टूटी हुई पत्तियों की तुलना में ~15–20% अधिक सकल भार)।`;
    if (lang === 'kn') return `ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಕಡ್ಡಿ ಸಾಕಣೆ ಮಾನದಂಡಗಳನ್ನು (${src}) ಬಳಸಲಾಗಿದೆ, ಇದು ಸಂಪೂರ್ಣ ಕಡ್ಡಿ ಆಹಾರ ತೂಕವನ್ನು ಆಧರಿಸಿದೆ (ಬಿಡಿ ಎಲೆಗಳಿಗಿಂತ ~15–20% ಹೆಚ್ಚು ತೂಕ).`;
    if (lang === 'mr') return `केंद्रीय रेशीम मंडळ (CSB) फांदी संगोपन मानके (${src}) वापरली आहेत, जी संपूर्ण फांदीच्या वजनावर आधारित आहेत (खुडलेल्या पानांपेक्षा ~15–20% जास्त वजन).`;
  }

  // User-defined rearing capacity explanation regexes
  m = trimmed.match(/^Leaf-Supported Capacity:\s*\(([\d.]+) kg \/ 1,100\) × 50,000 = ([\d,]+) silkworms\.$/i);
  if (m) {
    const [_, leafKg, worms] = m;
    if (lang === 'hi') return `पत्ती-समर्थित क्षमता: (${leafKg} किग्रा / 1,100) × 50,000 = ${worms} रेशमकीट।`;
    if (lang === 'kn') return `ಎಲೆ-ಆಧಾರಿತ ಸಾಮರ್ಥ್ಯ: (${leafKg} ಕೆಜಿ / 1,100) × 50,000 = ${worms} ರೇಷ್ಮೆ ಹುಳುಗಳು.`;
    if (lang === 'mr') return `पाला-आधारित क्षमता: (${leafKg} किलो / 1,100) × 50,000 = ${worms} रेशीम अळ्या.`;
  }

  m = trimmed.match(/^Space-Supported Capacity:\s*\(([\d.]+) sq ft \/ 400\) × 50,000 = ([\d,]+) silkworms\.$/i);
  if (m) {
    const [_, area, worms] = m;
    if (lang === 'hi') return `स्थान-समर्थित क्षमता: (${area} वर्ग फुट / 400) × 50,000 = ${worms} रेशमकीट।`;
    if (lang === 'kn') return `ಜಾಗ-ಆಧಾರಿತ ಸಾಮರ್ಥ್ಯ: (${area} ಚ.ಅಡಿ / 400) × 50,000 = ${worms} ರೇಷ್ಮೆ ಹುಳುಗಳು.`;
    if (lang === 'mr') return `जागा-आधारित क्षमता: (${area} चौ.फूट / 400) × 50,000 = ${worms} रेशीम अळ्या.`;
  }

  m = trimmed.match(/^Limiting Resource — Mulberry Leaf Harvest: min\(([\d,]+), ([\d,]+)\) = ([\d,]+) silkworms maximum for 1 cycle\.$/i);
  if (m) {
    const [_, lCap, sCap, rec] = m;
    if (lang === 'hi') return `सीमित संसाधन — शहतूत पत्ती फसल: min(${lCap}, ${sCap}) = 1 चक्र के लिए अधिकतम ${rec} रेशमकीट।`;
    if (lang === 'kn') return `ಮಿತಿಗೊಳಿಸುವ ಸಂಪನ್ಮೂಲ — ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಕೊಯ್ಲು: min(${lCap}, ${sCap}) = 1 ಚಕ್ರಕ್ಕೆ ಗರಿಷ್ಠ ${rec} ರೇಷ್ಮೆ ಹುಳುಗಳು.`;
    if (lang === 'mr') return `मर्यादित संसाधन — तुती पाला उत्पादन: min(${lCap}, ${sCap}) = १ चक्रासाठी कमाल ${rec} रेशीम अळ्या.`;
  }

  m = trimmed.match(/^Limiting Resource — Rearing Shed Area: min\(([\d,]+), ([\d,]+)\) = ([\d,]+) silkworms maximum for 1 cycle\.$/i);
  if (m) {
    const [_, lCap, sCap, rec] = m;
    if (lang === 'hi') return `सीमित संसाधन — पालन शेड क्षेत्र: min(${lCap}, ${sCap}) = 1 चक्र के लिए अधिकतम ${rec} रेशमकीट।`;
    if (lang === 'kn') return `ಮಿತಿಗೊಳಿಸುವ ಸಂಪನ್ಮೂಲ — ಸಾಕಣೆ ಶೆಡ್ ವಿಸ್ತೀರ್ಣ: min(${lCap}, ${sCap}) = 1 ಚಕ್ರಕ್ಕೆ ಗರಿಷ್ಠ ${rec} ರೇಷ್ಮೆ ಹುಳುಗಳು.`;
    if (lang === 'mr') return `मर्यादित संसाधन — संगोपन शेड क्षेत्रफळ: min(${lCap}, ${sCap}) = १ चक्रासाठी कमाल ${rec} रेशीम अळ्या.`;
  }

  m = trimmed.match(/^Balanced Capacity: Both leaf harvest and shed area support exactly ([\d,]+) silkworms for 1 cycle\.$/i);
  if (m) {
    const rec = m[1];
    if (lang === 'hi') return `संतुलित क्षमता: पत्ती फसल और शेड क्षेत्र दोनों 1 चक्र के लिए ठीक ${rec} रेशमकीटों का समर्थन करते हैं।`;
    if (lang === 'kn') return `ಸಮತೋಲಿತ ಸಾಮರ್ಥ್ಯ: ಎಲೆ ಕೊಯ್ಲು ಮತ್ತು ಶೆಡ್ ವಿಸ್ತೀರ್ಣ ಎರಡೂ 1 ಚಕ್ರಕ್ಕೆ ನಿಖರವಾಗಿ ${rec} ರೇಷ್ಮೆ ಹುಳುಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತವೆ.`;
    if (lang === 'mr') return `संतुलित क्षमता: तुती पाला आणि शेड क्षेत्रफळ दोन्ही १ चक्रासाठी अचूक ${rec} रेशीम अळ्यांना आधार देतात.`;
  }

  m = trimmed.match(/^Breed Context \((.+?)\): Preserved for record context only; breed selection does not change the active capacity calculation\.$/i);
  if (m) {
    const breed = EXACT_MAPPINGS[m[1]]?.[lang] || m[1];
    if (lang === 'hi') return `नस्ल संदर्भ (${breed}): केवल रिकॉर्ड संदर्भ के लिए सहेजा गया; नस्ल चयन सक्रिय क्षमता गणना को नहीं बदलता है।`;
    if (lang === 'kn') return `ತಳಿ ಸಂದರ್ಭ (${breed}): ದಾಖಲೆ ಸಂದರ್ಭಕ್ಕಾಗಿ ಮಾತ್ರ ಉಳಿಸಲಾಗಿದೆ; ತಳಿ ಆಯ್ಕೆಯು ಸಕ್ರಿಯ ಸಾಮರ್ಥ್ಯ ಲೆಕ್ಕಾಚಾರವನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.`;
    if (lang === 'mr') return `जात संदर्भ (${breed}): केवळ नोंदीच्या संदर्भासाठी जतन केले आहे; जातीच्या निवडीमुळे सक्रिय क्षमता गणना बदलत नाही.`;
  }

  m = trimmed.match(/^Leaf Resource Capacity:\s*([\d.]+) kg fresh mulberry shoots at the CSB standard of ([\d.]+) kg\/DFL \(~([\d.]+) g\/silkworm across (\d+) larvae\/DFL\) can feed up to ([\d,]+) silkworms\.$/i);
  if (m) {
    const [_, leafKg, leafPerDfl, gPerWorm, larvaePerDfl, worms] = m;
    if (lang === 'hi') return `पत्ती संसाधन क्षमता: ${leafKg} किग्रा ताज़ा शहतूत पत्तियां CSB मानक ${leafPerDfl} किग्रा/DFL (~${gPerWorm} ग्रा/कीट, ${larvaePerDfl} लार्वा/DFL) के अनुसार अधिकतम ${worms} रेशमकीटों का पालन कर सकती हैं।`;
    if (lang === 'kn') return `ಎಲೆ ಸಂಪನ್ಮೂಲ ಸಾಮರ್ಥ್ಯ: ${leafKg} ಕೆಜಿ ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು CSB ಮಾನದಂಡ ${leafPerDfl} ಕೆಜಿ/DFL (~${gPerWorm} ಗ್ರಾಂ/ಹುಳು, ${larvaePerDfl} ಹುಳುಗಳು/DFL) ಪ್ರಕಾರ ಗರಿಷ್ಠ ${worms} ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಆಹಾರ ಒದಗಿಸಬಲ್ಲವು.`;
    if (lang === 'mr') return `पाला संसाधन क्षमता: ${leafKg} किलो ताजा तुती पाला CSB प्रमाण ${leafPerDfl} किलो/DFL (~${gPerWorm} ग्रॅम/अळी, ${larvaePerDfl} अळ्या/DFL) नुसार कमाल ${worms} रेशीम अळ्यांना पुरेसा आहे.`;
  }

  m = trimmed.match(/^Rearing Space Capacity:\s*([\d.]+) sq ft rearing bed area at the CSB 5th-instar peak standard of ([\d.]+) sq ft\/DFL \(([\d.]+) sq ft\/silkworm\) can safely accommodate up to ([\d,]+) silkworms\.$/i);
  if (m) {
    const [_, sqft, sqftPerDfl, sqftPerWorm, worms] = m;
    if (lang === 'hi') return `पालन स्थान क्षमता: ${sqft} वर्ग फुट बेड क्षेत्र 5वीं अवस्था के CSB मानक ${sqftPerDfl} वर्ग फुट/DFL (${sqftPerWorm} वर्ग फुट/कीट) के अनुसार सुरक्षित रूप से अधिकतम ${worms} रेशमकीट रख सकता है।`;
    if (lang === 'kn') return `ಸಾಕಣೆ ಜಾಗದ ಸಾಮರ್ಥ್ಯ: ${sqft} ಚದರ ಅಡಿ ಹಾಸಿಗೆ ಜಾಗವು 5ನೇ ಹಂತದ CSB ಮಾನದಂಡ ${sqftPerDfl} ಚ.ಅಡಿ/DFL (${sqftPerWorm} ಚ.ಅಡಿ/ಹುಳು) ಪ್ರಕಾರ ಗರಿಷ್ಠ ${worms} ರೇಷ್ಮೆ ಹುಳುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹಿಡಿದಿಡಬಲ್ಲದು.`;
    if (lang === 'mr') return `संगोपन जागा क्षमता: ${sqft} चौ.फूट बेड क्षेत्र ५ व्या अवस्थेच्या CSB प्रमाण ${sqftPerDfl} चौ.फूट/DFL (${sqftPerWorm} चौ.फूट/अळी) नुसार कमाल ${worms} रेशीम अळ्या सुरक्षितपणे सामावून घेऊ शकते.`;
  }

  m = trimmed.match(/^Limiting Factor — Mulberry Leaf Availability: Leaf capacity \(([\d,]+) silkworms\) is lower than bed space capacity \(([\d,]+) silkworms\)\. Limiting population to ([\d,]+) silkworms prevents late-age starvation and leaves ~([\d.]+) sq ft of spare floor buffer\.$/i);
  if (m) {
    const [_, lWorms, sWorms, recWorms, spareSqft] = m;
    if (lang === 'hi') return `सीमित कारक — शहतूत पत्ती की उपलब्धता: पत्ती क्षमता (${lWorms} कीट) स्थान क्षमता (${sWorms} कीट) से कम है। संख्या को ${recWorms} कीटों तक सीमित रखने से अंतिम अवस्था में भुखमरी नहीं होगी और ~${spareSqft} वर्ग फुट अतिरिक्त स्थान बचेगा।`;
    if (lang === 'kn') return `ಮಿತಿಗೊಳಿಸುವ ಅಂಶ — ಎಲೆಯ ಲಭ್ಯತೆ: ಎಲೆ ಸಾಮರ್ಥ್ಯ (${lWorms} ಹುಳುಗಳು) ಜಾಗದ ಸಾಮರ್ಥ್ಯಕ್ಕಿಂತ (${sWorms} ಹುಳುಗಳು) ಕಡಿಮೆಯಿದೆ. ಸಂಖ್ಯೆಯನ್ನು ${recWorms} ಹುಳುಗಳಿಗೆ ಮಿತಿಗೊಳಿಸುವುದರಿಂದ ಹಸಿವಿನ ಕೊರತೆ ತಪ್ಪುತ್ತದೆ ಮತ್ತು ~${spareSqft} ಚ.ಅಡಿ ಹೆಚ್ಚುವರಿ ಜಾಗ ಉಳಿಯುತ್ತದೆ.`;
    if (lang === 'mr') return `मर्यादित घटक — तुती पाल्याची उपलब्धता: पाल्याची क्षमता (${lWorms} अळ्या) जागेच्या क्षमतेपेक्षा (${sWorms} अळ्या) कमी आहे. संख्या ${recWorms} अळ्यांपर्यंत मर्यादित ठेवल्यास शेवटच्या अवस्थेत उपासमार टळते आणि ~${spareSqft} चौ.फूट अतिरिक्त जागा शिल्लक राहते.`;
  }

  m = trimmed.match(/^Limiting Factor — Rearing Bed Floor Space: Bed space capacity \(([\d,]+) silkworms\) is lower than leaf capacity \(([\d,]+) silkworms\)\. Limiting population to ([\d,]+) silkworms prevents bed overcrowding and Grasserie\/Flacherie disease risk, leaving ~([\d.]+) kg surplus leaf\.$/i);
  if (m) {
    const [_, sWorms, lWorms, recWorms, spareLeaf] = m;
    if (lang === 'hi') return `सीमित कारक — पालन बेड स्थान: स्थान क्षमता (${sWorms} कीट) पत्ती क्षमता (${lWorms} कीट) से कम है। संख्या को ${recWorms} कीटों तक सीमित रखने से भीड़भाड़ और ग्रासरी/फ्लेचरी रोग का जोखिम टलता है, तथा ~${spareLeaf} किग्रा पत्ती अतिरिक्त बचती है।`;
    if (lang === 'kn') return `ಮಿತಿಗೊಳಿಸುವ ಅಂಶ — ನೆಲದ ಜಾಗ: ಜಾಗದ ಸಾಮರ್ಥ್ಯ (${sWorms} ಹುಳುಗಳು) ಎಲೆ ಸಾಮರ್ಥ್ಯಕ್ಕಿಂತ (${lWorms} ಹುಳುಗಳು) ಕಡಿಮೆಯಿದೆ. ಸಂಖ್ಯೆಯನ್ನು ${recWorms} ಹುಳುಗಳಿಗೆ ಮಿತಿಗೊಳಿಸುವುದರಿಂದ ದಟ್ಟಣೆ ಮತ್ತು ರೋಗಗಳ ಅಪಾಯ ತಪ್ಪುತ್ತದೆ ಹಾಗೂ ~${spareLeaf} ಕೆಜಿ ಎಲೆ ಹೆಚ್ಚುವರಿಯಾಗಿ ಉಳಿಯುತ್ತದೆ.`;
    if (lang === 'mr') return `मर्यादित घटक — संगोपन जागा: जागेची क्षमता (${sWorms} अळ्या) पाल्याच्या क्षमतेपेक्षा (${lWorms} अळ्या) कमी आहे. संख्या ${recWorms} अळ्यांपर्यंत मर्यादित ठेवल्यास गर्दी व ग्रासरी/फ्लेचरी रोगाचा धोका टळतो आणि ~${spareLeaf} किलो पाला शिल्लक राहतो.`;
  }

  m = trimmed.match(/^Balanced Resource Allocation: Both mulberry leaf supply and rearing bed floor space align cleanly at ([\d,]+) silkworms \(~([\d.]+) DFLs\) for (.+?)\.$/i);
  if (m) {
    const [_, recWorms, dfls, breed] = m;
    const locBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `संतुलित संसाधन वितरण: शहतूत पत्ती और बेड स्थान दोनों ${locBreed} के लिए ${recWorms} रेशमकीटों (~${dfls} DFLs) पर पूरी तरह संतुलित हैं।`;
    if (lang === 'kn') return `ಸಮತೋಲಿತ ಸಂಪನ್ಮೂಲ: ${locBreed} ತಳಿಗೆ ಎಲೆ ಮತ್ತು ಜಾಗ ಎರಡೂ ${recWorms} ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ (~${dfls} DFLs) ಸರಿಯಾಗಿ ಹೊಂದಿಕೆಯಾಗಿವೆ.`;
    if (lang === 'mr') return `संतुलित संसाधन नियोजन: ${locBreed} साठी तुती पाला आणि संगोपन जागा दोन्ही ${recWorms} अळ्यांवर (~${dfls} DFLs) उत्तमरीत्या संतुलित आहेत.`;
  }

  m = trimmed.match(/^Recommended rearing capacity changed by ([+\-\d,]+) silkworms$/i);
  if (m) {
    const delta = m[1];
    if (lang === 'hi') return `अनुशंसित रेशमकीट पालन क्षमता में ${delta} कीटों का परिवर्तन हुआ`;
    if (lang === 'kn') return `ಶಿಫಾರಸು ಮಾಡಿದ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯದಲ್ಲಿ ${delta} ಹುಳುಗಳ ಬದಲಾವಣೆಯಾಗಿದೆ`;
    if (lang === 'mr') return `शिफारस केलेल्या संगोपन क्षमतेमध्ये ${delta} अळ्यांचा बदल झाला`;
  }

  // Climate advisory notes for Rearing Capacity
  if (trimmed.includes('High ambient temperature') || trimmed.includes('Low ambient temperature') || trimmed.includes('Low humidity') || trimmed.includes('High humidity')) {
    let out = trimmed;
    if (lang === 'hi') {
      out = out
        .replace(/High ambient temperature \(([\d.]+)°C > 30°C\): Ensure active cross-ventilation and cooling inside the rearing shed\./gi, 'उच्च परिवेशीय तापमान ($1°C > 30°C): पालन शेड के अंदर सक्रिय क्रॉस-वेंटिलेशन और शीतलन सुनिश्चित करें।')
        .replace(/Low ambient temperature \(([\d.]+)°C < 22°C\): Feeding slows down and the cycle duration may extend\./gi, 'कम परिवेशीय तापमान ($1°C < 22°C): भोजन की गति धीमी हो जाती है और चक्र की अवधि बढ़ सकती है।')
        .replace(/Low humidity \(([\d.]+)% < 60%\): Fresh mulberry leaves dry faster; harvest early and cover chawki beds\./gi, 'कम आर्द्रता ($1% < 60%): ताज़ा शहतूत पत्तियाँ जल्दी सूखती हैं; सुबह जल्दी तोड़ें और चाकी बेड ढककर रखें।')
        .replace(/High humidity \(([\d.]+)% > 85%\): Maintain hygiene and airflow to guard against fungal infection\./gi, 'उच्च आर्द्रता ($1% > 85%): फंगल संक्रमण से बचाव के लिए स्वच्छता और वायु प्रवाह बनाए रखें।')
        .replace(/High ambient temperature \(([\d.]+)°C > 30°C\): Provide active cross-ventilation or cooling and avoid dense crowding during 5th instar\./gi, 'उच्च परिवेशीय तापमान ($1°C > 30°C): सक्रिय क्रॉस-वेंटिलेशन या शीतलन प्रदान करें और 5वीं अवस्था में भीड़भाड़ से बचें।')
        .replace(/Low ambient temperature \(([\d.]+)°C < 22°C\): Larval feeding slows down and crop cycle may extend by 3–5 days; maintain leaf reserve\./gi, 'कम परिवेशीय तापमान ($1°C < 22°C): लार्वा भोजन की गति धीमी हो जाती है और फसल चक्र 3–5 दिन बढ़ सकता है; अतिरिक्त पत्ती भंडार रखें।')
        .replace(/High humidity \(([\d.]+)% > 85%\): Elevated fungal Muscardine risk; dust beds with slaked lime during molt\./gi, 'उच्च आर्द्रता ($1% > 85%): फंगल मस्कार्डिन का जोखिम अधिक है; मोल्ट के दौरान बुझा चूना छिड़कें।');
      return out;
    }
    if (lang === 'kn') {
      out = out
        .replace(/High ambient temperature \(([\d.]+)°C > 30°C\): Ensure active cross-ventilation and cooling inside the rearing shed\./gi, 'ಅಧಿಕ ತಾಪಮಾನ ($1°C > 30°C): ಸಾಕಣೆ ಶೆಡ್ ಒಳಗೆ ಗಾಳಿ ಸಂಚಾರ ಮತ್ತು ತಂಪಾಗಿಸುವ ವ್ಯವಸ್ಥೆ ಮಾಡಿ.')
        .replace(/Low ambient temperature \(([\d.]+)°C < 22°C\): Feeding slows down and the cycle duration may extend\./gi, 'ಕಡಿಮೆ ತಾಪಮಾನ ($1°C < 22°C): ಹುಳುಗಳ ಆಹಾರ ಸೇವನೆ ನಿಧಾನವಾಗಿ ಚಕ್ರದ ಅವಧಿ ವಿಸ್ತರಿಸಬಹುದು.')
        .replace(/Low humidity \(([\d.]+)% < 60%\): Fresh mulberry leaves dry faster; harvest early and cover chawki beds\./gi, 'ಕಡಿಮೆ ತೇವಾಂಶ ($1% < 60%): ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಬೇಗ ಒಣಗುತ್ತವೆ; ಬೇಗ ಕೊಯ್ದು ಚಾಕಿ ಹಾಸಿಗೆಗಳನ್ನು ಮುಚ್ಚಿ.')
        .replace(/High humidity \(([\d.]+)% > 85%\): Maintain hygiene and airflow to guard against fungal infection\./gi, 'ಅಧಿಕ ತೇವಾಂಶ ($1% > 85%): ಶಿಲೀಂಧ್ರ ಸೋಂಕಿನಿಂದ ರಕ್ಷಿಸಲು ಸ್ವಚ್ಛತೆ ಮತ್ತು ಗಾಳಿ ಸಂಚಾರ ಕಾಪಾಡಿ.')
        .replace(/High ambient temperature \(([\d.]+)°C > 30°C\): Provide active cross-ventilation or cooling and avoid dense crowding during 5th instar\./gi, 'ಅಧಿಕ ತಾಪಮಾನ ($1°C > 30°C): ಉತ್ತಮ ಗಾಳಿ ಸಂಚಾರ ಅಥವಾ ತಂಪಾಗಿಸುವ ವ್ಯವಸ್ಥೆ ಮಾಡಿ ಮತ್ತು 5ನೇ ಹಂತದಲ್ಲಿ ದಟ್ಟಣೆ ತಪ್ಪಿಸಿ.')
        .replace(/Low ambient temperature \(([\d.]+)°C < 22°C\): Larval feeding slows down and crop cycle may extend by 3–5 days; maintain leaf reserve\./gi, 'ಕಡಿಮೆ ತಾಪಮಾನ ($1°C < 22°C): ಹುಳುಗಳ ಆಹಾರ ಸೇವನೆ ನಿಧಾನವಾಗಿ ಬೆಳೆ ಅವಧಿ 3–5 ದಿನ ವಿಸ್ತರಿಸಬಹುದು; ಹೆಚ್ಚುವರಿ ಎಲೆ ಕಾಯ್ದಿರಿಸಿ.')
        .replace(/High humidity \(([\d.]+)% > 85%\): Elevated fungal Muscardine risk; dust beds with slaked lime during molt\./gi, 'ಅಧಿಕ ತೇವಾಂಶ ($1% > 85%): ಮಸ್ಕಾರ್ಡಿನ್ ಶಿಲೀಂಧ್ರ ರೋಗದ ಅಪಾಯ ಹೆಚ್ಚು; ಪೊರೆ ಬಿಡುವಾಗ ಸುಣ್ಣದ ಪುಡಿ ಸಿಂಪಡಿಸಿ.');
      return out;
    }
    if (lang === 'mr') {
      out = out
        .replace(/High ambient temperature \(([\d.]+)°C > 30°C\): Ensure active cross-ventilation and cooling inside the rearing shed\./gi, 'जास्त तापमान ($1°C > 30°C): संगोपन शेडमध्ये खेळती हवा आणि थंडावा ठेवा.')
        .replace(/Low ambient temperature \(([\d.]+)°C < 22°C\): Feeding slows down and the cycle duration may extend\./gi, 'कमी तापमान ($1°C < 22°C): अळ्यांचे खाणे मंदावते आणि चक्राचा कालावधी वाढू शकतो.')
        .replace(/Low humidity \(([\d.]+)% < 60%\): Fresh mulberry leaves dry faster; harvest early and cover chawki beds\./gi, 'कमी आर्द्रता ($1% < 60%): ताजा तुती पाला लवकर सुकतो; सकाळी लवकर तोडून चाकी बेड झाकून ठेवा.')
        .replace(/High humidity \(([\d.]+)% > 85%\): Maintain hygiene and airflow to guard against fungal infection\./gi, 'जास्त आर्द्रता ($1% > 85%): बुरशीजन्य संसर्गापासून बचावासाठी स्वच्छता आणि हवा खेळती ठेवा.')
        .replace(/High ambient temperature \(([\d.]+)°C > 30°C\): Provide active cross-ventilation or cooling and avoid dense crowding during 5th instar\./gi, 'जास्त तापमान ($1°C > 30°C): खेळती हवा किंवा थंडावा ठेवा आणि ५ व्या अवस्थेत गर्दी टाळा.')
        .replace(/Low ambient temperature \(([\d.]+)°C < 22°C\): Larval feeding slows down and crop cycle may extend by 3–5 days; maintain leaf reserve\./gi, 'कमी तापमान ($1°C < 22°C): अळ्यांचे खाणे मंदावते आणि संगोपन कालावधी 3–5 दिवसांनी वाढू शकतो; पाल्याचा साठा ठेवा.')
        .replace(/High humidity \(([\d.]+)% > 85%\): Elevated fungal Muscardine risk; dust beds with slaked lime during molt\./gi, 'जास्त आर्द्रता ($1% > 85%): मस्कार्डिन बुरशीचा धोका जास्त आहे; कात टाकताना विझलेल्या चुन्याची फवारणी करा.');
      return out;
    }
  }

  // HTTP 429 rate-limit messages
  m = trimmed.match(/^Too many requests(?: for (.+?))?\. Please wait (\d+) seconds before submitting more queries\.$/i);
  if (m) {
    const secs = m[2];
    if (lang === 'hi') return `बहुत अधिक अनुरोध प्राप्त हुए हैं। कृपया पुनः प्रयास करने से पहले ${secs} सेकंड प्रतीक्षा करें।`;
    if (lang === 'kn') return `ಹೆಚ್ಚು ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮುಂದುವರಿಯುವ ಮೊದಲು ${secs} ಸೆಕೆಂಡುಗಳ ಕಾಲ ನಿರೀಕ್ಷಿಸಿ.`;
    if (lang === 'mr') return `खूप जास्त विनंत्या पाठवल्या आहेत. कृपया पुढील विनंती करण्यापूर्वी ${secs} सेकंद प्रतीक्षा करा.`;
  }

  // Safe fallback: return original text if no match found
  return text;
}

/**
 * Localizes an array of backend strings
 */
export function localizeBackendArray(list, lang) {
  if (!Array.isArray(list)) return [];
  return list.map((item) => localizeBackendText(item, lang));
}

// Aliases for convenience
export { localizeBackendText as translateBackend, localizeBackendArray as translateBackendList };
```

### `src/lib/translations.js`

```javascript
export const translations = {
  "en": {
    "nav": {
      "title": "SILKMITRA AI",
      "tagline": "Your Intelligent Companion for Sericulture",
      "home": "Home",
      "ourStory": "Our Story",
      "dashboard": "Dashboard",
      "leafAnalysis": "Leaf Analysis",
      "climate": "Climate",
      "climateAnalysis": "Climate Analysis",
      "yield": "Rearing Capacity",
      "yieldPrediction": "Silkworm Rearing Capacity",
      "rearingCapacity": "Rearing Capacity",
      "howItWorks": "How It Works",
      "about": "About SILKMITRA",
      "startAnalysis": "Analyze a Leaf",
      "selectLanguage": "Change Language",
      "docs": "API Docs",
      "openStudio": "Open Leaf Studio",
      "analyzeLeaf": "Analyze Leaf",
      "backendConnected": "FastAPI Sericulture Backend Connected (Port 8001)",
      "backendDisconnected": "Backend Disconnected",
      "toggleMenu": "Toggle Navigation Menu",
      "offlineShort": "Off"
    },
    "hero": {
      "badge": "LIVING MULBERRY GARDEN",
      "title": "Where Every Leaf",
      "titleHighlight": "Tells a Story",
      "headline": "Where Every Leaf Tells a Story",
      "supportingText": "Intelligent insights for healthier mulberry, smarter silkworm rearing, and better-informed sericulture decisions.",
      "primaryButton": "Explore SILKMITRA",
      "secondaryButton": "Analyze a Leaf",
      "tagLeaf": "Mulberry Leaf Intelligence",
      "tagClimate": "Sericulture Microclimate",
      "tagRecommendations": "Explainable Capacity",
      "silkwormTooltip": "Bombyx mori — Voracious 5th-instar larva consuming fresh foliage",
      "liveCvScanner": "● LIVE CV SCANNER",
      "exgIndex": "ExG Index:",
      "tapToLaunch": "Tap to Launch Leaf Analysis Studio",
      "habitat": "Silkworm Habitat",
      "foraging": "Active Foraging",
      "titlePart1": "Where Every Leaf",
      "bombyxInstar": "Bombyx mori (5th Instar)"
    },
    "aboutSection": {
      "badge": "CHAPTER 01 • OUR STORY",
      "titlePart1": "Where Living Nature Meets",
      "titlePart2": "Intelligent Agriculture",
      "subtitle": "Sericulture is a delicate art spanning five millennia. SILKMITRA AI bridges the timeless intuition of Indian silk rearers with non-invasive computer vision and live meteorological intelligence.",
      "imageCaption": "Bombyx mori — 5th Instar Feeding",
      "imageLocation": "Ramanagara, Karnataka",
      "narrativeP1": "A single batch of 100 Disease-Free Layings (DFLs) demands over 1,150 kilograms of fresh, tender mulberry leaves and strictly controlled rearing room temperatures.",
      "narrativeP2": "Even minor miscalculations in leaf moisture or ambient temperature can trigger deadly silkworm diseases such as Flacherie or Muscardine, devastating an entire harvest.",
      "narrativeP3": "SILKMITRA AI safeguards this investment by continuously analyzing leaf chlorophyll reflectance, calculating rearing bed capacity, and streaming real-time climate alerts before stress occurs.",
      "stat1Value": "10,000×",
      "stat1Label": "Weight increase from hatch to 5th-instar mature larva",
      "stat2Value": "900–1500m",
      "stat2Label": "Continuous silk fibroin filament spun per cocoon",
      "challengeTitle": "The Sericulture Challenge",
      "challengeSubtitle": "Silkworm rearing demands extreme precision. Rearers often face:",
      "challenge1": "Unpredictable crop failure due to contaminated or nutritionally deficient mulberry foliage.",
      "challenge2": "Underfeeding or leaf waste resulting from imprecise Disease-Free Layings (DFLs) calculations.",
      "challenge3": "Sudden heat stress or humidity spikes causing lethal flacherie or grasserie outbreaks.",
      "challenge4": "Limited real-time access to scientific sericulture extension officers during critical 5th-instar growth.",
      "solutionTitle": "The SILKMITRA AI Solution",
      "solutionSubtitle": "A transparent, non-invasive agronomic copilot uniting:",
      "solution1": "Instant computer vision leaf quality indexing without proprietary hardware.",
      "solution2": "Real meteorological synchronization via hyper-local open weather forecasts.",
      "solution3": "Central Silk Board agronomic formulas for precise DFL and spacing planning.",
      "solution4": "100% explainable mathematical steps without unverified black-box claims.",
      "techStackTitle": "Implemented Technologies",
      "roadmapTitle": "Limitations & Future Scope",
      "roadmapDesc": "Current image analysis evaluates surface chlorophyll reflectance and foliar texture. The yield model uses an agronomic benchmark approximation. Regional field extension guidance remains recommended.",
      "techBackend": "FastAPI (Python 3.14) running RESTful microservices.",
      "techCV": "YOLOv8 foliar lesion localization & 48-D SVM clinical diagnosis.",
      "techML": "CSB/CSRTI resource-constrained silkworm rearing capacity engine & 48-D foliar SVM classifier.",
      "techMeteorology": "Open-Meteo live API integration for district & GPS weather.",
      "techFrontend": "Next.js 16 with Webpack, modern CSS, and multilingual support.",
      "techTitleBackend": "Backend:",
      "techTitleCV": "Computer Vision:",
      "techTitleML": "Machine Learning:",
      "techTitleMeteorology": "Meteorology:",
      "techTitleFrontend": "Frontend:",
      "imageAlt": "5th-instar Bombyx mori silkworms feeding on fresh mulberry foliage in rearing trays"
    },
    "sericultureChronicle": {
      "badge": "SECTION 02 • THE SILK JOURNEY",
      "title": "From Mulberry Leaf to Golden Silk",
      "subtitle": "Explore the four-stage metamorphosis of Bombyx mori and the scientific care required at every sericulture phase.",
      "chapter": "CHAPTER",
      "stages": [
        {
          "id": "chawki",
          "chapter": "CHAPTER I",
          "phase": "CHAWKI NURSERY (1ST – 2ND INSTAR)",
          "title": "Tender Mulberry Nurture & Microclimate Care",
          "lead": "In the neonatal chawki phase, delicate newly-hatched silkworms require tender, succulent mulberry leaves and rigorously controlled microclimates.",
          "details": [
            {
              "label": "Optimal Temperature",
              "value": "27°C – 28°C"
            },
            {
              "label": "Relative Humidity",
              "value": "85% – 90%"
            },
            {
              "label": "Leaf Cut Specification",
              "value": "0.5 – 1.0 cm chopped tender leaves"
            },
            {
              "label": "CSB Feeding Rate",
              "value": "15 – 20 kg leaf / 100 DFLs"
            }
          ],
          "description": "Careful temperature vigilance and paraffin paper bed covers prevent neonate dehydration. Healthy chawki rearing lays the physiological foundation for uniform molting and heavy cocoon yields.",
          "shortLabel": "CHAWKI",
          "alt": "5th-instar silkworm caterpillars feeding on fresh green mulberry leaves in rearing trays"
        },
        {
          "id": "voracious",
          "chapter": "CHAPTER II",
          "phase": "LATE AGE REARING (3RD – 5TH INSTAR)",
          "title": "Foliage Metabolism & Exponential Growth",
          "lead": "During the 5th instar, silkworm larvae consume over 85% of their total lifetime mulberry biomass in just seven days.",
          "details": [
            {
              "label": "Optimal Temperature",
              "value": "24°C – 26°C"
            },
            {
              "label": "Relative Humidity",
              "value": "70% – 75%"
            },
            {
              "label": "Biomass Requirement",
              "value": "~1,150 kg fresh shoots / 100 DFLs"
            },
            {
              "label": "Weight Multiplier",
              "value": "10,000x increase from hatch"
            }
          ],
          "description": "Shoot rearing racks with wide spacing allow optimal ventilation. High chlorophyll and leaf moisture (>70%) are critical to fuel the rapid expansion of the caterpillar's paired silk glands.",
          "shortLabel": "LATE AGE",
          "alt": "Lush green sericulture mulberry plantation with neat rows under morning mist and dawn sunbeams"
        },
        {
          "id": "chandrike",
          "chapter": "CHAPTER III",
          "phase": "COCOON MOUNTAGE (SPINNING STAGE)",
          "title": "The Art of Chandrike Spinning",
          "lead": "When silkworms turn golden-translucent, they cease feeding and mount traditional bamboo Chandrikes to spin protective cocoons.",
          "details": [
            {
              "label": "Spinning Duration",
              "value": "48 – 72 continuous hours"
            },
            {
              "label": "Figure-8 Motion",
              "value": "Over 300,000 head movements"
            },
            {
              "label": "Filament Length",
              "value": "900 – 1,500 meters per cocoon"
            },
            {
              "label": "Filament Protein",
              "value": "Fibroin core (75%) + Sericin gum (25%)"
            }
          ],
          "description": "The mature silkworm extrudes liquid silk from its spinneret, which solidifies into twin fibroin filaments upon contact with air, creating an architecturally flawless, breathable cocoon shell.",
          "shortLabel": "CHANDRIKE",
          "alt": "Pristine white and lustrous golden-yellow silk cocoons nestled on bamboo chandrike mountage"
        },
        {
          "id": "reeling",
          "chapter": "CHAPTER IV",
          "phase": "HARVEST & REELING (RAW SILK)",
          "title": "Harvesting the Shimmering Natural Fiber",
          "lead": "Grade-A cocoons are harvested on the 6th to 8th day after spinning, sorted by shell ratio and unreeled into glistening raw silk hanks.",
          "details": [
            {
              "label": "Commercial Renditta",
              "value": "5.5 – 7.5 kg fresh cocoon / 1 kg silk"
            },
            {
              "label": "Tensile Strength",
              "value": "Comparable to steel of equal diameter"
            },
            {
              "label": "Luster & Reflectance",
              "value": "Prismatic triangular fibroin cross-section"
            },
            {
              "label": "Silk Grades",
              "value": "3A to 4A International Standard"
            }
          ],
          "description": "Floating in tempered basins, the sericin gum softens, allowing fine filaments from 6 to 8 cocoons to be combined into a single unified silk thread of extraordinary luster, strength, and softness.",
          "shortLabel": "REELING",
          "alt": "Artisanal silk reeling with shimmering raw golden and pearl silk filaments unspooling onto spools"
        }
      ],
      "analyzeFeedCta": "Analyze Mulberry Feed",
      "estimateHarvestCta": "Calculate Rearing Capacity ↗"
    },
    "features": {
      "badge": "INTEGRATED CAPABILITIES",
      "title": "Integrated Sericulture Intelligence",
      "subtitle": "Four dedicated modules engineered to optimize your rearing harvest at every step.",
      "leafTitle": "Leaf Analysis Studio",
      "leafDesc": "Non-invasive computer vision extracts Excess Green Index (ExG), green leaf coverage, and chlorophyll health metrics.",
      "climateTitle": "Microclimate Synchronization",
      "climateDesc": "Live hyper-local weather tracking temperature and humidity thresholds critical for silkworm health.",
      "yieldTitle": "Cocoon Yield Estimation",
      "yieldDesc": "Empirical machine learning benchmark estimating expected green cocoon harvest output from leaf biomass.",
      "recomTitle": "Explainable Capacity",
      "recomDesc": "Rule-based Central Silk Board agronomic calculator estimating optimal DFL brushings and bed space.",
      "exploreModule": "Explore Module",
      "tagCv": "Computer Vision",
      "tagMeteo": "Live Meteorology",
      "tagMl": "Capacity Formula",
      "tagAgronomy": "Explainable Agronomy"
    },
    "howItWorks": {
      "badge": "SECTION 05 • HOW SILKMITRA WORKS",
      "title": "How SILKMITRA AI Works",
      "subtitle": "A transparent botanical computer vision pipeline designed for sericulture precision.",
      "step1Title": "1. Upload Leaf Image",
      "step1Desc": "Provide a clear top-down photograph of your mulberry leaves. Supports JPEG, PNG, and WebP images up to 5 MB.",
      "step2Title": "2. Image Processing & Enhancement",
      "step2Desc": "Backend validation inspects image resolution, removes background noise, and prepares color channels across RGB and HSV spectra.",
      "step3Title": "3. Feature Extraction (ExG & HSV)",
      "step3Desc": "Extracts Excess Green Index (ExG = 2G - R - B), green leaf coverage ratio, and dominant pigment frequencies via Pillow & NumPy.",
      "step4Title": "4. Health & Quality Analysis",
      "step4Desc": "Interprets chlorophyll density, flags discoloration or chlorosis risks, and confirms feeding suitability for young silkworms.",
      "step5Title": "5. Explainable Guidance",
      "step5Desc": "Review personalized recommendations detailing exact feed, spacing, and microclimate needs.",
      "step6Title": "6. Actionable Rearing Support",
      "step6Desc": "Clear, transparent results are presented to help farmers optimize feed, prevent disease, and maximize silk returns.",
      "separateModulesTitle": "Separate Analytical Modules:",
      "separateModulesDesc": "Please note that Environmental Climate Analysis (fetching live Open-Meteo meteorological data) and Silkworm Rearing Capacity Prediction (using validated Central Silk Board & CSRTI Mysuru equations) function as independent analytical modules. You can query each module separately or synthesize them for end-to-end rearing intelligence.",
      "stepLabel": "Step",
      "step1Detail": "Supports JPEG, PNG, and WebP formats up to 5 MB.",
      "step2Detail": "Executed via Pillow and NumPy algorithms on the FastAPI backend.",
      "step3Detail": "Farmers can query by district or enable browser GPS detection to assess real-time silkworm thermal stress.",
      "step4Detail": "Inputs include estimated leaf biomass (kg), tray bed floor area (sq ft), silkworm breed, and ambient climate variables.",
      "step5Detail": "Identifies whether your upcoming batch is constrained primarily by leaf supply or rearing tray area.",
      "step6Detail": "Includes clear notices separating physical sensor observations from statistical machine learning approximations.",
      "modularArchitectureTitle": "Modular Architecture Notice",
      "modularArchitectureDesc": "SILKMITRA AI is engineered with modular analytical separation. You can run Leaf Analysis solely with photographs, check Climate Observations without entering farm numbers, or calculate Silkworm Rearing Capacity independently using your leaf and floor-space resources."
    },
    "workspace": {
      "sectionTitle": "Sericulture Analysis Workspace",
      "sectionSubtitle": "Run comprehensive visual and climatic analysis for your mulberry garden in one unified studio.",
      "uploadHeading": "1. Mulberry Leaf Photograph Input",
      "dragDropText": "Drag & drop your leaf image here, or",
      "browseButton": "Browse Device Files",
      "cameraButton": "📸 Take Photo with Camera",
      "photoTip": "Tip: Place 1 clear leaf on a flat surface in daylight and keep camera steady.",
      "offlineError": "Network unreachable. Please check your connection or try again.",
      "supportsText": "Supports JPEG, PNG, WebP (Max 5 MB)",
      "selectedImage": "Selected Photo:",
      "changeImage": "Change",
      "removeImage": "Remove",
      "farmInputsHeading": "2. Farm Rearing Parameters",
      "leafQuantityLabel": "Available Mulberry Leaf Harvest (kg)",
      "leafQuantityHint": "Total fresh leaf biomass estimated for the upcoming 25-30 day rearing cycle.",
      "spaceLabel": "Rearing Bed / Tray Space (sq ft)",
      "spaceHint": "Total clean tray floor area available for late-age (5th-instar) silkworms.",
      "breedLabel": "Silkworm Hybrid Strain",
      "breedHint": "Commercial hybrid variety being reared on your farm.",
      "locationLabel": "Sericulture District / Location",
      "useGpsButton": "📍 Detect Farm GPS",
      "detectingGps": "Detecting farm GPS coordinates...",
      "analyzeButton": "🌿 Run Complete AI Analysis",
      "analyzingButton": "Analyzing Garden Inputs...",
      "backendOffline": "Backend server is currently offline. Recommendations will use client approximations.",
      "fastApiConnecting": "FastAPI Backend Connecting:",
      "validationUnsupported": "Unsupported file format. Please upload a clear JPEG, PNG, or WebP photo of your mulberry leaf."
    },
    "leafSection": {
      "heading": "Visual Leaf Quality Analysis",
      "supportingText": "Assess chlorophyll intensity, surface discoloration, and non-green pigment ratios directly from your field photos.",
      "dragDropText": "Drag & drop your leaf image here, or",
      "browseButton": "Browse Device Files",
      "cameraButton": "📸 Take Photo with Camera",
      "photoTip": "Tip: Place 1 clear leaf on a flat surface in daylight and keep camera steady.",
      "offlineError": "Network unreachable. Please check your connection or try again.",
      "supportsText": "Supports JPEG, PNG, WebP (Max 5 MB)",
      "selectedImage": "Selected Photo:",
      "changeImage": "Change",
      "removeImage": "Remove",
      "scanningNotice": "Live CV scanner evaluating chlorophyll reflectance",
      "scannerActive": "Visual Scanner Active",
      "cvNotice": "Computer Vision Notice:",
      "decodedRes": "Decoded Resolution",
      "greenCoverage": "GREEN COVERAGE",
      "chlorophyllSpectrum": "Chlorophyll Spectrum",
      "exgIndex": "EXG INDEX",
      "normalizedExg": "Normalized 2G - R - B",
      "nonGreenRatio": "NON-GREEN RATIO",
      "chlorosisShadow": "Chlorosis / Shadow",
      "hsvHueCenter": "HSV HUE CENTER",
      "saturation": "Saturation:",
      "dominantSwatches": "Dominant Extracted Pigment Swatches:",
      "cvObservations": "Computer Vision Observations:",
      "validationUnsupported": "Unsupported file format. Please upload a clear JPEG, PNG, or WebP photo of your mulberry leaf.",
      "validationSizeExceeded": "Image exceeds the 5 MB limit. Please select a compressed photo.",
      "diseaseDiagnosisTitle": "Mulberry Foliage Disease Diagnosis",
      "diseaseDiagnosisSubtitle": "48-D Multi-Feature Support Vector Machine (97.21% Benchmark Accuracy)",
      "silkwormSafety": "Silkworm Feeding Safety",
      "safeToFeed": "SAFE FOR SILKWORMS",
      "safeInstars": "All Instars (Chawki & Late Age)",
      "unsafeToFeed": "HAZARDOUS FOR SILKWORMS",
      "unsafeInstars": "Do Not Feed 1st–4th Instars",
      "causalPathogen": "Causal Pathogen:",
      "diagnosticConfidence": "Confidence",
      "treatmentAdvisory": "Pathological Treatment Advisory:",
      "classProbabilities": "Class Probability Distribution",
      "healthyLabel": "Healthy Foliage",
      "leafRustLabel": "Leaf Rust (Cerotelium fici)",
      "leafSpotLabel": "Leaf Spot (Cercospora moricola)",
      "benchmarkAccuracy": "97.21% Accuracy",
      "twoStageTitle": "Two-Stage Vision Architecture",
      "twoStageSubtitle": "Stage 1 (YOLO Spatial Localization) ➔ Stage 2 (SVM 48-D Clinical Pathology)",
      "stage1Title": "Stage 1: Spatial Localization (YOLOv8)",
      "stage2Title": "Stage 2: Clinical Classification (48-D SVM)",
      "annotatedFoliar": "Annotated Foliar Image (Spatial ROI Overlay)",
      "boxNormalizedTip": "Boxes scaled via coordinate normalization",
      "noFocalLesions": "No focal lesion clusters localized.",
      "noFocalLesionsDesc": "The leaf surface is free of localized necrosis or pustule clusters above the detection threshold. The entire leaf blade was forwarded directly to Stage 2 for holistic 48-D spectrometry.",
      "clickBoxTip": "Tip: Click on any orange bounding box above to inspect its regional classification.",
      "auxDescriptors": "Auxiliary Computer Vision Descriptors (LBP, Histograms, Morphology)",
      "lbpTextureTitle": "LBP Micro-Texture (P=8, R=1)",
      "colorHistTitle": "Multi-Channel Histograms",
      "contourMorphTitle": "Contour Morphology",
      "opencvPreTitle": "OpenCV Preprocessing",
      "regionLabel": "Region",
      "dominantVisual": "Dominant visual feature:",
      "peakConfidence": "with peak confidence of",
      "yoloNote": "Note: YOLO localizes spatial candidate boundaries only. Certified disease diagnosis is performed by the 48-D SVM pipeline below.",
      "visualFeaturesComputed": "Visual Features Computed",
      "dominantPigments": "Dominant Pigments:",
      "observationLabel": "Observation:",
      "awaitingImage": "Awaiting Leaf Image",
      "awaitingImageDesc": "Select an image on the left and click 'Analyze Leaf Color & Health' to compute chlorophyll indices.",
      "extractingPigments": "Extracting Leaf Pigments...",
      "analyzeBtn": "Analyze Leaf Color & Health",
      "inconclusive": "INCONCLUSIVE — CONSULT EXPERT",
      "inconclusiveDesc": "Do Not Feed Without Extension Verification",
      "visualReflectanceFeatures": "Visual Reflectance & Explainable Features:",
      "recommendedNextAction": "Recommended Next Action:",
      "pathologicalLimitations": "Model Boundaries & Sericulture Pathological Limitations:",
      "greenCoverageRatio": "GREEN COVERAGE RATIO",
      "chlorophyllAreaDesc": "Chlorophyll presence across leaf area",
      "excessGreenIndex": "EXCESS GREEN INDEX (ExG)",
      "normalizedReflectanceDesc": "Normalized reflectance: 2G - R - B",
      "dominantSurfacePigments": "Dominant Surface Pigments:",
      "observationMorphology": "OBSERVATION & MORPHOLOGY:",
      "preliminaryNoticeTitle": "Preliminary Image Analysis Notice:",
      "preliminaryNoticeDesc": "This feature evaluates visual chlorophyll reflectance and surface discoloration indices using computer vision. It provides non-invasive decision support and cannot replace laboratory pathology or certified diagnosis by a Sericulture Extension Officer (SEO).",
      "uniformChlorophyllDesc": "Uniform chlorophyll distribution across leaf blade. Suitable for silkworm feeding.",
      "resolutionLabel": "Resolution:",
      "formatLabel": "Format:",
      "fileSizeLabel": "File Size:",
      "pillowCvChip": "Pillow & NumPy CV",
      "badge": "SECTION 02 • MULBERRY LEAF ANALYSIS",
      "description": "Assess chlorophyll intensity, surface discoloration, and non-green pigment ratios directly from your field photos.",
      "spectrumDesc": "Chlorophyll reflectance, HSV spectrum & discoloration index",
      "uploadInstruction": "Leaf Photograph Input",
      "uploadSubtext": "JPEG, PNG, or WebP (Maximum 5 MB)",
      "buttonAnalyze": "Analyze Leaf Color & Health",
      "roiExperimentalBadge": "Candidate Foliar Lesions (ROI) • Experimental Computer Vision Localization",
      "regionsLabel": "Regions",
      "pending": "Pending",
      "yoloAlt": "Uploaded mulberry leaf with YOLO bounding box overlay",
      "previewAlt": "Uploaded mulberry leaf preview",
      "previewUnavailable": "Image preview unavailable",
      "identifiedPrefix": "Identified",
      "identifiedSuffix": "on the foliage surface.",
      "awaitingSvm": "Awaiting SVM feature classification...",
      "uniformityLabel": "Uniformity:",
      "roughnessLabel": "Roughness:",
      "peakHueLabel": "Peak Hue:",
      "grBalanceLabel": "G/R Balance:",
      "hueEntropyLabel": "Hue Entropy:",
      "solidityLabel": "Solidity:",
      "compactnessLabel": "Compactness:",
      "otsuLabel": "Otsu Threshold:",
      "edgeDensityLabel": "Edge Density:",
      "leafPixelRatioLabel": "Leaf Pixel Ratio:",
      "demoMode": "DEMO MODE",
      "selectImageFirst": "Please select or drop a mulberry leaf image first.",
      "analyzeFailed": "Failed to analyze leaf image."
    },
    "climateSection": {
      "heading": "Microclimate & Environmental Suitability",
      "supportingText": "Real-time atmospheric temperature, relative humidity, and precipitation monitoring for healthy silkworm cocoon rearing.",
      "optimalTemp": "Optimal: 23° - 28°C",
      "optimalHumidity": "Optimal: 70% - 85%",
      "liveBadge": "LIVE METEOROLOGICAL MONITORING",
      "gpsButton": "Sync Local Farm Weather",
      "station": "Station",
      "source": "Source",
      "temperature": "TEMPERATURE",
      "humidity": "HUMIDITY",
      "condition": "CONDITION",
      "windSpeed": "WIND SPEED",
      "precipitation": "Precipitation:",
      "naturalVentilation": "Natural Bed Ventilation",
      "microclimateAdvisory": "Microclimate Agronomic Analysis:",
      "liveTimestamp": "Live Meteorological Feed • Timestamp:",
      "gpsAcquired": "GPS Acquired:",
      "gpsError": "Location access was denied or timed out. Defaulting to selected district.",
      "gpsNotSupported": "Geolocation is not supported by your browser. Please select district manually.",
      "selectDistrict": "Select District / Station:",
      "stabilityHeading": "Atmospheric Stability & Thermal Safety Range",
      "outdoorNoticeTitle": "Outdoor Ambient vs Rearing House Note:",
      "outdoorNoticeText": "Readings reflect regional meteorological observations. Inside the silkworm rearing house, microclimate must be proactively regulated using air circulation, wet gunny curtains, or room warmers to match instar thresholds.",
      "lowHumidityAlertTitle": "CRITICAL LOW HUMIDITY WARNING:",
      "lowHumidityAlertText": "Ambient relative humidity is below 60%. Outdoor dryness causes rapid foliar withering and feeding rejection. Protect chawki beds under paraffin paper and maintain rearing room humidity with wet gunny curtains!",
      "chawkiTitle": "Chawki (1st & 2nd Instar)",
      "lateAgeTitle": "Late Age (4th & 5th Instar)",
      "chawkiNorms": "26-28°C • 80-85% RH (Tender chopped leaves under paraffin paper)",
      "lateAgeNorms": "24-26°C • 70-75% RH (Whole shoots with active cross-ventilation)",
      "sourceLive": "Live Meteorological Feed (Open-Meteo)",
      "sourceCached": "Cached Observations",
      "sourceOffline": "District Historical Benchmark (Offline Fallback)",
      "detectGps": "Detect Farm GPS",
      "csbBenchmarksTitle": "Central Silk Board (CSB) Microclimate Benchmarks",
      "csbBenchmarksDesc": "Silkworms (Bombyx mori) are delicate poikilothermic insects. Temperature and relative humidity directly regulate digestive enzyme secretions, larval growth rate, cocoon filament length, and mortality risks.",
      "optimalZone": "✓ OPTIMAL ZONE (23°C – 28°C)",
      "optimalZoneDesc": "Fosters rapid leaf consumption, high cocoon shell ratio, and lowest disease incidence. Maintain humidity at 70% – 85% during young chawki stages and 70% – 75% during 5th instar.",
      "suboptimalZone": "⚠ SUBOPTIMAL (20°C – 23°C / 28°C – 31°C)",
      "suboptimalZoneDesc": "Sub-23°C slows metabolism and extends larval duration by 3-5 days. Above 28°C accelerates dehydration. Ensure proper cross-ventilation, wet gunny bags, or room cooling.",
      "criticalStressZone": "✕ CRITICAL STRESS (>31°C or <18°C)",
      "criticalStressZoneDesc": "High temperature combined with >85% humidity triggers grasserie and flacherie bacterial outbreaks. Immediate thermal mitigation and bed lime dusting are mandatory.",
      "syncing": "Syncing...",
      "refreshObservations": "Refresh Observations",
      "badge": "SECTION 03 • ENVIRONMENTAL CLIMATE ANALYSIS",
      "calm": "Calm",
      "kmhUnit": "km/h",
      "fetchFailed": "Failed to retrieve live climate observations."
    },
    "yieldSection": {
      "featureTitle": "Silkworm Rearing Capacity",
      "heading": "How Many Silkworms Should I Rear?",
      "supportingText": "Calculate the maximum recommended silkworms for 1 rearing cycle using your available mulberry leaf harvest and shed floor area.",
      "badge": "AI-BASED SILKWORM REARING CAPACITY PREDICTION",
      "modelArchitecture": "Calculation Engine:",
      "projectedHarvest": "MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)",
      "silkwormsUnit": "INDIVIDUAL SILKWORMS",
      "equivalentDflsLabel": "Equivalent Layings (at 450 larvae/DFL):",
      "predictionRange": "Resource-Bound Range:",
      "inputBasis": "Input Summary:",
      "freshLeafBiomass": "mulberry leaf",
      "floorSpaceSummary": "shed area",
      "sqftUnit": "sq ft",
      "breed": "Breed:",
      "limitingFactorLabel": "Limiting Factor:",
      "limitingTag": "Limiting",
      "leafCapacityTitle": "Leaf-Supported Capacity",
      "spaceCapacityTitle": "Space-Supported Capacity",
      "leafNormSummary": "Formula: (Leaf kg / 1,100) × 50,000",
      "spaceNormSummary": "Formula: (Shed Area sq ft / 400) × 50,000",
      "explanationTitle": "Explanation of the Recommendation:",
      "climateAdvisoryLabel": "🌡️ Microclimate Advisory:",
      "awaitingInputsMsg": "Enter available mulberry leaf harvest (kg), rearing shed area (sq ft), and silkworm breed to compute capacity.",
      "benchmarkValidation": "Resource Constraint Verification:",
      "testBatches": "Test Batches:",
      "rigorNotice": "Calculation Notice:",
      "paramsHeading": "Farm Resources & Silkworm Breed Parameters",
      "leafInputLabel": "Available Mulberry Leaf Harvest (kg):",
      "spaceInputLabel": "Rearing Shed Floor Area (sq ft):",
      "breedLabel": "Silkworm Breed / Race:",
      "tempLabel": "Ambient Rearing Temperature (°C):",
      "humidityLabel": "Relative Humidity (%):",
      "calculateButton": "Predict Silkworm Rearing Capacity",
      "mae": "MAE:",
      "rmse": "RMSE:",
      "r2": "R² Score:",
      "benchmarkBaseline": "Formula Baseline:",
      "experimentalNotice": "📘 USER-DEFINED CALCULATION NOTICE:",
      "limitationsTitle": "Important Assumptions & Limitations:",
      "availableLeafLabel": "Available Mulberry Leaf (kg):",
      "biomassHelp": "Total fresh mulberry leaf harvest available for 1 rearing cycle (1,100 kg reference baseline).",
      "floorSpaceLabel": "Rearing Shed Floor Area (sq ft):",
      "floorSpaceHelp": "Total available rearing shed floor area in sq ft (400 sq ft reference baseline).",
      "breedCrossbreed": "Crossbreed (PM x CSR2) — Hardy & Popular",
      "breedBivoltine": "Bivoltine (FC1 x FC2) — High Grade Silk",
      "breedCsr": "Bivoltine Double Hybrid (CSR2 x CSR4)",
      "breedCrossbreedFull": "Crossbreed (PM x CSR2) — Hardy multivoltine hybrid",
      "breedBivoltineFull": "Bivoltine (FC1 x FC2) — High-grade commercial silk",
      "breedCsrFull": "Bivoltine Double Hybrid (CSR2 x CSR4) — High-yield hybrid",
      "breedHelp": "Stored for record context; breed selection does not alter this active capacity formula.",
      "breedNote": "Selected breed is stored for context; breed selection does not change this active calculation.",
      "executingRegression": "Calculating Resource Capacity...",
      "calculateBtn": "Predict Silkworm Rearing Capacity",
      "targetMicroclimate": "Optional Microclimate Advisory (°C / % RH):",
      "tempPlaceholder": "Temp °C",
      "humidityPlaceholder": "Humidity %",
      "roomMicroclimateHelp": "Rearing room temperature and humidity for thermal/moisture alerts.",
      "regressionNoticeTitle": "User-Defined Calculation & ML Readiness Notice:",
      "regressionNoticeDesc": "Recommendations follow the active user-defined calculation rule: floor(min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)). This rule is not yet independently validated with field cocoon harvest data, and no supervised ML model was trained on synthetic records.",
      "benchmarkBaselineDesc": "User-defined rearing capacity rule active.",
      "egLeafPlaceholder": "e.g. 1100",
      "egSpacePlaceholder": "e.g. 400",
      "invalidLeafQty": "Please enter a valid mulberry leaf quantity between 1 and 100,000 kg.",
      "invalidFloorSpace": "Please enter a valid rearing shed floor area between 1 and 100,000 sq ft.",
      "invalidTemperature": "Please enter a valid rearing room temperature between 10°C and 45°C.",
      "invalidHumidity": "Please enter a valid relative humidity between 20% and 100%.",
      "predictFailed": "Failed to calculate silkworm rearing capacity."
    },
    "recommendationsSection": {
      "heading": "Smart Rearing Guidance & Capacity",
      "supportingText": "Calculate the maximum silkworms for 1 cycle from available mulberry leaf harvest and shed floor area, pinpoint limiting resources, and view environmental guidance.",
      "badge": "USER-DEFINED CAPACITY & ADVISORY ENGINE",
      "csbStandards": "User-Defined Rearing Capacity Calculation Rule",
      "recommendedBrushings": "TECHNICAL DFL REFERENCE",
      "dflsUnit": "DFLs",
      "dflsDesc": "Disease-Free Layings (~450 eggs/DFL)",
      "totalLarvae": "MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)",
      "larvaeDesc": "Floor of min((Leaf kg / 1,100) × 50,000, (Shed Area sq ft / 400) × 50,000)",
      "recommendedAction": "Recommended Agronomic Action:",
      "climateAdvisoryTitle": "Climate Advisory:",
      "traySpaceConstraint": "Limiting Constraint: Shed Floor Area",
      "leafBiomassConstraint": "Limiting Constraint: Leaf Harvest",
      "thermalClimateConstraint": "Limiting Constraint: Thermal Climate",
      "calculatorHeading": "Farm Capacity Parameters",
      "calculateButton": "Calculate Rearing Capacity",
      "breedAndMethod": "SILKWORM BREED CONTEXT",
      "userFormulaSummary": "min((Leaf kg / 1,100) × 50,000, (Area sq ft / 400) × 50,000)",
      "chawkiStageTitle": "CHAWKI STAGE (1st–2nd INSTAR)",
      "lateAgeTitle": "LATE AGE (4th–5th INSTAR)",
      "chawkiLeafDesc": "kg leaf (4%)",
      "chawkiDetails": "High moisture tender chopped leaves under cover",
      "lateAgeLeafDesc": "kg leaf (87%)",
      "lateAgeDetails": "Peak feeding: 5th instar consumes 70% alone",
      "dailyFeedingSchedule": "Daily Feeding Schedule:",
      "mathAuditTitle": "CALCULATION EXPLANATION (USER-DEFINED RULE)",
      "farmGuidanceTitle": "Important Formula Scope & Operational Notes:",
      "norm": "Norm:",
      "kgPerDfl": "kg/DFL",
      "sqftPerDfl": "sq ft/DFL",
      "fetchFailed": "Failed to generate rearing recommendations."
    },
    "results": {
      "title": "Analysis Results & Farm Intelligence",
      "leafCardTitle": "Mulberry Leaf Pigmentation & Botanical Indices",
      "climateCardTitle": "Live Sericulture Microclimate Status",
      "yieldCardTitle": "Cocoon Harvest Yield Estimation",
      "recomCardTitle": "Silkworm Rearing Capacity",
      "explanationTitle": "Why This Recommendation? (Transparent Calculation Steps)",
      "statusTag": "System Status",
      "optimal": "Optimal Microclimate",
      "suboptimal": "Suboptimal Microclimate",
      "challenging": "Thermal / Humidity Stress",
      "missingInfoTitle": "Missing Information Required",
      "limitationsTitle": "Methodology Notice & Limitations",
      "noResultsYet": "No analysis has been run yet. Select your district or upload a leaf photo and click 'Run Complete AI Analysis' above.",
      "explanationSubtitle": "User-Defined Formula Mathematical Breakdown"
    },
    "footer": {
      "aboutTitle": "About SILKMITRA AI",
      "aboutDesc": "An AI-assisted sericulture decision support platform bridging computer vision, machine learning benchmarks, and Central Silk Board agronomic principles.",
      "quickLinks": "Quick Navigation",
      "techTitle": "Technology Architecture",
      "techDesc": "Powered by FastAPI, Scikit-learn, Next.js, and Open-Meteo meteorological API.",
      "educationalNotice": "Academic & Demonstration Disclaimer: This application provides data-driven decision support and benchmark approximations. Always consult your regional Sericulture Extension Officer (SEO) for certified field recommendations.",
      "rights": "All rights reserved. SILKMITRA AI.",
      "builtForFarmers": "Built for Silk Farmers",
      "csbFramework": "Central Silk Board Framework",
      "farmerSupport": "Farmer Support & Extension",
      "supportQuestion": "Have questions regarding mulberry leaf discoloration or silkworm rearing batches?",
      "regionalHubs": "Ramanagara & Regional Sericulture Hubs",
      "fastApiDocs": "FastAPI Interactive Documentation ↗",
      "handcraftedTag": "Handcrafted with botanical passion for sericulture rearers.",
      "contactExtension": "Contact & Extension",
      "educationalNoticeTitle": "Educational & Field Research Notice:"
    },
    "common": {
      "analyze": "Analyze",
      "calculate": "Calculate",
      "predict": "Predict",
      "loading": "Loading...",
      "error": "Error",
      "success": "Success",
      "change": "Change",
      "remove": "Remove",
      "retry": "Retry",
      "na": "N/A"
    },
    "dashboard": {
      "title": "Farmer Decision Support Dashboard",
      "subtitle": "Unified Sericulture Intelligence • Leaf Health • Ambient Microclimate • Rearing Capacity",
      "tabActionPlan": "Daily Action Plan",
      "tabAssistant": "AI Assistant",
      "tabHistory": "History & Compare",
      "statusTitle": "OVERALL FARM HEALTH STATUS",
      "cardLeafTitle": "LEAF CONDITION",
      "cardClimateTitle": "AMBIENT CLIMATE",
      "cardCapacityTitle": "REARING CAPACITY",
      "cardYieldTitle": "RESOURCE BREAKDOWN",
      "awaitingLeaf": "Awaiting Leaf Scan",
      "awaitingClimate": "Awaiting Climate Sync",
      "awaitingCapacity": "Awaiting Calculation",
      "awaitingYield": "Awaiting Breakdown",
      "leafLabel": "Leaf:",
      "spaceLabel": "Space:",
      "immediatePriority": "Immediate Priority Actions for Today:",
      "stageChecklist": "STAGE-WISE FARM CHECKLIST:",
      "crossModuleTitle": "Coupled Agronomic Reasoning & Cross-Module Insights:",
      "defaultFeedingAction": "Proceed with scheduled feeding of your silkworm batch.",
      "defaultHygieneAction": "Maintain clean rearing bed conditions and remove uneaten stem residues.",
      "uploadLeafToAnalyze": "Upload mulberry leaf to analyze",
      "syncingClimate": "Syncing local microclimate",
      "calculateCapacity": "Calculate rearing capacity",
      "forecastYield": "Estimate rearing population",
      "worms": "worms",
      "range": "Range",
      "experimental": "Experimental",
      "why": "Why:",
      "extensionAlert": "Extension Officer Alert:",
      "analyzingParams": "Analyzing current farm parameters across leaf health, ambient weather, and rearing capacity...",
      "approvedFeeding": "Approved for silkworm feeding",
      "standardSpacing": "Standard rearing spacing maintained",
      "leafQualityReasoning": "Chlorophyll coverage and ExG index indicate nutritious foliage for silk gland accretion.",
      "microclimateReasoning": "Ambient temperatures are within the 23-28°C physiological sweet spot for Bombyx mori.",
      "optimalFocus": "Optimal Focus",
      "synced": "Synced",
      "shootRearing": "Shoot Rearing"
    },
    "assistantSection": {
      "title": "Sericulture Knowledge Assistant",
      "subtitle": "Central Silk Board (CSB) & CSRTI Mysuru Verified Agronomic Guidance",
      "badge": "Research Backed • CSB Guidelines",
      "commonQuestions": "Common Farmer Questions:",
      "inputPlaceholder": "Ask any question about silkworm diseases, chawki rearing, temperature regulation, or DFL capacity...",
      "sendButton": "Send",
      "thinking": "Consulting Knowledge Base...",
      "agronomicRationale": "Agronomic Rationale:",
      "practicalSteps": "Practical Action Steps:",
      "extensionConsultation": "Extension Consultation Recommended:",
      "csbGuidance": "Central Silk Board Guidance",
      "errorComm": "Failed to communicate with Sericulture Assistant.",
      "defaultSources": "Central Silk Board (CSB) & CSRTI Mysuru Technical Bulletins"
    },
    "historySection": {
      "title": "Farmer Analysis History & Comparison",
      "subtitle": "Anonymous Local Persistence • Zero GPS / PII Capture • Side-by-Side Parameter Trajectory",
      "select1": "Select 1st Session",
      "select2": "Select 2nd Session",
      "compareBtn": "Compare Sessions",
      "errSelectTwo": "Please select two distinct sessions to compare.",
      "errSelectDifferent": "Please select two different sessions to evaluate comparison trajectory.",
      "errCompareFailed": "Failed to compare sessions.",
      "noSessions": "No sessions saved yet. Analyze a leaf or compute rearing capacity on the dashboard to start logging sessions.",
      "refreshBtn": "Refresh History",
      "compareTitle": "Compare Two Historical Sessions:",
      "oneSessionAvailable": "1 session record available on disk. Complete another leaf scan or rearing calculation to enable comparative analysis.",
      "comparisonTrajectory": "Comparison Trajectory:",
      "sideBySideAudit": "Side-by-Side Audit",
      "summaryPrefix": "Summary:",
      "paramProvenance": "Parameter & Provenance",
      "sessionA": "Session A",
      "sessionB": "Session B",
      "leafConditionRow": "Leaf Foliar Condition",
      "svmClassifier": "AI 48-D SVM Classifier",
      "leafBiomassRow": "Available Leaf Biomass",
      "farmerManualInput": "Farmer Manual Input",
      "rearingCapacityRow": "Recommended Rearing Capacity",
      "csbFormula": "CSB Rearing Formula",
      "cocoonYieldRow": "Recommended Silkworm Population",
      "yieldModelRow": "CSB Rearing Capacity Engine",
      "legacyArchiveTag": "Legacy Yield Archive",
      "climateRow": "Ambient Temperature & Humidity",
      "weatherApiRow": "Open-Meteo Weather API",
      "recentRecords": "Recent Persisted Anonymous Records",
      "refreshingBtn": "Refreshing...",
      "comparingBtn": "Comparing..."
    }
  },
  "hi": {
    "nav": {
      "title": "सिल्कमित्र AI",
      "tagline": "रेशम कीट पालन के लिए आपका बुद्धिमान साथी",
      "home": "होम",
      "ourStory": "हमारी कहानी",
      "dashboard": "डैशबोर्ड",
      "leafAnalysis": "पत्ती विश्लेषण",
      "climate": "जलवायु",
      "climateAnalysis": "जलवायु विश्लेषण",
      "yield": "पालन क्षमता",
      "yieldPrediction": "रेशमकीट पालन क्षमता",
      "rearingCapacity": "पालन क्षमता",
      "howItWorks": "यह कैसे काम करता है",
      "about": "सिल्कमित्र के बारे में",
      "startAnalysis": "पत्ती का विश्लेषण करें",
      "selectLanguage": "भाषा चुनें",
      "docs": "API दस्तावेज़",
      "openStudio": "स्टूडियो खोलें",
      "analyzeLeaf": "पत्ती जांचें",
      "backendConnected": "FastAPI रेशमकीट बैकएंड जुड़ा हुआ है (पोर्ट 8001)",
      "backendDisconnected": "बैकएंड डिस्कनेक्टेड है",
      "toggleMenu": "नेविगेशन मेनू खोलें/बंद करें",
      "offlineShort": "बंद"
    },
    "hero": {
      "badge": "प्राकृतिक शहतूत उद्यान",
      "title": "जहाँ हर पत्ती",
      "titleHighlight": "कहती है एक कहानी",
      "headline": "जहाँ हर पत्ती कहती है एक कहानी",
      "supportingText": "स्वस्थ शहतूत, बेहतर रेशमकीट पालन और सटीक निर्णयों के लिए आपका बुद्धिमान सहायक।",
      "primaryButton": "सिल्कमित्र देखें",
      "secondaryButton": "पत्ती का विश्लेषण करें",
      "tagLeaf": "शहतूत पत्ती गुणवत्ता",
      "tagClimate": "सूक्ष्म जलवायु विश्लेषण",
      "tagRecommendations": "वैज्ञानिक पालन क्षमता",
      "silkwormTooltip": "बॉम्बिक्स मोरी — 5वीं अवस्था का रेशमकीट ताज़ा पत्तियां खाते हुए",
      "liveCvScanner": "● लाइव CV स्कैनर",
      "exgIndex": "ExG इंडेक्स:",
      "tapToLaunch": "पत्ती विश्लेषण स्टूडियो खोलने के लिए टैप करें",
      "habitat": "रेशमकीट आवास",
      "foraging": "सक्रिय पोषण",
      "titlePart1": "जहाँ हर पत्ती",
      "bombyxInstar": "बॉम्बिक्स मोरी (5वां चरण)"
    },
    "aboutSection": {
      "badge": "अध्याय 01 • हमारी कहानी",
      "titlePart1": "जहाँ प्रकृति से मिलती है",
      "titlePart2": "आधुनिक कृषि तकनीक",
      "subtitle": "रेशम उत्पादन पांच सहस्राब्दियों पुरानी एक सूक्ष्म कला है। सिल्कमित्र AI पारंपरिक किसान अनुभव को कंप्यूटर विज़न और वास्तविक मौसम विज्ञान से जोड़ता है।",
      "imageCaption": "बॉम्बिक्स मोरी — 5वीं अवस्था में पोषण",
      "imageLocation": "रामनगर, कर्नाटक",
      "narrativeP1": "100 रोगमुक्त रेशम अंडों (DFLs) के एक बैच के लिए 1,150 किलोग्राम से अधिक ताज़ा, कोमल शहतूत पत्तों और नियंत्रित तापमान की आवश्यकता होती है।",
      "narrativeP2": "पत्तियों की नमी या तापमान में थोड़ी सी भी चूक से फ्लेचरी या मस्कार्डिन जैसी घातक बीमारियां हो सकती हैं, जिससे पूरी फसल नष्ट हो सकती है।",
      "narrativeP3": "सिल्कमित्र AI पत्तियों के क्लोरोफिल का विश्लेषण करके, ट्रे क्षमता की गणना करके और समय पर जलवायु चेतावनी देकर इस निवेश की रक्षा करता है।",
      "stat1Value": "10,000×",
      "stat1Label": "अंडे से 5वीं अवस्था के परिपक्व कीट तक वजन में वृद्धि",
      "stat2Value": "900–1500 मी",
      "stat2Label": "प्रति कोकून काता गया अखंड रेशमी धागा",
      "challengeTitle": "रेशम पालन की चुनौतियां",
      "challengeSubtitle": "रेशम कीट पालन में अत्यंत सावधानी की आवश्यकता होती है। किसानों की समस्याएं:",
      "challenge1": "दूषित या पोषक तत्वहीन शहतूत के पत्तों के कारण अप्रत्याशित फसल हानि।",
      "challenge2": "गलत DFLs गणना के कारण पत्तों की कमी या अत्यधिक बर्बादी।",
      "challenge3": "अचानक तापमान या आर्द्रता बढ़ने से फ्लेचरी और ग्रासरी बीमारियों का फैलना।",
      "challenge4": "5वीं अवस्था के महत्वपूर्ण समय में रेशम विस्तार अधिकारियों तक तुरंत पहुंच न होना।",
      "solutionTitle": "सिल्कमित्र AI का समाधान",
      "solutionSubtitle": "एक पारदर्शी, किसान-अनुकूल डिजिटल सहायक:",
      "solution1": "बिना किसी महंगे उपकरण के तुरंत पत्ती गुणवत्ता का विश्लेषण।",
      "solution2": "स्थानीय मौसम पूर्वानुमान के साथ वास्तविक समय का समन्वय।",
      "solution3": "केंद्रीय रेशम बोर्ड (CSB) के वैज्ञानिक सूत्रों पर आधारित क्षमता नियोजन।",
      "solution4": "100% पारदर्शी गणितीय गणनाएं बिना किसी अस्पष्ट दावे के।",
      "techStackTitle": "कार्यान्वित प्रौद्योगिकियां",
      "roadmapTitle": "सीमाएं और भविष्य की रूपरेखा",
      "roadmapDesc": "वर्तमान छवि विश्लेषण पत्तियों की सतह के क्लोरोफिल और संरचना का मूल्यांकन करता है। उपज मॉडल एक बेंचमार्क अनुमान का उपयोग करता है। क्षेत्रीय विस्तार अधिकारियों का मार्गदर्शन अनुशंसित है।",
      "techBackend": "फास्टएपीआई (पायथन 3.14) रेस्टफुल माइक्रोसर्विसेस।",
      "techCV": "YOLOv8 घाव पहचान एवं 48-डी एसवीएम रोग निदान।",
      "techML": "सत्यापित CSB/CSRTI रेशमकीट पालन क्षमता इंजन एवं 48-डी पत्ती एसवीएम वर्गीकरण।",
      "techMeteorology": "ज़िला और जीपीएस मौसम हेतु ओपन-मेटियो सजीव एपीआई।",
      "techFrontend": "वेबपैक, आधुनिक सीएसएस और बहुभाषी समर्थन के साथ नेक्स्ट.जेएस 16।",
      "techTitleBackend": "बैकएंड:",
      "techTitleCV": "कंप्यूटर विज़न:",
      "techTitleML": "मशीन लर्निंग:",
      "techTitleMeteorology": "मौसम विज्ञान:",
      "techTitleFrontend": "फ्रंटएंड:",
      "imageAlt": "पालन ट्रे में ताज़े शहतूत के पत्तों को खाते हुए 5वें चरण के रेशमकीट"
    },
    "sericultureChronicle": {
      "badge": "खंड 02 • रेशम यात्रा",
      "title": "शहतूत की पत्ती से सुनहरे रेशम तक",
      "subtitle": "बॉम्बिक्स मोरी के चार चरणों का कायापलट और रेशम उत्पादन के प्रत्येक चरण में आवश्यक वैज्ञानिक देखभाल।",
      "chapter": "अध्याय",
      "stages": [
        {
          "id": "chawki",
          "chapter": "अध्याय I",
          "phase": "चाकी पालन (पहला व दूसरा चरण)",
          "title": "कोमल शहतूत पोषण और सूक्ष्म-जलवायु देखभाल",
          "lead": "चाकी अवस्था में नन्हें, नाजुक रेशमकीटों को कोमल, रसदार शहतूत पत्तियों और नियंत्रित सूक्ष्म-जलवायु की आवश्यकता होती है।",
          "details": [
            {
              "label": "आदर्श तापमान",
              "value": "27°C – 28°C"
            },
            {
              "label": "सापेक्ष आर्द्रता",
              "value": "85% – 90%"
            },
            {
              "label": "पत्ती कटाई माप",
              "value": "0.5 – 1.0 सेमी कटी हुई कोमल पत्तियां"
            },
            {
              "label": "CSB आहार दर",
              "value": "15 – 20 किलो पत्ती / 100 DFLs"
            }
          ],
          "description": "सटीक तापमान और पैराफिन पेपर से ढकने से नन्हें कीटों में पानी की कमी नहीं होती। स्वस्थ चाकी पालन से कीट समान रूप से त्वचा बदलते हैं और भारी कोकून बनते हैं।",
          "shortLabel": "चाकी",
          "alt": "पालन ट्रे में ताज़े हरे शहतूत के पत्तों को खाते हुए रेशमकीट"
        },
        {
          "id": "voracious",
          "chapter": "अध्याय II",
          "phase": "बड़ी अवस्था का पालन (3रा – 5वां चरण)",
          "title": "तीव्र आहार उपापचय और असाधारण वृद्धि",
          "lead": "5वीं अवस्था के दौरान रेशमकीट अपने पूरे जीवनकाल का 85% से अधिक पत्ता केवल सात दिनों में खा जाते हैं।",
          "details": [
            {
              "label": "आदर्श तापमान",
              "value": "24°C – 26°C"
            },
            {
              "label": "सापेक्ष आर्द्रता",
              "value": "70% – 75%"
            },
            {
              "label": "बायोमास आवश्यकता",
              "value": "~1,150 किलो ताज़ा पत्ते / 100 DFLs"
            },
            {
              "label": "वजन वृद्धि गुणक",
              "value": "जन्म से 10,000 गुना वृद्धि"
            }
          ],
          "description": "खुले रैक और उचित दूरी से हवा का संचार बना रहता है। पत्तियों में उच्च क्लोरोफिल और 70% से अधिक नमी रेशम ग्रंथियों के तीव्र विकास के लिए आवश्यक है।",
          "shortLabel": "बड़ी उम्र",
          "alt": "सुबह की धूप और कोहरे में कतारबद्ध हरा-भरा शहतूत का बागान"
        },
        {
          "id": "chandrike",
          "chapter": "अध्याय III",
          "phase": "कोकून बंधाई (कताई अवस्था)",
          "title": "चंद्रिका पर कोकून कताई की कला",
          "lead": "जब रेशमकीट सुनहरे-पारदर्शी हो जाते हैं, तो वे खाना बंद कर देते हैं और कोकून बनाने के लिए बांस की चंद्रिका पर चढ़ते हैं।",
          "details": [
            {
              "label": "कताई की अवधि",
              "value": "48 – 72 लगातार घंटे"
            },
            {
              "label": "8-आकार गति",
              "value": "3,00,000 से अधिक सिर की हरकतें"
            },
            {
              "label": "धागे की लंबाई",
              "value": "900 – 1,500 मीटर प्रति कोकून"
            },
            {
              "label": "रेशम प्रोटीन",
              "value": "फ़ाइब्रॉइन कोर (75%) + सेरिसिन गोंद (25%)"
            }
          ],
          "description": "परिपक्व रेशमकीट अपने मुख-छिद्र से तरल रेशम छोड़ता है, जो हवा के संपर्क में आते ही जुड़वां धागों में ठोस होकर सुंदर, सांस लेने योग्य कोकून कवच बनाता है।",
          "shortLabel": "चंद्रिके",
          "alt": "बांस के चंद्रिके पर चमकदार सफेद और सुनहरे रेशम के कोकून"
        },
        {
          "id": "reeling",
          "chapter": "अध्याय IV",
          "phase": "तुड़ाई और रीलिंग (कच्चा रेशम)",
          "title": "चमकदार प्राकृतिक रेशे की प्राप्ति",
          "lead": "कताई के 6 से 8 दिन बाद श्रेणी-ए कोकून की तुड़ाई की जाती है और उन्हें चमकदार कच्चे रेशम के लच्छों में काता जाता है।",
          "details": [
            {
              "label": "व्यावसायिक रेंडिटा",
              "value": "5.5 – 7.5 किलो कोकून / 1 किलो रेशम"
            },
            {
              "label": "तनन शक्ति",
              "value": "समान व्यास के स्टील के बराबर मजबूत"
            },
            {
              "label": "चमक व परावर्तन",
              "value": "त्रिकोणीय प्रिज्म संरचना"
            },
            {
              "label": "रेशम ग्रेड",
              "value": "3A से 4A अंतर्राष्ट्रीय मानक"
            }
          ],
          "description": "गुनगुने पानी में सेरिसिन गोंद नरम हो जाता है, जिससे 6 से 8 कोकूनों के महीन धागों को जोड़कर असाधारण चमक और मजबूती वाला एकल रेशमी धागा बनाया जाता है।",
          "shortLabel": "रीलिंग",
          "alt": "चमकदार सुनहरे और मोती जैसे कच्चे रेशम के धागों की पारंपरिक रीलिंग"
        }
      ],
      "analyzeFeedCta": "शहतूत पत्ती की जांच करें",
      "estimateHarvestCta": "पालन क्षमता की गणना करें ↗"
    },
    "features": {
      "badge": "एकीकृत क्षमताएं",
      "title": "एकीकृत रेशम उत्पादन बुद्धिमत्ता",
      "subtitle": "आपकी रेशम फसल को हर स्तर पर अनुकूलित करने के लिए चार समर्पित मॉड्यूल।",
      "leafTitle": "पत्ती विश्लेषण स्टूडियो",
      "leafDesc": "कंप्यूटर विज़न तकनीक से पत्तियों के हरेपन (ExG), हरी सतह और क्लोरोफिल स्वास्थ्य का आकलन।",
      "climateTitle": "मौसम एवं जलवायु समन्वय",
      "climateDesc": "रेशमकीट स्वास्थ्य के लिए आवश्यक तापमान व आर्द्रता की वास्तविक समय में निगरानी।",
      "yieldTitle": "कोकून उपज का अनुमान",
      "yieldDesc": "उपलब्ध पत्तियों के आधार पर ताज़ा कोकून फसल उत्पादन का मशीन लर्निंग अनुमान।",
      "recomTitle": "स्पष्ट पालन क्षमता",
      "recomDesc": "केंद्रीय रेशम बोर्ड (CSB) के वैज्ञानिक नियमों पर आधारित अंडा (DFL) और ट्रे स्थान गणना।",
      "exploreModule": "मॉड्यूल देखें",
      "tagCv": "कंप्यूटर विज़न",
      "tagMeteo": "लाइव मौसम",
      "tagMl": "क्षमता सूत्र",
      "tagAgronomy": "वैज्ञानिक कृषि"
    },
    "howItWorks": {
      "badge": "खंड 05 • कार्यप्रणाली",
      "title": "सिल्कमित्र AI कैसे काम करता है",
      "subtitle": "रेशम पालन की सटीकता के लिए तैयार पारदर्शी कंप्यूटर विज़न प्रणाली।",
      "step1Title": "1. पत्ती की फोटो अपलोड करें",
      "step1Desc": "अपने शहतूत के बगीचे से एक स्पष्ट फोटो लें। 5 MB तक की JPEG, PNG और WebP समर्थित हैं।",
      "step2Title": "2. छवि विश्लेषण व प्रसंस्करण",
      "step2Desc": "सिस्टम फोटो की गुणवत्ता जांचकर बैकग्राउंड शोर हटाता है और RGB व HSV रंगों का विश्लेषण करता है।",
      "step3Title": "3. वर्णक निष्कर्षण (ExG व HSV)",
      "step3Desc": "अतिरिक्त हरा सूचकांक (ExG = 2G - R - B), हरा आवरण अनुपात और प्रमुख रंग आवृत्तियां निकालता है।",
      "step4Title": "4. स्वास्थ्य व गुणवत्ता मूल्यांकन",
      "step4Desc": "क्लोरोफिल घनत्व को समझकर पीलापन या रोग के खतरे को पहचानता है और भोजन की उपयुक्तता बताता है।",
      "step5Title": "5. स्पष्ट वैज्ञानिक मार्गदर्शन",
      "step5Desc": "पत्ती की मात्रा, आवश्यक स्थान और मौसम के अनुसार व्यक्तिगत मार्गदर्शन प्राप्त करें।",
      "step6Title": "6. व्यावहारिक रेशमकीट पालन सहायता",
      "step6Desc": "स्पष्ट और पारदर्शी परिणाम किसानों को आहार अनुकूलित करने, बीमारी से बचाव और रेशम उत्पादन बढ़ाने में मदद करते हैं।",
      "separateModulesTitle": "स्वतंत्र विश्लेषणात्मक मॉड्यूल:",
      "separateModulesDesc": "कृपया ध्यान दें कि पर्यावरणीय जलवायु विश्लेषण (सजीव ओपन-मेटियो मौसम डेटा) और रेशमकीट पालन क्षमता पूर्वानुमान (केंद्रीय रेशम बोर्ड एवं CSRTI मैसूरु समीकरण) स्वतंत्र मॉड्यूल के रूप में कार्य करते हैं। आप प्रत्येक मॉड्यूल का अलग-अलग उपयोग कर सकते हैं या समग्र निर्णय के लिए उन्हें जोड़ सकते हैं।",
      "stepLabel": "कदम",
      "step1Detail": "5 एमबी तक के जेपीईजी, पीएनजी और वेबपी प्रारूप समर्थित हैं।",
      "step2Detail": "फास्टएपीआई बैकएंड पर पिलो और नम्पाय एल्गोरिदम द्वारा निष्पादित।",
      "step3Detail": "किसान ज़िले द्वारा या जीपीएस से मौसम व तापमान तनाव की जांच कर सकते हैं।",
      "step4Detail": "इनपुट में पत्ती बायोमास (किग्रा), ट्रे क्षेत्रफल (वर्ग फुट) और नस्ल शामिल हैं।",
      "step5Detail": "यह पहचानता है कि आपका बैच पत्तों की कमी से सीमित है या ट्रे की जगह से।",
      "step6Detail": "भौतिक मौसम आंकड़ों और एमएल अनुमानों को स्पष्ट रूप से अलग प्रदर्शित करता है।",
      "modularArchitectureTitle": "मॉड्यूलर संरचना सूचना",
      "modularArchitectureDesc": "सिल्कमित्र एआई मॉड्यूलर स्वतंत्रता के साथ बनाया गया है। आप केवल तस्वीरों से पत्ती विश्लेषण चला सकते हैं, बिना आंकड़े डाले जलवायु देख सकते हैं, या अपनी पत्ती व स्थान के अनुसार रेशमकीट पालन क्षमता की गणना कर सकते हैं।"
    },
    "workspace": {
      "sectionTitle": "रेशम विश्लेषण कार्यक्षेत्र",
      "sectionSubtitle": "एक ही स्टूडियो में अपने शहतूत बागवान का दृश्य और मौसम संबंधी संपूर्ण विश्लेषण करें।",
      "uploadHeading": "1. शहतूत पत्ती की फोटो अपलोड",
      "dragDropText": "पत्ती की फोटो यहाँ खींचें या",
      "browseButton": "फ़ाइल चुनें",
      "cameraButton": "📸 कैमरे से फोटो लें",
      "photoTip": "सुझाव: दिन की रोशनी में एक पत्ता सपाट जगह पर रखें और स्थिर फोटो लें।",
      "offlineError": "नेटवर्क उपलब्ध नहीं है। कृपया अपना कनेक्शन जांचें या पुनः प्रयास करें।",
      "supportsText": "JPEG, PNG, WebP समर्थित (अधिकतम 5 MB)",
      "selectedImage": "चयनित फोटो:",
      "changeImage": "बदलें",
      "removeImage": "हटाएं",
      "farmInputsHeading": "2. कृषि पालन इनपुट विवरण",
      "leafQuantityLabel": "उपलब्ध शहतूत पत्ती की मात्रा (किलो)",
      "leafQuantityHint": "आगामी 25-30 दिनों के पालन चक्र के लिए कुल अनुमानित ताज़ा पत्तियां।",
      "spaceLabel": "पालन ट्रे / बेड का स्थान (वर्ग फुट)",
      "spaceHint": "बड़ी अवस्था (5वीं अवस्था) के कीड़ों के लिए उपलब्ध स्वच्छ ट्रे का फर्श क्षेत्रफल।",
      "breedLabel": "रेशमकीट हाइब्रिड नस्ल",
      "breedHint": "आपके फार्म पर पाली जाने वाली रेशमकीट की संकर किस्म।",
      "locationLabel": "रेशम उत्पादन जिला / स्थान",
      "useGpsButton": "📍 फार्म GPS पहचानें",
      "detectingGps": "फार्म GPS की पहचान की जा रही है...",
      "analyzeButton": "🌿 संपूर्ण AI विश्लेषण शुरू करें",
      "analyzingButton": "कृषि डेटा का विश्लेषण जारी...",
      "backendOffline": "सर्वर ऑफ़लाइन है। परिणाम स्थानीय अनुमानों पर आधारित होंगे।",
      "fastApiConnecting": "फास्टएपीआई बैकएंड कनेक्ट हो रहा है:",
      "validationUnsupported": "असमर्थित फ़ाइल प्रारूप। कृपया शहतूत पत्ती की स्पष्ट JPEG, PNG या WebP फ़ोटो अपलोड करें।"
    },
    "leafSection": {
      "heading": "पत्ती गुणवत्ता का दृश्य विश्लेषण",
      "supportingText": "अपनी फील्ड फोटो से सीधे क्लोरोफिल घनत्व, पीलापन और वर्णक अनुपात की सटीक जांच करें।",
      "dragDropText": "पत्ती की फोटो यहाँ खींचें या",
      "browseButton": "फ़ाइल चुनें",
      "cameraButton": "📸 कैमरे से फोटो लें",
      "photoTip": "सुझाव: दिन की रोशनी में एक पत्ता सपाट जगह पर रखें और स्थिर फोटो लें।",
      "offlineError": "नेटवर्क उपलब्ध नहीं है। कृपया अपना कनेक्शन जांचें या पुनः प्रयास करें।",
      "supportsText": "JPEG, PNG, WebP समर्थित (अधिकतम 5 MB)",
      "selectedImage": "चयनित फोटो:",
      "changeImage": "बदलें",
      "removeImage": "हटाएं",
      "scanningNotice": "लाइव CV स्कैनर क्लोरोफिल परावर्तन की जांच कर रहा है",
      "scannerActive": "दृश्य स्कैनर सक्रिय",
      "cvNotice": "कंप्यूटर विज़न सूचना:",
      "decodedRes": "रिज़ॉल्यूशन",
      "greenCoverage": "हरा फैलाव (कवरेज)",
      "chlorophyllSpectrum": "क्लोरोफिल स्पेक्ट्रम",
      "exgIndex": "एक्सजी इंडेक्स",
      "normalizedExg": "सामान्यीकृत 2G - R - B",
      "nonGreenRatio": "गैर-हरा अनुपात",
      "chlorosisShadow": "पीलापन / छाया",
      "hsvHueCenter": "एचएसवी रंग केंद्र",
      "saturation": "संतृप्ति:",
      "dominantSwatches": "प्रमुख निष्कर्षित रंगद्रव्य नमूने:",
      "cvObservations": "कंप्यूटर विज़न अवलोकन:",
      "validationUnsupported": "असमर्थित फ़ाइल प्रारूप। कृपया शहतूत पत्ती की स्पष्ट JPEG, PNG या WebP फ़ोटो अपलोड करें।",
      "validationSizeExceeded": "फोटो 5 MB की सीमा से बड़ी है। कृपया संपीड़ित फ़ाइल चुनें।",
      "diseaseDiagnosisTitle": "शहतूत पत्ती रोग निदान",
      "diseaseDiagnosisSubtitle": "48-डी मल्टी-फीचर सपोर्ट वेक्टर मशीन (97.21% बेंचमार्क सटीकता)",
      "silkwormSafety": "रेशमकीट आहार सुरक्षा",
      "safeToFeed": "रेशमकीटों के लिए सुरक्षित",
      "safeInstars": "सभी अवस्थाएं (चाकी एवं बड़ी उम्र)",
      "unsafeToFeed": "रेशमकीटों के लिए हानिकारक",
      "unsafeInstars": "प्रथम से चतुर्थ चरण को न खिलाएं",
      "causalPathogen": "कारक रोगाणु:",
      "diagnosticConfidence": "सटीकता विश्वास",
      "treatmentAdvisory": "रोगोपचार सलाह:",
      "classProbabilities": "वर्ग संभाव्यता वितरण",
      "healthyLabel": "स्वस्थ पत्तियां",
      "leafRustLabel": "पत्ती का रतुआ (Cerotelium fici)",
      "leafSpotLabel": "पत्ती का धब्बा (Cercospora moricola)",
      "benchmarkAccuracy": "97.21% सटीकता",
      "twoStageTitle": "दो-चरणीय विज़न आर्किटेक्चर",
      "twoStageSubtitle": "चरण 1 (YOLO स्थानिक घाव पहचान) ➔ चरण 2 (SVM 48-D नैदानिक रोग वर्गीकरण)",
      "stage1Title": "चरण 1: स्थानिक घाव पहचान (YOLOv8)",
      "stage2Title": "चरण 2: नैदानिक वर्गीकरण (48-डी एसवीएम)",
      "annotatedFoliar": "चिह्नित पत्ती छवि (स्थानिक घाव ओवरले)",
      "boxNormalizedTip": "निर्देशांक सामान्यीकरण द्वारा स्केल किए गए बॉक्स",
      "noFocalLesions": "कोई केंद्रित घाव या धब्बे नहीं मिले।",
      "noFocalLesionsDesc": "पत्ती की सतह पर पहचान सीमा से अधिक कोई केंद्रित घाव या फुंसियां नहीं पाई गईं। संपूर्ण पत्ती को 48-डी स्पेक्ट्रोमेट्री हेतु चरण 2 में भेजा गया।",
      "clickBoxTip": "सुझाव: क्षेत्रीय वर्गीकरण देखने के लिए ऊपर किसी भी नारंगी बॉक्स पर क्लिक करें।",
      "auxDescriptors": "सहायक कंप्यूटर विज़न विवरण (LBP, हिस्टोग्राम, आकृति विज्ञान)",
      "lbpTextureTitle": "LBP सूक्ष्म-बनावट (P=8, R=1)",
      "colorHistTitle": "मल्टी-चैनल हिस्टोग्राम",
      "contourMorphTitle": "पत्ती आकृति विज्ञान (Contour)",
      "opencvPreTitle": "OpenCV प्री-प्रोसेसिंग",
      "regionLabel": "क्षेत्र",
      "dominantVisual": "प्रमुख दृश्य लक्षण:",
      "peakConfidence": "उच्चतम विश्वास:",
      "yoloNote": "नोट: YOLO केवल स्थानिक सीमाओं की पहचान करता है। प्रमाणित रोग निदान नीचे 48-डी एसवीएम द्वारा किया जाता है।",
      "visualFeaturesComputed": "दृश्य लक्षण गणना",
      "dominantPigments": "प्रमुख रंगद्रव्य:",
      "observationLabel": "अवलोकन:",
      "awaitingImage": "पत्ती की तस्वीर की प्रतीक्षा है",
      "awaitingImageDesc": "बाईं ओर एक छवि चुनें और क्लोरोफिल सूचकांकों की गणना के लिए 'पत्ती के रंग और स्वास्थ्य का विश्लेषण करें' पर क्लिक करें।",
      "extractingPigments": "पत्ती के रंगद्रव्यों का विश्लेषण जारी है...",
      "analyzeBtn": "पत्ती के रंग और स्वास्थ्य का विश्लेषण करें",
      "inconclusive": "अनिर्णायक — विशेषज्ञ से परामर्श लें",
      "inconclusiveDesc": "विस्तार अधिकारी सत्यापन के बिना रेशमकीट को न खिलाएं",
      "visualReflectanceFeatures": "दृश्य परावर्तन एवं व्याख्यात्मक लक्षण:",
      "recommendedNextAction": "अनुशंसित अगला कदम:",
      "pathologicalLimitations": "मॉडल की सीमाएं एवं पैथोलॉजिकल वास्तविकताएं:",
      "greenCoverageRatio": "हरा आवरण अनुपात",
      "chlorophyllAreaDesc": "पत्ती क्षेत्र में क्लोरोफिल की उपस्थिति",
      "excessGreenIndex": "एक्सेस ग्रीन इंडेक्स (ExG)",
      "normalizedReflectanceDesc": "सामान्यीकृत परावर्तन: 2G - R - B",
      "dominantSurfacePigments": "सतह के प्रमुख रंगद्रव्य:",
      "observationMorphology": "अवलोकन एवं आकृति विज्ञान:",
      "preliminaryNoticeTitle": "प्रारंभिक छवि विश्लेषण सूचना:",
      "preliminaryNoticeDesc": "यह सुविधा कंप्यूटर विज़न द्वारा क्लोरोफिल और रंग के आधार पर गैर-आक्रामक निर्णय सहायता प्रदान करती है और प्रयोगशाला परीक्षण का विकल्प नहीं है।",
      "uniformChlorophyllDesc": "पत्ती पर एकसमान क्लोरोफिल वितरण। रेशमकीट आहार हेतु उपयुक्त।",
      "resolutionLabel": "रिज़ॉल्यूशन:",
      "formatLabel": "प्रारूप:",
      "fileSizeLabel": "फ़ाइल आकार:",
      "pillowCvChip": "पिलो व नमपाय सीवी",
      "badge": "खंड 02 • शहतूत पत्ती विश्लेषण",
      "description": "अपनी फील्ड फोटो से सीधे क्लोरोफिल घनत्व, पीलापन और वर्णक अनुपात की सटीक जांच करें।",
      "spectrumDesc": "क्लोरोफिल परावर्तन, HSV स्पेक्ट्रम और मलिनकिरण सूचकांक",
      "uploadInstruction": "पत्ती की फोटो अपलोड करें",
      "uploadSubtext": "JPEG, PNG, या WebP (अधिकतम 5 MB)",
      "buttonAnalyze": "पत्ती के रंग और स्वास्थ्य का विश्लेषण करें",
      "roiExperimentalBadge": "संभावित पत्ती घाव (ROI) • प्रायोगिक कंप्यूटर विज़न पहचान",
      "regionsLabel": "क्षेत्र",
      "pending": "प्रतीक्षारत",
      "yoloAlt": "YOLO बाउंडिंग बॉक्स के साथ अपलोड की गई शहतूत पत्ती",
      "previewAlt": "अपलोड की गई शहतूत पत्ती का पूर्वावलोकन",
      "previewUnavailable": "छवि पूर्वावलोकन उपलब्ध नहीं है",
      "identifiedPrefix": "पत्ती की सतह पर",
      "identifiedSuffix": "की पहचान की गई।",
      "awaitingSvm": "SVM विशेषता वर्गीकरण की प्रतीक्षा है...",
      "uniformityLabel": "एकरूपता:",
      "roughnessLabel": "खुरदरापन:",
      "peakHueLabel": "प्रमुख रंग कोण:",
      "grBalanceLabel": "हरा/लाल संतुलन:",
      "hueEntropyLabel": "रंग एन्ट्रॉपी:",
      "solidityLabel": "दृढ़ता:",
      "compactnessLabel": "सघनता:",
      "otsuLabel": "ओत्सु थ्रेशोल्ड:",
      "edgeDensityLabel": "किनारा घनत्व:",
      "leafPixelRatioLabel": "पत्ती पिक्सेल अनुपात:",
      "demoMode": "डेमो मोड",
      "selectImageFirst": "कृपया पहले शहतूत के पत्ते की तस्वीर चुनें या अपलोड करें।",
      "analyzeFailed": "पत्ती की तस्वीर का विश्लेषण करने में विफल।"
    },
    "climateSection": {
      "heading": "सूक्ष्म जलवायु एवं पर्यावरण उपयुक्तता",
      "supportingText": "रेशमकीटों के स्वस्थ कोकून निर्माण के लिए वास्तविक समय का तापमान, आर्द्रता और वर्षा की स्थिति।",
      "optimalTemp": "अनुकूल: 23° - 28°C",
      "optimalHumidity": "अनुकूल: 70% - 85%",
      "liveBadge": "सजीव मौसम निगरानी",
      "gpsButton": "स्थानीय फार्म मौसम सिंक करें",
      "station": "केंद्र",
      "source": "स्रोत",
      "temperature": "तापमान",
      "humidity": "आर्द्रता",
      "condition": "मौसम स्थिति",
      "windSpeed": "हवा की गति",
      "precipitation": "वर्षा:",
      "naturalVentilation": "प्राकृतिक ट्रे वेंटिलेशन",
      "microclimateAdvisory": "सूक्ष्म-जलवायु कृषि-वैज्ञानिक विश्लेषण:",
      "liveTimestamp": "सजीव मौसम फीड • समय:",
      "gpsAcquired": "GPS प्राप्त:",
      "gpsError": "स्थान अनुमति अस्वीकृत या समय समाप्त। डिफ़ॉल्ट जिले का उपयोग किया जा रहा है।",
      "gpsNotSupported": "ब्राउज़र में भौगोलिक स्थिति समर्थित नहीं है। कृपया जिला स्वयं चुनें।",
      "selectDistrict": "ज़िला / मौसम केंद्र चुनें:",
      "stabilityHeading": "वायुमंडलीय स्थिरता और तापमान सुरक्षा सीमा",
      "outdoorNoticeTitle": "बाहरी परिवेश बनाम पालन कक्ष सूचना:",
      "outdoorNoticeText": "ये आंकड़े क्षेत्रीय मौसम दर्शाते हैं। कीट पालन घर के अंदर, वायु संचार, गीली बोरियों या हीटर द्वारा तापमान व नमी को नियंत्रित रखना आवश्यक है।",
      "lowHumidityAlertTitle": "गंभीर कम आर्द्रता चेतावनी:",
      "lowHumidityAlertText": "सापेक्ष आर्द्रता 60% से कम है। सूखेपन से पत्ते तेजी से मुरझाते हैं। चाकी ट्रे को पैराफिन पेपर से ढकें और कमरे में गीली बोरियां लटकाकर नमी बनाए रखें!",
      "chawkiTitle": "चाकी (प्रथम एवं द्वितीय चरण)",
      "lateAgeTitle": "बड़ी उम्र (चतुर्थ एवं पंचम चरण)",
      "chawkiNorms": "26-28°C • 80-85% आर्द्रता (पैराफिन पेपर के तहत कोमल कटे पत्ते)",
      "lateAgeNorms": "24-26°C • 70-75% आर्द्रता (हवादार कमरे में पूरी शाखाएं)",
      "sourceLive": "सजीव मौसम फीड (ओपन-मेटियो)",
      "sourceCached": "कैश किए गए अवलोकन",
      "sourceOffline": "ज़िला ऐतिहासिक बेंचमार्क (ऑफलाइन बैकअप)",
      "detectGps": "खेत जीपीएस पहचानें",
      "csbBenchmarksTitle": "केंद्रीय रेशम बोर्ड (CSB) सूक्ष्म जलवायु मानक",
      "csbBenchmarksDesc": "रेशमकीट (बॉम्बेक्स मोरी) संवेदनशील शीतरक्त कीट हैं। तापमान और आर्द्रता सीधे पाचन एंजाइम स्राव, विकास दर, कोकून धागे की लंबाई और मृत्यु दर को नियंत्रित करते हैं।",
      "optimalZone": "✓ इष्टतम क्षेत्र (23°C – 28°C)",
      "optimalZoneDesc": "तेजी से पत्ते खाने, उच्च कोकून शेल अनुपात और न्यूनतम रोग प्रकोप को बढ़ावा देता है। चाकी अवस्था में 70% - 85% और 5वीं अवस्था में 70% - 75% आर्द्रता रखें।",
      "suboptimalZone": "⚠ मध्यम स्तर (20°C – 23°C / 28°C – 31°C)",
      "suboptimalZoneDesc": "23°C से कम तापमान चयापचय धीमा करता है और अवधि 3-5 दिन बढ़ाता है। 28°C से अधिक निर्जलीकरण बढ़ाता है। वेंटिलेशन या गीली बोरियों का उपयोग करें।",
      "criticalStressZone": "✕ गंभीर तनाव (>31°C या <18°C)",
      "criticalStressZoneDesc": "उच्च तापमान और >85% आर्द्रता ग्रासरी और फ्लैचरी रोगों को ट्रिगर करती है। तत्काल शीतलन और चूना छिड़काव अनिवार्य है।",
      "syncing": "सिंक हो रहा है...",
      "refreshObservations": "अवलोकन रीफ्रेश करें",
      "badge": "खंड 03 • पर्यावरणीय जलवायु विश्लेषण",
      "calm": "शांत",
      "kmhUnit": "किमी/घंटा",
      "fetchFailed": "सजीव मौसम अवलोकन प्राप्त करने में विफल।"
    },
    "yieldSection": {
      "featureTitle": "रेशमकीट पालन क्षमता",
      "heading": "मुझे कितने रेशमकीट पालने चाहिए?",
      "supportingText": "उपलब्ध शहतूत पत्ती फसल और पालन शेड के फर्श क्षेत्र के आधार पर 1 चक्र के लिए अधिकतम अनुशंसित रेशमकीटों की गणना करें।",
      "badge": "AI-आधारित रेशमकीट पालन क्षमता पूर्वानुमान",
      "modelArchitecture": "गणना इंजन:",
      "projectedHarvest": "अधिकतम अनुशंसित रेशमकीट (1 चक्र)",
      "silkwormsUnit": "व्यक्तिगत रेशमकीट",
      "equivalentDflsLabel": "समतुल्य अंडा संख्या (450 लार्वा/DFL):",
      "predictionRange": "संसाधन-सीमा दायरा:",
      "inputBasis": "इनपुट सारांश:",
      "freshLeafBiomass": "शहतूत पत्ती",
      "floorSpaceSummary": "शेड क्षेत्र",
      "sqftUnit": "वर्ग फुट",
      "breed": "नस्ल:",
      "limitingFactorLabel": "सीमित कारक:",
      "limitingTag": "सीमित",
      "leafCapacityTitle": "पत्ती-समर्थित क्षमता",
      "spaceCapacityTitle": "स्थान-समर्थित क्षमता",
      "leafNormSummary": "सूत्र: (पत्ती किग्रा / 1,100) × 50,000",
      "spaceNormSummary": "सूत्र: (शेड क्षेत्र वर्ग फुट / 400) × 50,000",
      "explanationTitle": "अनुशंसा का स्पष्टीकरण:",
      "climateAdvisoryLabel": "🌡️ सूक्ष्म-जलवायु सलाह:",
      "awaitingInputsMsg": "क्षमता की गणना के लिए उपलब्ध शहतूत पत्ती फसल (किग्रा), शेड क्षेत्र (वर्ग फुट) और नस्ल दर्ज करें।",
      "benchmarkValidation": "संसाधन सीमा सत्यापन:",
      "testBatches": "परीक्षण बैच:",
      "rigorNotice": "गणना सूचना:",
      "paramsHeading": "खेत संसाधन एवं रेशमकीट नस्ल पैरामीटर",
      "leafInputLabel": "उपलब्ध शहतूत पत्ती फसल (किग्रा):",
      "spaceInputLabel": "पालन शेड फर्श क्षेत्र (वर्ग फुट):",
      "breedLabel": "रेशमकीट की नस्ल / प्रजाति:",
      "tempLabel": "परिवेशी पालन तापमान (°C):",
      "humidityLabel": "सापेक्ष आर्द्रता (%):",
      "calculateButton": "रेशमकीट पालन क्षमता का अनुमान लगाएं",
      "mae": "एमएई:",
      "rmse": "आरएमएसई:",
      "r2": "R² स्कोर:",
      "benchmarkBaseline": "सूत्र आधार:",
      "experimentalNotice": "📘 उपयोगकर्ता-परिभाषित गणना सूचना:",
      "limitationsTitle": "महत्वपूर्ण मान्यताएं एवं सीमाएं:",
      "availableLeafLabel": "उपलब्ध शहतूत पत्ती (किग्रा):",
      "biomassHelp": "1 पालन चक्र के लिए उपलब्ध कुल ताज़ा शहतूत पत्ती फसल (1,100 किग्रा संदर्भ आधार)।",
      "floorSpaceLabel": "पालन शेड फर्श क्षेत्र (वर्ग फुट):",
      "floorSpaceHelp": "वर्ग फुट में उपलब्ध कुल पालन शेड फर्श क्षेत्र (400 वर्ग फुट संदर्भ आधार)।",
      "breedCrossbreed": "क्रॉसब्रीड (PM x CSR2) — लोकप्रिय एवं सहनशील",
      "breedBivoltine": "बाइवोल्टाइन (FC1 x FC2) — उच्च गुणवत्ता रेशम",
      "breedCsr": "बाइवोल्टाइन डबल हाइब्रिड (CSR2 x CSR4)",
      "breedCrossbreedFull": "क्रॉसब्रीड (PM x CSR2) — सहनशील मल्टीवोल्टाइन संकर",
      "breedBivoltineFull": "बाइवोल्टाइन (FC1 x FC2) — उच्च श्रेणी का वाणिज्यिक रेशम",
      "breedCsrFull": "बाइवोल्टाइन डबल हाइब्रिड (CSR2 x CSR4) — उच्च उपज संकर",
      "breedHelp": "रिकॉर्ड संदर्भ के लिए सहेजा गया; नस्ल चयन सक्रिय क्षमता सूत्र को नहीं बदलता है।",
      "breedNote": "चयनित नस्ल संदर्भ के लिए सहेजी जाती है; नस्ल चयन इस सक्रिय गणना को नहीं बदलता है।",
      "executingRegression": "संसाधन क्षमता की गणना जारी है...",
      "calculateBtn": "रेशमकीट पालन क्षमता का अनुमान लगाएं",
      "targetMicroclimate": "वैकल्पिक सूक्ष्म-जलवायु सलाह (°C / % RH):",
      "tempPlaceholder": "तापमान °C",
      "humidityPlaceholder": "आर्द्रता %",
      "roomMicroclimateHelp": "तापीय/नमी चेतावनी के लिए कमरे का तापमान और आर्द्रता।",
      "regressionNoticeTitle": "उपयोगकर्ता-परिभाषित गणना एवं ML तत्परता सूचना:",
      "regressionNoticeDesc": "सिफारिशें सक्रिय उपयोगकर्ता-परिभाषित गणना नियम का पालन करती हैं: floor(min((पत्ती किग्रा / 1,100) × 50,000, (शेड क्षेत्र वर्ग फुट / 400) × 50,000))। यह नियम अभी तक क्षेत्रीय कोकून फसल डेटा से स्वतंत्र रूप से सत्यापित नहीं है और नकली रिकॉर्ड पर कोई ML मॉडल प्रशिक्षित नहीं किया गया है।",
      "benchmarkBaselineDesc": "उपयोगकर्ता-परिभाषित पालन क्षमता नियम सक्रिय।",
      "egLeafPlaceholder": "उदा. 1100",
      "egSpacePlaceholder": "उदा. 400",
      "invalidLeafQty": "कृपया 1 से 100,000 किग्रा के बीच शहतूत पत्ती की वैध मात्रा दर्ज करें।",
      "invalidFloorSpace": "कृपया 1 से 100,000 वर्ग फुट के बीच पालन शेड का वैध क्षेत्रफल दर्ज करें।",
      "invalidTemperature": "कृपया 10°C से 45°C के बीच मान्य कमरे का तापमान दर्ज करें।",
      "invalidHumidity": "कृपया 20% से 100% के बीच मान्य सापेक्ष आर्द्रता दर्ज करें।",
      "predictFailed": "रेशमकीट पालन क्षमता की गणना करने में विफल।"
    },
    "recommendationsSection": {
      "heading": "स्मार्ट पालन मार्गदर्शन व क्षमता",
      "supportingText": "उपलब्ध शहतूत पत्ती फसल और शेड फर्श क्षेत्र से 1 चक्र के लिए अधिकतम रेशमकीटों की गणना करें, सीमित संसाधनों की पहचान करें और पर्यावरणीय सलाह देखें।",
      "badge": "उपयोगकर्ता-परिभाषित क्षमता एवं सलाह इंजन",
      "csbStandards": "उपयोगकर्ता-परिभाषित पालन क्षमता गणना नियम",
      "recommendedBrushings": "तकनीकी DFL संदर्भ",
      "dflsUnit": "DFLs",
      "dflsDesc": "रोगमुक्त रेशम अंडे (~450 अंडे/DFL)",
      "totalLarvae": "अधिकतम अनुशंसित रेशमकीट (1 चक्र)",
      "larvaeDesc": "min((पत्ती किग्रा / 1,100) × 50,000, (शेड क्षेत्र वर्ग फुट / 400) × 50,000) का पूर्णांक",
      "recommendedAction": "अनुशंसित कृषि कार्रवाई:",
      "climateAdvisoryTitle": "जलवायु सलाह:",
      "traySpaceConstraint": "मुख्य सीमा: शेड फर्श क्षेत्र",
      "leafBiomassConstraint": "मुख्य सीमा: पत्ती की फसल",
      "thermalClimateConstraint": "मुख्य सीमा: तापमान तनाव",
      "calculatorHeading": "खेत क्षमता पैरामीटर",
      "calculateButton": "पालन क्षमता की गणना करें",
      "breedAndMethod": "रेशमकीट नस्ल संदर्भ",
      "userFormulaSummary": "min((पत्ती किग्रा / 1,100) × 50,000, (क्षेत्र वर्ग फुट / 400) × 50,000)",
      "chawkiStageTitle": "चाकी अवस्था (प्रथम-द्वितीय चरण)",
      "lateAgeTitle": "बड़ी उम्र की अवस्था (चतुर्थ-पंचम चरण)",
      "chawkiLeafDesc": "किग्रा पत्ता (4%)",
      "chawkiDetails": "कवर के नीचे उच्च नमी वाले कोमल कटे हुए पत्ते",
      "lateAgeLeafDesc": "किग्रा पत्ता (87%)",
      "lateAgeDetails": "चरम आहार: केवल 5वां चरण 70% पत्ता खाता है",
      "dailyFeedingSchedule": "दैनिक आहार अनुसूची:",
      "mathAuditTitle": "गणना स्पष्टीकरण (उपयोगकर्ता-परिभाषित नियम)",
      "farmGuidanceTitle": "महत्वपूर्ण सूत्र सीमा एवं परिचालन नोट्स:",
      "norm": "मानक:",
      "kgPerDfl": "किग्रा/डीएफएल",
      "sqftPerDfl": "वर्ग फुट/डीएफएल",
      "fetchFailed": "पालन सिफारिशें तैयार करने में विफल।"
    },
    "results": {
      "title": "विश्लेषण परिणाम व फार्म बुद्धिमत्ता",
      "leafCardTitle": "शहतूत पत्ती वर्णक एवं वानस्पतिक सूचकांक",
      "climateCardTitle": "वर्तमान रेशम सूक्ष्म-जलवायु स्थिति",
      "yieldCardTitle": "कोकून फसल उत्पादन अनुमान",
      "recomCardTitle": "रेशमकीट पालन क्षमता",
      "explanationTitle": "यह सिफारिश क्यों? (पारदर्शी गणना चरण)",
      "statusTag": "प्रणाली स्थिति",
      "optimal": "अनुकूल सूक्ष्म-जलवायु",
      "suboptimal": "मध्यम सूक्ष्म-जलवायु",
      "challenging": "तापमान / आर्द्रता तनाव",
      "missingInfoTitle": "आवश्यक अधूरी जानकारी",
      "limitationsTitle": "पद्धति सूचना व सीमाएं",
      "noResultsYet": "अभी कोई विश्लेषण नहीं किया गया है। अपना जिला चुनें या पत्ती की फोटो अपलोड करें और ऊपर 'संपूर्ण AI विश्लेषण' पर क्लिक करें।",
      "explanationSubtitle": "उपयोगकर्ता-परिभाषित सूत्र गणितीय विवरण"
    },
    "footer": {
      "aboutTitle": "सिल्कमित्र AI के बारे में",
      "aboutDesc": "कंप्यूटर विज़न, मशीन लर्निंग और केंद्रीय रेशम बोर्ड (CSB) के सिद्धांतों को जोड़ने वाला कृषक निर्णय समर्थन मंच।",
      "quickLinks": "त्वरित नेविगेशन",
      "techTitle": "प्रौद्योगिकी संरचना",
      "techDesc": "FastAPI, Scikit-learn, Next.js और Open-Meteo मौसम विज्ञान API द्वारा संचालित।",
      "educationalNotice": "शैक्षणिक व प्रदर्शन अस्वीकरण: यह एप्लिकेशन वैज्ञानिक बेंचमार्क और डेटा आधारित मार्गदर्शन प्रदान करता है। प्रमाणित सिफारिशों के लिए हमेशा अपने स्थानीय रेशम विस्तार अधिकारी (SEO) से परामर्श करें।",
      "rights": "सर्वाधिकार सुरक्षित। सिल्कमित्र AI।",
      "builtForFarmers": "रेशम किसानों के लिए समर्पित",
      "csbFramework": "केंद्रीय रेशम बोर्ड ढांचा",
      "farmerSupport": "किसान सहायता एवं विस्तार",
      "supportQuestion": "शहतूत पत्ती या रेशमकीट पालन से संबंधित कोई प्रश्न है?",
      "regionalHubs": "रामनगर व क्षेत्रीय रेशम केंद्र",
      "fastApiDocs": "FastAPI इंटरएक्टिव दस्तावेज़ ↗",
      "handcraftedTag": "रेशम पालकों के प्रति आदर व प्रेम से निर्मित।",
      "contactExtension": "संपर्क एवं विस्तार",
      "educationalNoticeTitle": "शैक्षिक एवं क्षेत्रीय अनुसंधान सूचना:"
    },
    "common": {
      "analyze": "विश्लेषण करें",
      "calculate": "गणना करें",
      "predict": "अनुमान लगाएं",
      "loading": "लोड हो रहा है...",
      "error": "त्रुटि",
      "success": "सफल",
      "change": "बदलें",
      "remove": "हटाएं",
      "retry": "पुनः प्रयास करें",
      "na": "उपलब्ध नहीं"
    },
    "dashboard": {
      "title": "किसान निर्णय सहायता डैशबोर्ड",
      "subtitle": "एकीकृत रेशम बुद्धिमत्ता • पत्ती स्वास्थ्य • सूक्ष्म जलवायु • कीट पालन क्षमता",
      "tabActionPlan": "दैनिक कार्य योजना",
      "tabAssistant": "रेशम सखी AI",
      "tabHistory": "इतिहास व तुलना",
      "statusTitle": "फार्म की समग्र स्वास्थ्य स्थिति",
      "cardLeafTitle": "पत्ती की स्थिति",
      "cardClimateTitle": "परिवेशीय जलवायु",
      "cardCapacityTitle": "पालन क्षमता",
      "cardYieldTitle": "संसाधन विवरण",
      "awaitingLeaf": "पत्ती स्कैन की प्रतीक्षा",
      "awaitingClimate": "मौसम सिंक की प्रतीक्षा",
      "awaitingCapacity": "गणना की प्रतीक्षा",
      "awaitingYield": "विवरण की प्रतीक्षा",
      "leafLabel": "पत्ती:",
      "spaceLabel": "शेड:",
      "immediatePriority": "आज की त्वरित प्राथमिकताएं:",
      "stageChecklist": "चरण-वार फार्म चेकलिस्ट:",
      "crossModuleTitle": "एकीकृत कृषि तर्क एवं मॉड्यूल विश्लेषण:",
      "defaultFeedingAction": "अपने रेशमकीट बैच को निर्धारित समय पर ताजा भोजन दें।",
      "defaultHygieneAction": "कीट पालन बेड को साफ रखें और बचे हुए डंठल हटा दें।",
      "uploadLeafToAnalyze": "विश्लेषण हेतु शहतूत की पत्ती अपलोड करें",
      "syncingClimate": "स्थानीय सूक्ष्म-जलवायु समन्वय किया जा रहा है",
      "calculateCapacity": "पालन क्षमता की गणना करें",
      "forecastYield": "रेशमकीट संख्या का अनुमान लगाएं",
      "worms": "कीट",
      "range": "दायरा",
      "experimental": "प्रायोगिक",
      "why": "कारण:",
      "extensionAlert": "विस्तार अधिकारी अलर्ट:",
      "analyzingParams": "पत्ती स्वास्थ्य, स्थानीय मौसम और पालन क्षमता के आधार पर खेत का विश्लेषण किया जा रहा है...",
      "approvedFeeding": "रेशमकीट आहार हेतु स्वीकृत",
      "standardSpacing": "मानक पालन दूरी बनाए रखें",
      "leafQualityReasoning": "क्लोरोफिल कवरेज और एक्सजी इंडेक्स रेशम ग्रंथि विकास के लिए पौष्टिक पत्तियों का संकेत देते हैं।",
      "microclimateReasoning": "वातावरण का तापमान बॉम्बिक्स मोरी के लिए 23-28°C की अनुकूल सीमा में है।",
      "optimalFocus": "उत्कृष्ट फोकस",
      "synced": "समन्वित",
      "shootRearing": "शाखा पालन विधि"
    },
    "assistantSection": {
      "title": "रेशम सखी एआई सहायक",
      "subtitle": "केंद्रीय रेशम बोर्ड (CSB) एवं CSRTI मैसूर द्वारा सत्यापित वैज्ञानिक मार्गदर्शन",
      "badge": "अनुसंधान समर्थित • CSB दिशानिर्देश",
      "commonQuestions": "अक्सर पूछे जाने वाले प्रश्न:",
      "inputPlaceholder": "रेशमकीट रोग, चावकी पालन, तापमान नियंत्रण या डीएफएल क्षमता के बारे में प्रश्न पूछें...",
      "sendButton": "भेजें",
      "thinking": "ज्ञानकोश से जानकारी खोजी जा रही है...",
      "agronomicRationale": "कृषि-वैज्ञानिक कारण:",
      "practicalSteps": "व्यावहारिक कार्य कदम:",
      "extensionConsultation": "विस्तार अधिकारी से परामर्श की सलाह:",
      "csbGuidance": "केंद्रीय रेशम बोर्ड मार्गदर्शन",
      "errorComm": "रेशमकीट सहायक से संपर्क करने में विफल।",
      "defaultSources": "केंद्रीय रेशम बोर्ड (CSB) एवं CSRTI मैसूरु तकनीकी बुलेटिन"
    },
    "historySection": {
      "title": "किसान विश्लेषण इतिहास एवं तुलना",
      "subtitle": "स्थानीय सुरक्षित भंडारण • कोई निजी डेटा संग्रह नहीं • सत्र-दर-सत्र तुलनात्मक विश्लेषण",
      "select1": "पहला सत्र चुनें",
      "select2": "दूसरा सत्र चुनें",
      "compareBtn": "सत्रों की तुलना करें",
      "errSelectTwo": "तुलना करने के लिए कृपया दो अलग सत्र चुनें।",
      "errSelectDifferent": "तुलना का सही मूल्यांकन करने के लिए दो अलग-अलग सत्र चुनें।",
      "errCompareFailed": "सत्रों की तुलना करने में विफल।",
      "noSessions": "अभी तक कोई सत्र सुरक्षित नहीं है। इतिहास देखने के लिए पत्ती विश्लेषण या क्षमता गणना करें।",
      "refreshBtn": "इतिहास ताज़ा करें",
      "compareTitle": "दो ऐतिहासिक सत्रों की तुलना करें:",
      "oneSessionAvailable": "डिस्क पर 1 सत्र रिकॉर्ड उपलब्ध है। तुलनात्मक विश्लेषण हेतु एक और पत्ती स्कैन या पालन गणना पूर्ण करें।",
      "comparisonTrajectory": "तुलनात्मक प्रगति:",
      "sideBySideAudit": "आमने-सामने ऑडिट",
      "summaryPrefix": "सारांश:",
      "paramProvenance": "मापदंड एवं स्रोत",
      "sessionA": "सत्र A",
      "sessionB": "सत्र B",
      "leafConditionRow": "पत्ती की स्थिति",
      "svmClassifier": "एआई 48-डी एसवीएम क्लासिफायर",
      "leafBiomassRow": "उपलब्ध पत्ती बायोमास",
      "farmerManualInput": "किसान मैनुअल इनपुट",
      "rearingCapacityRow": "अनुशंसित पालन क्षमता",
      "csbFormula": "सीएसबी पालन सूत्र",
      "cocoonYieldRow": "अनुशंसित रेशमकीट संख्या",
      "yieldModelRow": "CSB पालन क्षमता इंजन",
      "legacyArchiveTag": "पूर्व कोकून उपज अभिलेख",
      "climateRow": "परिवेशी तापमान एवं आर्द्रता",
      "weatherApiRow": "ओपन-मेटियो मौसम एपीआई",
      "recentRecords": "हाल ही में सहेजे गए अज्ञात रिकॉर्ड",
      "refreshingBtn": "रीफ्रेश हो रहा है...",
      "comparingBtn": "तुलना हो रही है..."
    }
  },
  "kn": {
    "nav": {
      "title": "ಸಿಲ್ಕ್‌ಮಿತ್ರ AI",
      "tagline": "ರೇಷ್ಮೆ ಕೃಷಿಗೆ ನಿಮ್ಮ ಬುದ್ಧಿವಂತ ಸಂಗಾತಿ",
      "home": "ಮುಖಪುಟ",
      "ourStory": "ನಮ್ಮ ಕಥೆ",
      "dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      "leafAnalysis": "ಎಲೆ ವಿಶ್ಲೇಷಣೆ",
      "climate": "ಹವಾಮಾನ",
      "climateAnalysis": "ಹವಾಮಾನ ವಿಶ್ಲೇಷಣೆ",
      "yield": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "yieldPrediction": "ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "rearingCapacity": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "howItWorks": "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      "about": "ಸಿಲ್ಕ್‌ಮಿತ್ರ ಬಗ್ಗೆ",
      "startAnalysis": "ಎಲೆ ವಿಶ್ಲೇಷಿಸಿ",
      "selectLanguage": "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
      "docs": "API ದಾಖಲೆಗಳು",
      "openStudio": "ಸ್ಟುಡಿಯೋ ತೆರೆಯಿರಿ",
      "analyzeLeaf": "ಎಲೆ ತಪಾಸಣೆ",
      "backendConnected": "FastAPI ರೇಷ್ಮೆ ಬ್ಯಾಕ್‌ಎಂಡ್ ಸಂಪರ್ಕಗೊಂಡಿದೆ (ಪೋರ್ಟ್ 8001)",
      "backendDisconnected": "ಬ್ಯಾಕ್‌ಎಂಡ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ",
      "toggleMenu": "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ/ಮುಚ್ಚಿ",
      "offlineShort": "ಆಫ್"
    },
    "hero": {
      "badge": "ನೈಸರ್ಗಿಕ ಹಿಪ್ಪುನೇರಳೆ ತೋಟ",
      "title": "ಪ್ರತಿಯೊಂದು ಎಲೆಯೂ",
      "titleHighlight": "ಹೇಳುತ್ತದೆ ಒಂದು ಕಥೆ",
      "headline": "ಪ್ರತಿಯೊಂದು ಎಲೆಯೂ ಹೇಳುತ್ತದೆ ಒಂದು ಕಥೆ",
      "supportingText": "ಆರೋಗ್ಯಕರ ಹಿಪ್ಪುನೇರಳೆ, ಉತ್ತಮ ರೇಷ್ಮೆ ಸಾಕಣೆ ಮತ್ತು ನಿಖರ ಕೃಷಿ ನಿರ್ಧಾರಗಳಿಗಾಗಿ ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸಹಾಯಕ.",
      "primaryButton": "ಸಿಲ್ಕ್‌ಮಿತ್ರ ಅನ್ವೇಷಿಸಿ",
      "secondaryButton": "ಎಲೆ ವಿಶ್ಲೇಷಿಸಿ",
      "tagLeaf": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಗುಣಮಟ್ಟ",
      "tagClimate": "ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ಮಾಹಿತಿ",
      "tagRecommendations": "ವೈಜ್ಞಾನಿಕ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "silkwormTooltip": "ಬಾಂಬಿಕ್ಸ್ ಮೋರಿ — ತಾಜಾ ಎಲೆಗಳನ್ನು ಸವಿಯುತ್ತಿರುವ 5ನೇ ಹಂತದ ರೇಷ್ಮೆ ಹುಳು",
      "liveCvScanner": "● ಲೈವ್ CV ಸ್ಕ್ಯಾನರ್",
      "exgIndex": "ExG ಸೂಚ್ಯಂಕ:",
      "tapToLaunch": "ಎಲೆ ವಿಶ್ಲೇಷಣೆ ಸ್ಟುಡಿಯೋ ತೆರೆಯಲು ಸ್ಪರ್ಶಿಸಿ",
      "habitat": "ಹುಳುಗಳ ನೈಸರ್ಗಿಕ ಪರಿಸರ",
      "foraging": "ಸಕ್ರಿಯ ಆಹಾರ ಸೇವನೆ",
      "titlePart1": "ಪ್ರತಿಯೊಂದು ಎಲೆಯೂ",
      "bombyxInstar": "ಬಾಂಬಿಕ್ಸ್ ಮೋರಿ (5ನೇ ಹಂತ)"
    },
    "aboutSection": {
      "badge": "ಅಧ್ಯಾಯ 01 • ನಮ್ಮ ಕಥೆ",
      "titlePart1": "ಪ್ರಕೃತಿ ಮತ್ತು ತಂತ್ರಜ್ಞಾನದ",
      "titlePart2": "ಅದ್ಭುತ ಸಮ್ಮಿಲನ",
      "subtitle": "ರೇಷ್ಮೆ ಕೃಷಿಯು ಐದು ಸಹಸ್ರಮಾನಗಳ ಪವಿತ್ರ ಕಲೆ. ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಭಾರತೀಯ ರೇಷ್ಮೆ ಬೆಳೆಗಾರರ ಪಾರಂಪರಿಕ ಜ್ಞಾನವನ್ನು ಕಂಪ್ಯೂಟರ್ ದೃಷ್ಟಿ ಮತ್ತು ಲೈವ್ ಹವಾಮಾನ ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ಬೆಸೆಯುತ್ತದೆ.",
      "imageCaption": "ಬಾಂಬಿಕ್ಸ್ ಮೋರಿ — 5ನೇ ಹಂತದ ಪೋಷಣೆ",
      "imageLocation": "ರಾಮನಗರ, ಕರ್ನಾಟಕ",
      "narrativeP1": "100 ರೋಗಮುಕ್ತ ಮೊಟ್ಟೆಗಳ (DFLs) ಒಂದು ಬ್ಯಾಚ್‌ಗೆ 1,150 ಕೆಜಿಗಿಂತಲೂ ಹೆಚ್ಚು ತಾಜಾ, ಎಳೆಯ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಮತ್ತು ನಿಖರ ತಾಪಮಾನದ ಅಗತ್ಯವಿದೆ.",
      "narrativeP2": "ಎಲೆಯ ತೇವಾಂಶ ಅಥವಾ ತಾಪಮಾನದಲ್ಲಿನ ಸಣ್ಣ ಏರುಪೇರೂ ಫ್ಲಾಚರಿ ಅಥವಾ ಮಸ್ಕಾರ್ಡಿನ್‌ನಂತಹ ಮಾರಣಾಂತಿಕ ರೋಗಗಳನ್ನು ತರಬಹುದು, ಇಡೀ ಬೆಳೆಯನ್ನು ನಾಶಮಾಡಬಹುದು.",
      "narrativeP3": "ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಎಲೆಗಳ ಕ್ಲೋರೊಫಿಲ್ ವಿಶ್ಲೇಷಿಸಿ, ಟ್ರೇ ಜಾಗದ ಲೆಕ್ಕಾಚಾರ ನೀಡಿ, ಮತ್ತು ಒತ್ತಡದ ಮುನ್ಸೂಚನೆ ನೀಡಿ ರೈತರ ಪರಿಶ್ರಮವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",
      "stat1Value": "10,000×",
      "stat1Label": "ಮೊಟ್ಟೆಯಿಂದ 5ನೇ ಹಂತದ ಪ್ರಬುದ್ಧ ಹುಳುವಿನವರೆಗೆ ತೂಕದ ಹೆಚ್ಚಳ",
      "stat2Value": "900–1500 ಮೀ",
      "stat2Label": "ಪ್ರತಿ ಗೂಡಿನಿಂದ ಸುತ್ತುವ ನಿರಂತರ ರೇಷ್ಮೆ ಎಳೆಯ ಉದ್ದ",
      "challengeTitle": "ರೇಷ್ಮೆ ಕೃಷಿಯ ಸವಾಲುಗಳು",
      "challengeSubtitle": "ರೇಷ್ಮೆ ಸಾಕಣೆಯಲ್ಲಿ ನಿಖರತೆಯು ಅತ್ಯಂತ ಮುಖ್ಯ. ರೈತರು ಎದುರಿಸುವ ಸಮಸ್ಯೆಗಳು:",
      "challenge1": "ಕಲುಷಿತ ಅಥವಾ ಪೋಷಕಾಂಶ ಕೊರತೆಯಿರುವ ಎಲೆಗಳಿಂದ ಅನಿರೀಕ್ಷಿತ ಬೆಳೆ ನಷ್ಟ.",
      "challenge2": "ಅಂದಾಜು ಇಲ್ಲದೆ ಮೊಟ್ಟೆ ತಂದು ಎಲೆಯ ಕೊರತೆ ಅಥವಾ ವ್ಯರ್ಥವಾಗುವುದು.",
      "challenge3": "ಧಿಡೀರ್ ಉಷ್ಣಾಂಶ ಅಥವಾ ತೇವಾಂಶ ಏರಿಕೆಯಿಂದ ಫ್ಲಾಚರಿ ಮತ್ತು ಗ್ರಾಸರಿ ರೋಗ ಹರಡುವುದು.",
      "challenge4": "5ನೇ ಹಂತದ ಸೂಕ್ಷ್ಮ ಸಮಯದಲ್ಲಿ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಗಳ ಸಲಹೆ ತಕ್ಷಣ ಸಿಗದಿರುವುದು.",
      "solutionTitle": "ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಪರಿಹಾರ",
      "solutionSubtitle": "ರೈತರ ಆಪ್ತ ಡಿಜಿಟಲ್ ಮಾರ್ಗದರ್ಶಿ:",
      "solution1": "ಯಾವುದೇ ದುಬಾರಿ ಉಪಕರಣವಿಲ್ಲದೆ ಮೊಬೈಲ್‌ನಲ್ಲೇ ಎಲೆ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ.",
      "solution2": "ಸ್ಥಳೀಯ ಲೈವ್ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯೊಂದಿಗೆ ತಾಪಮಾನ ಹೊಂದಾಣಿಕೆ.",
      "solution3": "ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ನಿಯಮಾವಳಿಗಳ ಆಧಾರಿತ ನಿಖರ ಮೊಟ್ಟೆ ಹಾಗೂ ಜಾಗದ ಲೆಕ್ಕಾಚಾರ.",
      "solution4": "100% ಪಾರದರ್ಶಕ ಗಣಿತದ ಹಂತಗಳು, ಯಾವುದೇ ಊಹಾಪೋಹವಿಲ್ಲ.",
      "techStackTitle": "ಅಳವಡಿಸಲಾದ ತಂತ್ರಜ್ಞಾನಗಳು",
      "roadmapTitle": "ಮಿತಿಗಳು ಮತ್ತು ಭವಿಷ್ಯದ ವ್ಯಾಪ್ತಿ",
      "roadmapDesc": "ಪ್ರಸ್ತುತ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆಯು ಎಲೆಯ ಮೇಲ್ಮೈ ಕ್ಲೋರೊಫಿಲ್ ಮತ್ತು ವಿನ್ಯಾಸವನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡುತ್ತದೆ. ಇಳುವರಿ ಮಾದರಿಯು ಕೃಷಿ ಮಾನದಂಡದ ಅಂದಾಜನ್ನು ಬಳಸುತ್ತದೆ. ಪ್ರಾದೇಶಿಕ ವಿಸ್ತರಣಾ ಅಧಿಕಾರಿಗಳ ಮಾರ್ಗದರ್ಶನ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ.",
      "techBackend": "FastAPI (ಪೈಥಾನ್ 3.14) ಮೈಕ್ರೋಸರ್ವಿಸ್ ತಂತ್ರಜ್ಞಾನ.",
      "techCV": "YOLOv8 ರೋಗ ಪತ್ತೆ ಮತ್ತು 48-D SVM ರೋಗಶಾಸ್ತ್ರೀಯ ತಪಾಸಣೆ.",
      "techML": "ದೃಢೀಕರಿಸಿದ CSB/CSRTI ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಎಂಜಿನ್ ಮತ್ತು 48-D ಎಲೆ SVM ಮಾದರಿ.",
      "techMeteorology": "ಜಿಲ್ಲಾ ಮತ್ತು GPS ಹವಾಮಾನಕ್ಕಾಗಿ ಓಪನ್-ಮೆಟಿಯೊ ನೇರ API.",
      "techFrontend": "ನೆಕ್ಸ್ಟ್.ಜೆಎಸ್ 16, ಆಧುನಿಕ CSS ಮತ್ತು ಬಹುಭಾಷಾ ಬೆಂಬಲ.",
      "techTitleBackend": "ಬ್ಯಾಕೆಂಡ್:",
      "techTitleCV": "ಕಂಪ್ಯೂಟರ್ ವಿಷನ್:",
      "techTitleML": "ಮೆಷಿನ್ ಲರ್ನಿಂಗ್:",
      "techTitleMeteorology": "ಹವಾಮಾನ ವಿಜ್ಞಾನ:",
      "techTitleFrontend": "ಫ್ರಂಟ್‌ಎಂಡ್:",
      "imageAlt": "ಸಾಕಣೆ ಟ್ರೇಗಳಲ್ಲಿ ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳನ್ನು ತಿನ್ನುತ್ತಿರುವ 5ನೇ ಹಂತದ ರೇಷ್ಮೆಹುಳುಗಳು"
    },
    "sericultureChronicle": {
      "badge": "ವಿಭಾಗ 02 • ರೇಷ್ಮೆ ಪಯಣ",
      "title": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯಿಂದ ಹೊಳೆಯುವ ರೇಷ್ಮೆಯವರೆಗೆ",
      "subtitle": "ಬಾಂಬಿಕ್ಸ್ ಮೋರಿ ಹುಳುವಿನ ನಾಲ್ಕು ಹಂತಗಳ ರೂಪಾಂತರ ಮತ್ತು ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಬೇಕಾಗುವ ವೈಜ್ಞಾನಿಕ ಆರೈಕೆ.",
      "chapter": "ಅಧ್ಯಾಯ",
      "stages": [
        {
          "id": "chawki",
          "chapter": "ಅಧ್ಯಾಯ I",
          "phase": "ಚಾಕಿ ಸಾಕಣೆ (1 ಮತ್ತು 2ನೇ ಹಂತ)",
          "title": "ಎಳೆಯ ಹಿಪ್ಪುನೇರಳೆ ಪೋಷಣೆ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಪರಿಸರ ರಕ್ಷಣೆ",
          "lead": "ಚಾಕಿ ಹಂತದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಪುಟ್ಟ ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಎಳೆಯ, ರಸಭರಿತ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಮತ್ತು ನಿಖರ ಉಷ್ಣಾಂಶದ ಅಗತ್ಯವಿರುತ್ತದೆ.",
          "details": [
            {
              "label": "ಸೂಕ್ತ ತಾಪಮಾನ",
              "value": "27°C – 28°C"
            },
            {
              "label": "ಸಾಪೇಕ್ಷ ತೇವಾಂಶ",
              "value": "85% – 90%"
            },
            {
              "label": "ಎಲೆ ಕತ್ತರಿಸುವ ಗಾತ್ರ",
              "value": "0.5 – 1.0 ಸೆಂ.ಮೀ ಕತ್ತರಿಸಿದ ಎಳೆಯ ಎಲೆಗಳು"
            },
            {
              "label": "CSB ಆಹಾರ ಪ್ರಮಾಣ",
              "value": "15 – 20 ಕೆಜಿ ಎಲೆ / 100 DFLs"
            }
          ],
          "description": "ಸರಿಯಾದ ತಾಪಮಾನ ನಿಯಂತ್ರಣ ಮತ್ತು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಿಂದ ಮುಚ್ಚುವುದರಿಂದ ಎಳೆಯ ಹುಳುಗಳು ಒಣಗುವುದಿಲ್ಲ. ಆರೋಗ್ಯಕರ ಚಾಕಿ ಸಾಕಣೆಯು ಮುಂದೆ ಸಮೃದ್ಧ ಗೂಡು ಕಟ್ಟಲು ಅಡಿಪಾಯವಾಗಿದೆ.",
          "shortLabel": "ಚಾಕಿ",
          "alt": "ಸಾಕಣೆ ಟ್ರೇಗಳಲ್ಲಿ ತಾಜಾ ಹಸಿರು ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳನ್ನು ತಿನ್ನುತ್ತಿರುವ ರೇಷ್ಮೆಹುಳುಗಳು"
        },
        {
          "id": "voracious",
          "chapter": "ಅಧ್ಯಾಯ II",
          "phase": "ದೊಡ್ಡ ಹುಳು ಸಾಕಣೆ (3 ರಿಂದ 5ನೇ ಹಂತ)",
          "title": "ತೀವ್ರ ಆಹಾರ ಸೇವನೆ ಮತ್ತು ಶರವೇಗದ ಬೆಳವಣಿಗೆ",
          "lead": "5ನೇ ಹಂತದಲ್ಲಿ ರೇಷ್ಮೆ ಹುಳುಗಳು ತಮ್ಮ ಜೀವಿತಾವಧಿಯ ಒಟ್ಟು ಆಹಾರದ 85% ಗಿಂತ ಹೆಚ್ಚು ಎಲೆಗಳನ್ನು ಕೇವಲ ಏಳು ದಿನಗಳಲ್ಲಿ ತಿಂದು ಮುಗಿಸುತ್ತವೆ.",
          "details": [
            {
              "label": "ಸೂಕ್ತ ತಾಪಮಾನ",
              "value": "24°C – 26°C"
            },
            {
              "label": "ಸಾಪೇಕ್ಷ ತೇವಾಂಶ",
              "value": "70% – 75%"
            },
            {
              "label": "ಎಲೆಯ ಅವಶ್ಯಕತೆ",
              "value": "~1,150 ಕೆಜಿ ತಾಜಾ ಎಲೆ / 100 DFLs"
            },
            {
              "label": "ತೂಕದ ಹೆಚ್ಚಳ",
              "value": "ಹುಟ್ಟಿದ ತೂಕಕ್ಕಿಂತ 10,000 ಪಟ್ಟು ಹೆಚ್ಚು"
            }
          ],
          "description": "ಸಾಕಣೆ ರಾಕ್‌ನಲ್ಲಿ ಜಾಗವಿಟ್ಟು ಸಾಕುವುದರಿಂದ ಉತ್ತಮ ಗಾಳಿಯಾಡುತ್ತದೆ. ಎಲೆಗಳಲ್ಲಿ ಉತ್ತಮ ಕ್ಲೋರೊಫಿಲ್ ಮತ್ತು 70% ಗಿಂತ ಹೆಚ್ಚು ತೇವಾಂಶವು ರೇಷ್ಮೆ ಗ್ರಂಥಿಗಳ ಬೆಳವಣಿಗೆಗೆ ಅತ್ಯಗತ್ಯ.",
          "shortLabel": "ದೊಡ್ಡ ಹುಳು",
          "alt": "ಮುಂಜಾನೆಯ ಮಂಜು ಮತ್ತು ಸೂರ್ಯನ ಕಿರಣಗಳ ಕೆಳಗೆ ಹಸಿರು ಹಿಪ್ಪುನೇರಳೆ ತೋಟ"
        },
        {
          "id": "chandrike",
          "chapter": "ಅಧ್ಯಾಯ III",
          "phase": "ಚಂದ್ರಿಕೆ ಗೂಡು ಕಟ್ಟುವಿಕೆ (ನೂಲು ಸುತ್ತುವ ಹಂತ)",
          "title": "ಸಾಂಪ್ರದಾಯಿಕ ಚಂದ್ರಿಕೆಯಲ್ಲಿ ಗೂಡು ಕಟ್ಟುವ ಕಲೆ",
          "lead": "ರೇಷ್ಮೆ ಹುಳುಗಳು ಹೊಂಬಣ್ಣಕ್ಕೆ ತಿರುಗಿದಾಗ, ಆಹಾರ ತಿನ್ನುವುದನ್ನು ನಿಲ್ಲಿಸಿ ಗೂಡು ಕಟ್ಟಲು ಸಾಂಪ್ರದಾಯಿಕ ಬಿದಿರಿನ ಚಂದ್ರಿಕೆಯನ್ನು ಏರುತ್ತವೆ.",
          "details": [
            {
              "label": "ಗೂಡು ಕಟ್ಟುವ ಅವಧಿ",
              "value": "48 – 72 ನಿರಂತರ ಗಂಟೆಗಳು"
            },
            {
              "label": "8-ಆಕಾರದ ಚಲನೆ",
              "value": "3,00,000 ಕ್ಕೂ ಹೆಚ್ಚು ತಲೆಯ ಚಲನೆಗಳು"
            },
            {
              "label": "ದಾರದ ಉದ್ದ",
              "value": "ಪ್ರತಿ ಗೂಡಿಗೆ 900 – 1,500 ಮೀಟರ್"
            },
            {
              "label": "ರೇಷ್ಮೆ ಪ್ರೋಟೀನ್",
              "value": "ಫೈಬ್ರೊಯಿನ್ (75%) + ಸೆರಿಸಿನ್ ಅಂಟು (25%)"
            }
          ],
          "description": "ಪ್ರಬುದ್ಧ ರೇಷ್ಮೆ ಹುಳು ತನ್ನ ಬಾಯಿಯ ಮೂಲಕ ದ್ರವ ರೇಷ್ಮೆಯನ್ನು ಹೊರಹಾಕುತ್ತದೆ. ಗಾಳಿಗೆ ಸೋಕಿದ ತಕ್ಷಣ ಗಟ್ಟಿಯಾಗಿ ಸುಂದರವಾದ, ಗಾಳಿಯಾಡುವ ಬಲವಾದ ರೇಷ್ಮೆ ಗೂಡನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ.",
          "shortLabel": "ಚಂದ್ರಿಕೆ",
          "alt": "ಬಿದಿರಿನ ಚಂದ್ರಿಕೆಯ ಮೇಲೆ ಹೊಳೆಯುವ ಬಿಳಿ ಮತ್ತು ಚಿನ್ನದ ಬಣ್ಣದ ರೇಷ್ಮೆ ಗೂಡುಗಳು"
        },
        {
          "id": "reeling",
          "chapter": "ಅಧ್ಯಾಯ IV",
          "phase": "ಗೂಡು ಕಟಾವು ಮತ್ತು ನೂಲು ತೆಗೆಯುವಿಕೆ",
          "title": "ಹೊಳೆಯುವ ನೈಸರ್ಗಿಕ ರೇಷ್ಮೆ ನೂಲಿನ ಕಟಾವು",
          "lead": "ಗೂಡು ಕಟ್ಟಿದ 6 ರಿಂದ 8ನೇ ದಿನದಲ್ಲಿ ಎ-ಗ್ರೇಡ್ ಗೂಡುಗಳನ್ನು ಬಿಡಿಸಿ, ಗುಣಮಟ್ಟ ಪರಿಶೀಲಿಸಿ ಹೊಳೆಯುವ ಹಸಿ ರೇಷ್ಮೆ ನೂಲನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ.",
          "details": [
            {
              "label": "ವಾಣಿಜ್ಯ ರೆಂಡಿಟ್ಟಾ",
              "value": "5.5 – 7.5 ಕೆಜಿ ಗೂಡು / 1 ಕೆಜಿ ರೇಷ್ಮೆ"
            },
            {
              "label": "ದಾರದ ಶಕ್ತಿ",
              "value": "ಸಮಾನ ಗಾತ್ರದ ಉಕ್ಕಿಗಿಂತಲೂ ಹೆಚ್ಚು ಬಲಿಷ್ಠ"
            },
            {
              "label": "ಕಾಂತಿ ಮತ್ತು ಹೊಳಪು",
              "value": "ತ್ರಿಕೋನಾಕಾರದ ನೈಸರ್ಗಿಕ ಪ್ರಿಸ್ಮ್ ರಚನೆ"
            },
            {
              "label": "ರೇಷ್ಮೆ ಗ್ರೇಡ್",
              "value": "3A ಯಿಂದ 4A ಅಂತರರಾಷ್ಟ್ರೀಯ ದರ್ಜೆ"
            }
          ],
          "description": "ಬಿಸಿನೀರಿನಲ್ಲಿ ಸೆರಿಸಿನ್ ಅಂಟು ಕರಗಿ, 6 ರಿಂದ 8 ಗೂಡುಗಳ ಸೂಕ್ಷ್ಮ ಎಳೆಗಳನ್ನು ಒಗ್ಗೂಡಿಸಿ ಅಸಾಧಾರಣ ಹೊಳಪು ಮತ್ತು ಶಕ್ತಿಯುತವಾದ ರೇಷ್ಮೆ ದಾರವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತದೆ.",
          "shortLabel": "ನೂಲು ತೆಗೆಯುವಿಕೆ",
          "alt": "ಹೊಳೆಯುವ ಕಚ್ಚಾ ಚಿನ್ನದ ಮತ್ತು ಮುತ್ತಿನ ರೇಷ್ಮೆ ನೂಲುಗಳನ್ನು ರೀಲಿಂಗ್ ಮಾಡಲಾಗುತ್ತಿದೆ"
        }
      ],
      "analyzeFeedCta": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಪರೀಕ್ಷಿಸಿ",
      "estimateHarvestCta": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಿ ↗"
    },
    "features": {
      "badge": "ಸಮಗ್ರ ಕೃಷಿ ಸಾಮರ್ಥ್ಯಗಳು",
      "title": "ಸಮಗ್ರ ರೇಷ್ಮೆ ಕೃಷಿ ಬುದ್ಧಿಮತ್ತೆ",
      "subtitle": "ನಿಮ್ಮ ರೇಷ್ಮೆ ಬೆಳೆಯನ್ನು ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಅತ್ಯುತ್ತಮವಾಗಿಸಲು ನಾಲ್ಕು ವಿಶೇಷ ಮಾಡ್ಯೂಲ್‌ಗಳು.",
      "leafTitle": "ಎಲೆ ವಿಶ್ಲೇಷಣೆ ಸ್ಟುಡಿಯೋ",
      "leafDesc": "ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ಮೂಲಕ ಹಸಿರು ಸೂಚ್ಯಂಕ (ExG), ಎಲೆ ಹಸಿರು ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಕ್ಲೋರೊಫಿಲ್ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ.",
      "climateTitle": "ಲೈವ್ ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ",
      "climateDesc": "ಹುಳುಗಳ ಆರೋಗ್ಯಕ್ಕೆ ಅಗತ್ಯವಾದ ತಾಪಮಾನ ಮತ್ತು ತೇವಾಂಶದ ನೈಜ ಸಮಯದ ನಿಗಾವಣೆ.",
      "yieldTitle": "ಗೂಡು ಇಳುವರಿ ಅಂದಾಜು",
      "yieldDesc": "ಲಭ್ಯವಿರುವ ಎಲೆಯ ಆಧಾರದ ಮೇಲೆ ನಿರೀಕ್ಷಿತ ಹಸಿರು ಗೂಡಿನ ಇಳುವರಿಯನ್ನು ಮೆಷಿನ್ ಲರ್ನಿಂಗ್ ಮೂಲಕ ಅಂದಾಜಿಸಿ.",
      "recomTitle": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಸಲಹೆ",
      "recomDesc": "ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ನಿಯಮಗಳ ಆಧಾರದ ಮೇಲೆ ನಿಖರ ಮೊಟ್ಟೆ (DFLs) ಮತ್ತು ಟ್ರೇ ಜಾಗದ ಲೆಕ್ಕಾಚಾರ.",
      "exploreModule": "ಮಾಹಿತಿ ನೋಡಿ",
      "tagCv": "ಕಂಪ್ಯೂಟರ್ ವಿಷನ್",
      "tagMeteo": "ಲೈವ್ ಹವಾಮಾನ",
      "tagMl": "ಸಾಮರ್ಥ್ಯ ಸೂತ್ರ",
      "tagAgronomy": "ವೈಜ್ಞಾನಿಕ ಕೃಷಿ"
    },
    "howItWorks": {
      "badge": "ವಿಭಾಗ 05 • ಕಾರ್ಯವಿಧಾನ",
      "title": "ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
      "subtitle": "ರೇಷ್ಮೆ ಕೃಷಿಯ ನಿಖರತೆಗಾಗಿ ರೂಪಿಸಲಾದ ಪಾರದರ್ಶಕ ಡಿಜಿಟಲ್ ತಂತ್ರಜ್ಞಾನ.",
      "step1Title": "1. ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
      "step1Desc": "ನಿಮ್ಮ ಹಿಪ್ಪುನೇರಳೆ ತೋಟದಿಂದ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಿ. 5 MB ವರೆಗಿನ JPEG, PNG, WebP ಬೆಂಬಲಿಸುತ್ತದೆ.",
      "step2Title": "2. ಚಿತ್ರ ಸಂಸ್ಕರಣೆ ಮತ್ತು ಶುದ್ಧೀಕರಣ",
      "step2Desc": "ವ್ಯವಸ್ಥೆಯು ಫೋಟೋದ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷಿಸಿ, ಹಿನ್ನೆಲೆ ಶಬ್ದ ತೆಗೆದು RGB ಮತ್ತು HSV ಬಣ್ಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ.",
      "step3Title": "3. ಹಸಿರು ಸೂಚ್ಯಂಕ ಹೊರತೆಗೆಯುವಿಕೆ",
      "step3Desc": "ಹೆಚ್ಚುವರಿ ಹಸಿರು ಸೂಚ್ಯಂಕ (ExG = 2G - R - B), ಹಸಿರು ಎಲೆ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಮುಖ್ಯ ಬಣ್ಣಗಳನ್ನು ಲೆಕ್ಕಹಾಕುತ್ತದೆ.",
      "step4Title": "4. ಆರೋಗ್ಯ ಮತ್ತು ಪೌಷ್ಟಿಕತೆ ಮೌಲ್ಯಮಾಪನ",
      "step4Desc": "ಕ್ಲೋರೊಫಿಲ್ ಸಾಂದ್ರತೆಯನ್ನು ಗುರುತಿಸಿ, ಎಲೆಗಳ ಹಳದಿ ಬಣ್ಣ ಅಥವಾ ರೋಗದ ಅಪಾಯ ಪತ್ತೆಹಚ್ಚಿ ಸೂಕ್ತತೆ ತಿಳಿಸುತ್ತದೆ.",
      "step5Title": "5. ವೈಜ್ಞಾನಿಕ ಸಾಕಣೆ ಮಾರ್ಗದರ್ಶನ",
      "step5Desc": "ನಿಮ್ಮ ಎಲೆಯ ತೂಕ, ಟ್ರೇ ಜಾಗ ಮತ್ತು ಹವಾಮಾನಕ್ಕೆ ತಕ್ಕಂತೆ ವೈಯಕ್ತಿಕ ಸಾಕಣೆ ಸಲಹೆ ಪಡೆಯಿರಿ.",
      "step6Title": "6. ಕ್ರಿಯಾತ್ಮಕ ರೇಷ್ಮೆ ಸಾಕಣೆ ಬೆಂಬಲ",
      "step6Desc": "ರೈತರಿಗೆ ಮೇವು ಹೊಂದಾಣಿಕೆ, ರೋಗ ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ಗೂಡಿನ ಇಳುವರಿ ಹೆಚ್ಚಿಸಲು ಸ್ಪಷ್ಟ ಮತ್ತು ಪಾರದರ್ಶಕ ಫಲಿತಾಂಶಗಳನ್ನು ಒದಗಿಸಲಾಗುತ್ತದೆ.",
      "separateModulesTitle": "ಸ್ವತಂತ್ರ ವಿಶ್ಲೇಷಣಾತ್ಮಕ ಮಾಡ್ಯೂಲ್‌ಗಳು:",
      "separateModulesDesc": "ದಯವಿಟ್ಟು ಗಮನಿಸಿ: ಹವಾಮಾನ ವಿಶ್ಲೇಷಣೆ (ನೇರ ಓಪನ್-ಮೆಟಿಯೊ ಮಾಹಿತಿ) ಮತ್ತು ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಮುನ್ಸೂಚನೆ (ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಮತ್ತು CSRTI ಮೈಸೂರು ಸೂತ್ರಗಳು) ಪ್ರತ್ಯೇಕ ವಿಶ್ಲೇಷಣಾ ಘಟಕಗಳಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ. ನೀವು ಪ್ರತಿಯೊಂದನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಬಳಸಬಹುದು ಅಥವಾ ಒಟ್ಟಾಗಿ ಸಂಯೋಜಿಸಬಹುದು.",
      "stepLabel": "ಹಂತ",
      "step1Detail": "5 MB ವರೆಗಿನ JPEG, PNG ಮತ್ತು WebP ಫಾರ್ಮ್ಯಾಟ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.",
      "step2Detail": "FastAPI ಬ್ಯಾಕೆಂಡ್‌ನಲ್ಲಿ Pillow ಮತ್ತು NumPy ಅಲ್ಗಾರಿದಮ್‌ಗಳ ಮೂಲಕ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.",
      "step3Detail": "ರೈತರು ಜಿಲ್ಲೆ ಅಥವಾ GPS ಮೂಲಕ ಹವಾಮಾನ ಹಾಗೂ ಕೀಟಗಳ ಉಷ್ಣತೆಯ ಒತ್ತಡವನ್ನು ಪರೀಕ್ಷಿಸಬಹುದು.",
      "step4Detail": "ಮಾಹಿತಿಯಲ್ಲಿ ಎಲೆಯ ತೂಕ (ಕೆಜಿ), ಬೆಡ್ ಜಾಗ (ಚದರ ಅಡಿ) ಮತ್ತು ತಳಿ ಸೇರಿವೆ.",
      "step5Detail": "ನಿಮ್ಮ ಮುಂದಿನ ಬ್ಯಾಚ್ ಎಲೆಯ ಕೊರತೆಯಿಂದ ಸೀಮಿತವಾಗಿದೆಯೇ ಅಥವಾ ಜಾಗದ ಕೊರತೆಯಿಂದಲೇ ಎಂಬುದನ್ನು ಗುರುತಿಸುತ್ತದೆ.",
      "step6Detail": "ನೈಜ ಹವಾಮಾನ ವೀಕ್ಷಣೆ ಮತ್ತು ML ಅಂದಾಜುಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ.",
      "modularArchitectureTitle": "ಮಾಡ್ಯುಲರ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಮಾಹಿತಿ",
      "modularArchitectureDesc": "ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಪ್ರತ್ಯೇಕ ಮಾಡ್ಯೂಲ್‌ಗಳೊಂದಿಗೆ ವಿನ್ಯಾಸಗೊಂಡಿದೆ. ನೀವು ಕೇವಲ ಫೋಟೋಗಳ ಮೂಲಕ ಎಲೆ ಪರೀಕ್ಷಿಸಬಹುದು, ಸಂಖ್ಯೆಗಳನ್ನು ನಮೂದಿಸದೆ ಹವಾಮಾನ ತಿಳಿಯಬಹುದು ಅಥವಾ ಲಭ್ಯವಿರುವ ಎಲೆ ಮತ್ತು ಜಾಗದ ಆಧಾರದ ಮೇಲೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಬಹುದು."
    },
    "workspace": {
      "sectionTitle": "ರೇಷ್ಮೆ ಕೃಷಿ ವಿಶ್ಲೇಷಣಾ ಕಾರ್ಯಸ್ಥಳ",
      "sectionSubtitle": "ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ನಿಮ್ಮ ಹಿಪ್ಪುನೇರಳೆ ತೋಟದ ದೃಶ್ಯ ಹಾಗೂ ಹವಾಮಾನದ ಸಂಪೂರ್ಣ ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ.",
      "uploadHeading": "1. ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ಫೋಟೋ ಇನ್‌ಪುಟ್",
      "dragDropText": "ಎಲೆಯ ಫೋಟೋವನ್ನು ಇಲ್ಲಿಗೆ ಎಳೆಯಿರಿ ಅಥವಾ",
      "browseButton": "ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ",
      "cameraButton": "📸 ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      "photoTip": "ಸಲಹೆ: ಹಗಲಿನ ಬೆಳಕಿನಲ್ಲಿ ಒಂದು ಎಲೆಯನ್ನು ಸಮತಟ್ಟಾದ ಜಾಗದಲ್ಲಿಟ್ಟು ನಿಶ್ಚಲವಾಗಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
      "offlineError": "ನೆಟ್‌ವರ್ಕ್ ಸಿಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
      "supportsText": "JPEG, PNG, WebP ಬೆಂಬಲಿತ (ಗರಿಷ್ಠ 5 MB)",
      "selectedImage": "ಆಯ್ಕೆಮಾಡಿದ ಫೋಟೋ:",
      "changeImage": "ಬದಲಾಯಿಸಿ",
      "removeImage": "ತೆಗೆದುಹಾಕಿ",
      "farmInputsHeading": "2. ತೋಟದ ಸಾಕಣೆ ವಿವರಗಳು",
      "leafQuantityLabel": "ಲಭ್ಯವಿರುವ ತಾಜಾ ಎಲೆಯ ತೂಕ (ಕೆಜಿ)",
      "leafQuantityHint": "ಮುಂದಿನ 25-30 ದಿನಗಳ ಇಡೀ ಸಾಕಣೆ ಬ್ಯಾಚ್‌ಗೆ ಲಭ್ಯವಿರುವ ಅಂದಾಜು ಎಲೆ.",
      "spaceLabel": "ಸಾಕಣೆ ಬೆಡ್ / ಟ್ರೇ ವಿಸ್ತೀರ್ಣ (ಚದರ ಅಡಿ)",
      "spaceHint": "5ನೇ ಹಂತದ ದೊಡ್ಡ ಹುಳುಗಳಿಗೆ ಲಭ್ಯವಿರುವ ಒಟ್ಟು ಸ್ವಚ್ಛ ಟ್ರೇಗಳ ನೆಲದ ವಿಸ್ತೀರ್ಣ.",
      "breedLabel": "ರೇಷ್ಮೆ ತಳಿ",
      "breedHint": "ನಿಮ್ಮ ತೋಟದಲ್ಲಿ ಸಾಕುತ್ತಿರುವ ವಾಣಿಜ್ಯ ಹೈಬ್ರಿಡ್ ತಳಿ.",
      "locationLabel": "ರೇಷ್ಮೆ ಬೆಳೆಯುವ ಜಿಲ್ಲೆ / ಸ್ಥಳ",
      "useGpsButton": "📍 ತೋಟದ ಜಿಪಿಎಸ್ ಪತ್ತೆಹಚ್ಚಿ",
      "detectingGps": "ತೋಟದ ಜಿಪಿಎಸ್ ಶೋಧಿಸಲಾಗುತ್ತಿದೆ...",
      "analyzeButton": "🌿 ಸಂಪೂರ್ಣ AI ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ",
      "analyzingButton": "ಕೃಷಿ ಮಾಹಿತಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
      "backendOffline": "ಸರ್ವರ್ ಸಂಪರ್ಕದಲ್ಲಿಲ್ಲ. ಫಲಿತಾಂಶಗಳು ಸ್ಥಳೀಯ ಅಂದಾಜುಗಳನ್ನು ಬಳಸುತ್ತವೆ.",
      "fastApiConnecting": "FastAPI ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕಗೊಳ್ಳುತ್ತಿದೆ:",
      "validationUnsupported": "ಅಮಾನ್ಯ ಫೈಲ್ ಮಾದರಿ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟ JPEG, PNG ಅಥವಾ WebP ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ."
    },
    "leafSection": {
      "heading": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ದೃಶ್ಯ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ",
      "supportingText": "ನಿಮ್ಮ ಮೊಬೈಲ್ ಫೋಟೋದಿಂದಲೇ ಕ್ಲೋರೊಫಿಲ್ ಸಾಂದ್ರತೆ, ಹಳದಿ ಬಣ್ಣ ಮತ್ತು ಎಲೆಯ ಗುಣಮಟ್ಟವನ್ನು ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಿ.",
      "dragDropText": "ಎಲೆಯ ಫೋಟೋವನ್ನು ಇಲ್ಲಿಗೆ ಎಳೆಯಿರಿ ಅಥವಾ",
      "browseButton": "ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ",
      "cameraButton": "📸 ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      "photoTip": "ಸಲಹೆ: ಹಗಲಿನ ಬೆಳಕಿನಲ್ಲಿ ಒಂದು ಎಲೆಯನ್ನು ಸಮತಟ್ಟಾದ ಜಾಗದಲ್ಲಿಟ್ಟು ನಿಶ್ಚಲವಾಗಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
      "offlineError": "ನೆಟ್‌ವರ್ಕ್ ಸಿಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
      "supportsText": "JPEG, PNG, WebP ಬೆಂಬಲಿತ (ಗರಿಷ್ಠ 5 MB)",
      "selectedImage": "ಆಯ್ಕೆಮಾಡಿದ ಫೋಟೋ:",
      "changeImage": "ಬದಲಾಯಿಸಿ",
      "removeImage": "ತೆಗೆದುಹಾಕಿ",
      "scanningNotice": "ಲೈವ್ CV ಸ್ಕ್ಯಾನರ್ ಕ್ಲೋರೊಫಿಲ್ ಪರೀಕ್ಷಿಸುತ್ತಿದೆ",
      "scannerActive": "ದೃಶ್ಯ ಸ್ಕ್ಯಾನರ್ ಸಕ್ರಿಯವಾಗಿದೆ",
      "cvNotice": "ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ಮಾಹಿತಿ:",
      "decodedRes": "ರೆಸಲ್ಯೂಶನ್",
      "greenCoverage": "ಹಸಿರು ವ್ಯಾಪ್ತಿ",
      "chlorophyllSpectrum": "ಕ್ಲೋರೊಫಿಲ್ ಸ್ಪೆಕ್ಟ್ರಮ್",
      "exgIndex": "ExG ಸೂಚ್ಯಂಕ",
      "normalizedExg": "ಸಾಮಾನ್ಯೀಕರಿಸಿದ 2G - R - B",
      "nonGreenRatio": "ಹಸಿರಲ್ಲದ ಅನುಪಾತ",
      "chlorosisShadow": "ಹಳದಿ ಕಲೆ / ನೆರಳು",
      "hsvHueCenter": "HSV ವರ್ಣ ಕೇಂದ್ರ",
      "saturation": "ತೀವ್ರತೆ:",
      "dominantSwatches": "ಪ್ರಮುಖ ವರ್ಣದ್ರವ್ಯಗಳ ಮಾದರಿ:",
      "cvObservations": "ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ವೀಕ್ಷಣೆಗಳು:",
      "validationUnsupported": "ಅಮಾನ್ಯ ಫೈಲ್ ಮಾದರಿ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟ JPEG, PNG ಅಥವಾ WebP ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
      "validationSizeExceeded": "ಚಿತ್ರವು 5 MB ಮಿತಿಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ. ದಯವಿಟ್ಟು ಚಿಕ್ಕ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.",
      "diseaseDiagnosisTitle": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ರೋಗ ಪತ್ತೆ",
      "diseaseDiagnosisSubtitle": "48-D ಮಲ್ಟಿ-ಫೀಚರ್ ಸಪೋರ್ಟ್ ವೆಕ್ಟರ್ ಮೆಷಿನ್ (97.21% ಬೆಂಚ್‌ಮಾರ್ಕ್ ನಿಖರತೆ)",
      "silkwormSafety": "ರೇಷ್ಮೆ ಹುಳು ಆಹಾರ ಸುರಕ್ಷತೆ",
      "safeToFeed": "ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಸುರಕ್ಷಿತ",
      "safeInstars": "ಎಲ್ಲಾ ಹಂತಗಳು (ಚಾಕಿ ಮತ್ತು ದೊಡ್ಡ ಹುಳುಗಳು)",
      "unsafeToFeed": "ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಅಪಾಯಕಾರಿ",
      "unsafeInstars": "1 ರಿಂದ 4 ನೇ ಹಂತಕ್ಕೆ ನೀಡಬೇಡಿ",
      "causalPathogen": "ಕಾರಕ ರೋಗಾಣು:",
      "diagnosticConfidence": "ನಿಖರತೆ ನಂಬಿಕೆ",
      "treatmentAdvisory": "ರೋಗ ಚಿಕಿತ್ಸಾ ಸಲಹೆ:",
      "classProbabilities": "ರೋಗ ಸಂಭವನೀಯತೆಯ ಹಂಚಿಕೆ",
      "healthyLabel": "ಆರೋಗ್ಯಕರ ಎಲೆಗಳು",
      "leafRustLabel": "ಎಲೆ ತುಕ್ಕು ರೋಗ (Cerotelium fici)",
      "leafSpotLabel": "ಎಲೆ ಚುಕ್ಕೆ ರೋಗ (Cercospora moricola)",
      "benchmarkAccuracy": "97.21% ನಿಖರತೆ",
      "twoStageTitle": "ದ್ವಿ-ಹಂತದ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ಸಂರಚನೆ",
      "twoStageSubtitle": "ಹಂತ 1 (YOLO ಸ್ಥಳೀಯ ರೋಗ ಪತ್ತೆ) ➔ ಹಂತ 2 (SVM 48-D ಕ್ಲಿನಿಕಲ್ ರೋಗ ನಿರ್ಣಯ)",
      "stage1Title": "ಹಂತ 1: ಪ್ರಾದೇಶಿಕ ರೋಗ ಪತ್ತೆ (YOLOv8)",
      "stage2Title": "ಹಂತ 2: ಕ್ಲಿನಿಕಲ್ ವರ್ಗೀಕರಣ (48-D SVM)",
      "annotatedFoliar": "ಗುರುತಿಸಲಾದ ಎಲೆಯ ಚಿತ್ರ (ಪ್ರಾದೇಶಿಕ ROI ಓವರ್‌ಲೇ)",
      "boxNormalizedTip": "ನಿರ್ದೇಶಾಂಕ ಸಮತೋಲನದಿಂದ ಅಳವಡಿಸಲಾದ ಬಾಕ್ಸ್‌ಗಳು",
      "noFocalLesions": "ಯಾವುದೇ ಪ್ರತ್ಯೇಕ ರೋಗದ ಕಲೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
      "noFocalLesionsDesc": "ಎಲೆಯ ಮೇಲ್ಮೈಯಲ್ಲಿ ಯಾವುದೇ ಪ್ರತ್ಯೇಕ ರೋಗದ ಕಲೆಗಳು ಅಥವಾ ಗುಳ್ಳೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಸಂಪೂರ್ಣ ಎಲೆಯನ್ನು ಹಂತ 2 ರ 48-D ಸ್ಪೆಕ್ಟ್ರೋಮೆಟ್ರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.",
      "clickBoxTip": "ಸಲಹೆ: ಪ್ರಾದೇಶಿಕ ವರ್ಗೀಕರಣವನ್ನು ನೋಡಲು ಮೇಲಿನ ಯಾವುದೇ ಕಿತ್ತಳೆ ಬಾಕ್ಸ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.",
      "auxDescriptors": "ಸಹಾಯಕ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ವಿವರಗಳು (LBP, ಹಿಸ್ಟೋಗ್ರಾಮ್, ಎಲೆಯ ಆಕಾರ)",
      "lbpTextureTitle": "LBP ಸೂಕ್ಷ್ಮ ವಿನ್ಯಾಸ (P=8, R=1)",
      "colorHistTitle": "ಮಲ್ಟಿ-ಚಾನೆಲ್ ಹಿಸ್ಟೋಗ್ರಾಮ್",
      "contourMorphTitle": "ಎಲೆಯ ಆಕಾರ ಮತ್ತು ಬಾಹ್ಯರೇಖೆ",
      "opencvPreTitle": "OpenCV ಪೂರ್ವ-ಸಂಸ್ಕರಣೆ",
      "regionLabel": "ಪ್ರದೇಶ",
      "dominantVisual": "ಪ್ರಮುಖ ದೃಶ್ಯ ಲಕ್ಷಣ:",
      "peakConfidence": "ಗರಿಷ್ಠ ನಿಖರತೆ:",
      "yoloNote": "ಗಮನಿಸಿ: YOLO ಕೇವಲ ಸ್ಥಳೀಯ ಗಡಿಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ. ಅಧಿಕೃತ ರೋಗ ನಿರ್ಣಯವನ್ನು ಕೆಳಗಿನ 48-D SVM ಮಾದರಿಯು ನಿರ್ವಹಿಸುತ್ತದೆ.",
      "visualFeaturesComputed": "ದೃಶ್ಯ ಲಕ್ಷಣಗಳ ಲೆಕ್ಕಾಚಾರ",
      "dominantPigments": "ಪ್ರಮುಖ ವರ್ಣದ್ರವ್ಯಗಳು:",
      "observationLabel": "ವೀಕ್ಷಣೆ:",
      "awaitingImage": "ಎಲೆಯ ಚಿತ್ರಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ",
      "awaitingImageDesc": "ಎಡಭಾಗದಲ್ಲಿ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಕ್ಲೋರೊಫಿಲ್ ಲೆಕ್ಕಹಾಕಲು 'ಎಲೆಯ ಬಣ್ಣ ಮತ್ತು ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಿಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
      "extractingPigments": "ಎಲೆಯ ವರ್ಣದ್ರವ್ಯಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
      "analyzeBtn": "ಎಲೆಯ ಬಣ್ಣ ಮತ್ತು ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಿಸಿ",
      "inconclusive": "ಅನಿರ್ದಿಷ್ಟ — ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ",
      "inconclusiveDesc": "ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿ ಪರಿಶೀಲನೆ ಇಲ್ಲದೆ ಹುಳುಗಳಿಗೆ ನೀಡಬೇಡಿ",
      "visualReflectanceFeatures": "ದೃಶ್ಯ ಪ್ರತಿಫಲನ ಮತ್ತು ವಿವರಣಾತ್ಮಕ ಲಕ್ಷಣಗಳು:",
      "recommendedNextAction": "ಶಿಫಾರಸು ಮಾಡಿದ ಮುಂದಿನ ಕ್ರಮ:",
      "pathologicalLimitations": "ಮಾದರಿ ಮಿತಿಗಳು ಮತ್ತು ರೋಗಶಾಸ್ತ್ರೀಯ ವಾಸ್ತವತೆಗಳು:",
      "greenCoverageRatio": "ಹಸಿರು ಆವರಣ ಅನುಪಾತ",
      "chlorophyllAreaDesc": "ಎಲೆಯ ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಕ್ಲೋರೊಫಿಲ್ ಉಪಸ್ಥಿತಿ",
      "excessGreenIndex": "ಎಕ್ಸೆಸ್ ಗ್ರೀನ್ ಇಂಡೆಕ್ಸ್ (ExG)",
      "normalizedReflectanceDesc": "ಪ್ರತಿಫಲನ ಸೂತ್ರ: 2G - R - B",
      "dominantSurfacePigments": "ಮೇಲ್ಮೈ ಪ್ರಮುಖ ವರ್ಣದ್ರವ್ಯಗಳು:",
      "observationMorphology": "ವೀಕ್ಷಣೆ ಮತ್ತು ರೂಪರೇಖೆ:",
      "preliminaryNoticeTitle": "ಪ್ರಾಥಮಿಕ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಮಾಹಿತಿ:",
      "preliminaryNoticeDesc": "ಈ ತಂತ್ರಜ್ಞಾನವು ಕೇವಲ ದೃಶ್ಯ ಕ್ಲೋರೊಫಿಲ್ ಆಧಾರದ ಮೇಲೆ ಸಲಹೆ ನೀಡುತ್ತದೆ. ಇದು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
      "uniformChlorophyllDesc": "ಎಲೆಯುದ್ದಕ್ಕೂ ಸಮಾನ ಕ್ಲೋರೊಫಿಲ್ ಹರಡುವಿಕೆ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ನೀಡಲು ಸೂಕ್ತ.",
      "resolutionLabel": "ರೆಸಲ್ಯೂಶನ್:",
      "formatLabel": "ಫಾರ್ಮ್ಯಾಟ್:",
      "fileSizeLabel": "ಫೈಲ್ ಗಾತ್ರ:",
      "pillowCvChip": "ಪಿಲ್ಲೋ ಮತ್ತು ನಂಪೈ ಸಿವಿ",
      "badge": "ವಿಭಾಗ 02 • ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ವಿಶ್ಲೇಷಣೆ",
      "description": "ನಿಮ್ಮ ಮೊಬೈಲ್ ಫೋಟೋದಿಂದಲೇ ಕ್ಲೋರೊಫಿಲ್ ಸಾಂದ್ರತೆ, ಹಳದಿ ಬಣ್ಣ ಮತ್ತು ಎಲೆಯ ಗುಣಮಟ್ಟವನ್ನು ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಿ.",
      "spectrumDesc": "ಕ್ಲೋರೊಫಿಲ್ ಪ್ರತಿಫಲನ, HSV ವರ್ಣಪಟಲ ಮತ್ತು ಬಣ್ಣಬದಲಾವಣೆ ಸೂಚ್ಯಂಕ",
      "uploadInstruction": "ಎಲೆಯ ಛಾಯಾಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
      "uploadSubtext": "JPEG, PNG, ಅಥವಾ WebP (ಗರಿಷ್ಠ 5 MB)",
      "buttonAnalyze": "ಎಲೆಯ ಬಣ್ಣ ಮತ್ತು ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಿಸಿ",
      "roiExperimentalBadge": "ಸಂಭವನೀಯ ಎಲೆ ಗಾಯಗಳು (ROI) • ಪ್ರಾಯೋಗಿಕ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್ ಪತ್ತೆ",
      "regionsLabel": "ಪ್ರದೇಶಗಳು",
      "pending": "ಬಾಕಿ ಇದೆ",
      "yoloAlt": "YOLO ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ನೊಂದಿಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ",
      "previewAlt": "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ಮುನ್ನೋಟ",
      "previewUnavailable": "ಚಿತ್ರದ ಮುನ್ನೋಟ ಲಭ್ಯವಿಲ್ಲ",
      "identifiedPrefix": "ಎಲೆಯ ಮೇಲ್ಮೈಯಲ್ಲಿ",
      "identifiedSuffix": "ಗುರುತಿಸಲಾಗಿದೆ.",
      "awaitingSvm": "SVM ವರ್ಗೀಕರಣಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
      "uniformityLabel": "ಏಕರೂಪತೆ:",
      "roughnessLabel": "ಒರಟುತನ:",
      "peakHueLabel": "ಗರಿಷ್ಠ ವರ್ಣ ಕೋನ:",
      "grBalanceLabel": "ಹಸಿರು/ಕೆಂಪು ಸಮತೋಲನ:",
      "hueEntropyLabel": "ವರ್ಣ ಎಂಟ್ರೋಪಿ:",
      "solidityLabel": "ದೃಢತೆ:",
      "compactnessLabel": "ಸಾಂದ್ರತೆ:",
      "otsuLabel": "ಓಟ್ಸು ಮಿತಿ:",
      "edgeDensityLabel": "ಅಂಚಿನ ಸಾಂದ್ರತೆ:",
      "leafPixelRatioLabel": "ಎಲೆ ಪಿಕ್ಸೆಲ್ ಅನುಪಾತ:",
      "demoMode": "ಡೆಮೊ ಮೋಡ್",
      "selectImageFirst": "ದಯವಿಟ್ಟು ಮೊದಲು ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
      "analyzeFailed": "ಎಲೆಯ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಲು ವಿಫಲವಾಗಿದೆ."
    },
    "climateSection": {
      "heading": "ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ಮತ್ತು ಪರಿಸರ ಸೂಕ್ತತೆ",
      "supportingText": "ಆರೋಗ್ಯಕರ ರೇಷ್ಮೆ ಗೂಡು ಕಟ್ಟಲು ಪ್ರಸ್ತುತ ವಾತಾವರಣದ ತಾಪಮಾನ, ತೇವಾಂಶ ಮತ್ತು ಮಳೆಯ ಲೈವ್ ನಿಗಾವಣೆ.",
      "optimalTemp": "ಸೂಕ್ತ: 23° - 28°C",
      "optimalHumidity": "ಸೂಕ್ತ: 70% - 85%",
      "liveBadge": "ನೇರ ಹವಾಮಾನ ಮೇಲ್ವಿಚಾರಣೆ",
      "gpsButton": "ತೋಟದ ಸ್ಥಳೀಯ ಹವಾಮಾನ ಸಿಂಕ್ ಮಾಡಿ",
      "station": "ಕೇಂದ್ರ",
      "source": "ಮೂಲ",
      "temperature": "ತಾಪಮಾನ",
      "humidity": "ತೇವಾಂಶ",
      "condition": "ಹವಾಮಾನ ಸ್ಥಿತಿ",
      "windSpeed": "ಗಾಳಿಯ ವೇಗ",
      "precipitation": "ಮಳೆ:",
      "naturalVentilation": "ನೈಸರ್ಗಿಕ ಬೆಡ್ ಗಾಳಿಯಾಡುವಿಕೆ",
      "microclimateAdvisory": "ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ಕೃಷಿ-ವೈಜ್ಞಾನಿಕ ವಿಶ್ಲೇಷಣೆ:",
      "liveTimestamp": "ನೇರ ಹವಾಮಾನ ಮಾಹಿತಿ • ಸಮಯ:",
      "gpsAcquired": "ಜಿಪಿಎಸ್ ಪಡೆಯಲಾಗಿದೆ:",
      "gpsError": "ಸ್ಥಳ ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಆಯ್ಕೆಮಾಡಿದ ಜಿಲ್ಲೆಯನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.",
      "gpsNotSupported": "ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಪತ್ತೆ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ಜಿಲ್ಲೆಯನ್ನು ನೇರವಾಗಿ ಆಯ್ಕೆಮಾಡಿ.",
      "selectDistrict": "ಜಿಲ್ಲೆ / ಹವಾಮಾನ ಕೇಂದ್ರ ಆಯ್ಕೆಮಾಡಿ:",
      "stabilityHeading": "ವಾತಾವರಣದ ಸ್ಥಿರತೆ ಮತ್ತು ಉಷ್ಣತಾ ಸುರಕ್ಷತಾ ಶ್ರೇಣಿ",
      "outdoorNoticeTitle": "ಹೊರಾಂಗಣ ಪರಿಸರ ಮತ್ತು ಸಾಕಣೆ ಕೊಠಡಿ ನಡುವಿನ ವ್ಯತ್ಯಾಸ:",
      "outdoorNoticeText": "ಈ ಅಂಕಿಅಂಶಗಳು ಪ್ರಾದೇಶಿಕ ಹವಾಮಾನವನ್ನು ಪ್ರತಿಬಿಂಬಿಸುತ್ತವೆ. ರೇಷ್ಮೆ ಸಾಕಣೆ ಮನೆಯೊಳಗೆ ಗಾಳಿ, ಒದ್ದೆ ಚೀಲಗಳು ಅಥವಾ ಹೀಟರ್ ಬಳಸಿ ಸೂಕ್ತ ಹವಾಮಾನವನ್ನು ನಿಯಂತ್ರಿಸಬೇಕು.",
      "lowHumidityAlertTitle": "ಗಂಭೀರ ಕಡಿಮೆ ತೇವಾಂಶದ ಎಚ್ಚರಿಕೆ:",
      "lowHumidityAlertText": "ಸಾಪೇಕ್ಷ ತೇವಾಂಶವು 60% ಕ್ಕಿಂತ ಕಡಿಮೆಯಿದೆ. ಎಲೆಗಳು ಬೇಗನೆ ಒಣಗುವುದರಿಂದ ಹುಳುಗಳು ತಿನ್ನುವುದಿಲ್ಲ. ಚಾಕಿ ಬೆಡ್‌ಗಳನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಿಂದ ಮುಚ್ಚಿ ಮತ್ತು ಕೋಣೆಯಲ್ಲಿ ಒದ್ದೆ ಗೋಣಿಚೀಲಗಳನ್ನು ನೇತುಹಾಕಿ ತೇವಾಂಶ ಕಾಪಾಡಿ!",
      "chawkiTitle": "ಚಾಕಿ (1 ಮತ್ತು 2 ನೇ ಹಂತ)",
      "lateAgeTitle": "ದೊಡ್ಡ ಹುಳುಗಳು (4 ಮತ್ತು 5 ನೇ ಹಂತ)",
      "chawkiNorms": "26-28°C • 80-85% RH (ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಡಿ ಎಳೆಯ ಕತ್ತರಿಸಿದ ಎಲೆಗಳು)",
      "lateAgeNorms": "24-26°C • 70-75% RH (ಉತ್ತಮ ಗಾಳಿಯಾಡುವಿಕೆಯೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಕಡ್ಡಿಗಳು)",
      "sourceLive": "ನೇರ ಹವಾಮಾನ ಮಾಹಿತಿ (ಓಪನ್-ಮೆಟಿಯೊ)",
      "sourceCached": "ಕ್ಯಾಶ್ ಮಾಡಲಾದ ವೀಕ್ಷಣೆಗಳು",
      "sourceOffline": "ಜಿಲ್ಲಾ ಐತಿಹಾಸಿಕ ಮಾನದಂಡ (ಆಫ್‌ಲೈನ್ ಬ್ಯಾಕ್‌ಅಪ್)",
      "detectGps": "ತೋಟದ GPS ಪತ್ತೆಮಾಡಿ",
      "csbBenchmarksTitle": "ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ಮಾನದಂಡಗಳು",
      "csbBenchmarksDesc": "ರೇಷ್ಮೆ ಹುಳುಗಳು (ಬೊಂಬಿಕ್ಸ್ ಮೋರಿ) ಸೂಕ್ಷ್ಮ ಶೀತ-ರಕ್ತದ ಕೀಟಗಳಾಗಿವೆ. ತಾಪಮಾನ ಮತ್ತು ಆರ್ದ್ರತೆಯು ಜೀರ್ಣಕಾರಿ ಕಿಣ್ವಗಳ ಸ್ರವಿಸುವಿಕೆ, ಬೆಳವಣಿಗೆಯ ದರ, ಗೂಡಿನ ನೂಲಿನ ಉದ್ದ ಮತ್ತು ಸಾವಿನ ಅಪಾಯವನ್ನು ನೇರವಾಗಿ ನಿಯಂತ್ರಿಸುತ್ತವೆ.",
      "optimalZone": "✓ ಸೂಕ್ತ ವಲಯ (23°C – 28°C)",
      "optimalZoneDesc": "ತ್ವರಿತ ಎಲೆ ಸೇವನೆ, ಉತ್ತಮ ಗೂಡಿನ ಕವಚದ ಪ್ರಮಾಣ ಮತ್ತು ಕಡಿಮೆ ರೋಗದ ಪ್ರಮಾಣವನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ. ಚಾಕಿ ಹಂತದಲ್ಲಿ 70% - 85% ಮತ್ತು 5ನೇ ಹಂತದಲ್ಲಿ 70% - 75% ಆರ್ದ್ರತೆ ಕಾಪಾಡಿ.",
      "suboptimalZone": "⚠ ಮಧ್ಯಮ ಮಟ್ಟ (20°C – 23°C / 28°C – 31°C)",
      "suboptimalZoneDesc": "23°C ಗಿಂತ ಕಡಿಮೆ ತಾಪಮಾನವು ಜೀರ್ಣಕ್ರಿಯೆಯನ್ನು ನಿಧಾನಗೊಳಿಸಿ ಅವಧಿಯನ್ನು 3-5 ದಿನ ಹೆಚ್ಚಿಸುತ್ತದೆ. 28°C ಗಿಂತ ಹೆಚ್ಚು ನಿರ್ಜಲೀಕರಣ ಹೆಚ್ಚಿಸುತ್ತದೆ. ಗಾಳಿಯಾಡುವಿಕೆ ಅಥವಾ ತೇವಾಂಶ ಚೀಲಗಳನ್ನು ಬಳಸಿ.",
      "criticalStressZone": "✕ ಗಂಭೀರ ಒತ್ತಡ (>31°C ಅಥವಾ <18°C)",
      "criticalStressZoneDesc": "ಹೆಚ್ಚಿನ ತಾಪಮಾನ ಮತ್ತು >85% ಆರ್ದ್ರತೆಯು ಗ್ರಾಸ್ಸೇರಿ ಮತ್ತು ಫ್ಲಾಚೇರಿ ರೋಗಗಳಿಗೆ ಕಾರಣವಾಗುತ್ತದೆ. ತಕ್ಷಣ ತಂಪಾಗಿಸುವಿಕೆ ಮತ್ತು ಬೆಡ್ ಸುಣ್ಣ ಧೂಳು ಹಾಕುವುದು ಕಡ್ಡಾಯ.",
      "syncing": "ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...",
      "refreshObservations": "ಹವಾಮಾನ ನವೀಕರಿಸಿ",
      "badge": "ವಿಭಾಗ 03 • ಪರಿಸರ ಹವಾಮಾನ ವಿಶ್ಲೇಷಣೆ",
      "calm": "ಶಾಂತ",
      "kmhUnit": "ಕಿಮೀ/ಗಂಟೆ",
      "fetchFailed": "ನೇರ ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲು ವಿಫಲವಾಗಿದೆ."
    },
    "yieldSection": {
      "featureTitle": "ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "heading": "ನಾನು ಎಷ್ಟು ರೇಷ್ಮೆ ಹುಳುಗಳನ್ನು ಸಾಕಬೇಕು?",
      "supportingText": "ಲಭ್ಯವಿರುವ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಕೊಯ್ಲು ಮತ್ತು ಸಾಕಣೆ ಶೆಡ್ ನೆಲದ ವಿಸ್ತೀರ್ಣದ ಆಧಾರದ ಮೇಲೆ 1 ಚಕ್ರಕ್ಕೆ ಗರಿಷ್ಠ ಶಿಫಾರಸು ಮಾಡಿದ ರೇಷ್ಮೆ ಹುಳುಗಳನ್ನು ಲೆಕ್ಕಹಾಕಿ.",
      "badge": "AI-ಆಧಾರಿತ ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಮುನ್ಸೂಚನೆ",
      "modelArchitecture": "ಲೆಕ್ಕಾಚಾರ ಎಂಜಿನ್:",
      "projectedHarvest": "ಗರಿಷ್ಠ ಶಿಫಾರಸು ಮಾಡಿದ ರೇಷ್ಮೆ ಹುಳುಗಳು (1 ಚಕ್ರ)",
      "silkwormsUnit": "ವೈಯಕ್ತಿಕ ರೇಷ್ಮೆ ಹುಳುಗಳು",
      "equivalentDflsLabel": "ಸಮಾನ ಮೊಟ್ಟೆ ಪ್ರಮಾಣ (450 ಹುಳುಗಳು/DFL):",
      "predictionRange": "ಸಂಪನ್ಮೂಲ-ಮಿತಿ ವ್ಯಾಪ್ತಿ:",
      "inputBasis": "ಇನ್‌ಪುಟ್ ಸಾರಾಂಶ:",
      "freshLeafBiomass": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ",
      "floorSpaceSummary": "ಶೆಡ್ ವಿಸ್ತೀರ್ಣ",
      "sqftUnit": "ಚದರ ಅಡಿ",
      "breed": "ತಳಿ:",
      "limitingFactorLabel": "ಮಿತಿಗೊಳಿಸುವ ಅಂಶ:",
      "limitingTag": "ಮಿತಿ",
      "leafCapacityTitle": "ಎಲೆ-ಆಧಾರಿತ ಸಾಮರ್ಥ್ಯ",
      "spaceCapacityTitle": "ಜಾಗ-ಆಧಾರಿತ ಸಾಮರ್ಥ್ಯ",
      "leafNormSummary": "ಸೂತ್ರ: (ಎಲೆ ಕೆಜಿ / 1,100) × 50,000",
      "spaceNormSummary": "ಸೂತ್ರ: (ಶೆಡ್ ವಿಸ್ತೀರ್ಣ ಚ.ಅಡಿ / 400) × 50,000",
      "explanationTitle": "ಶಿಫಾರಸಿನ ವಿವರಣೆ:",
      "climateAdvisoryLabel": "🌡️ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ಸಲಹೆ:",
      "awaitingInputsMsg": "ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಲು ಲಭ್ಯವಿರುವ ಎಲೆ ಕೊಯ್ಲು (ಕೆಜಿ), ಶೆಡ್ ವಿಸ್ತೀರ್ಣ (ಚ.ಅಡಿ) ಮತ್ತು ತಳಿಯನ್ನು ನಮೂದಿಸಿ.",
      "benchmarkValidation": "ಸಂಪನ್ಮೂಲ ಮಿತಿ ಪರಿಶೀಲನೆ:",
      "testBatches": "ಪರೀಕ್ಷಾ ಬ್ಯಾಚ್‌ಗಳು:",
      "rigorNotice": "ಲೆಕ್ಕಾಚಾರ ಸೂಚನೆ:",
      "paramsHeading": "ತೋಟದ ಸಂಪನ್ಮೂಲಗಳು ಮತ್ತು ರೇಷ್ಮೆ ತಳಿ ನಿಯತಾಂಕಗಳು",
      "leafInputLabel": "ಲಭ್ಯವಿರುವ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಕೊಯ್ಲು (ಕೆಜಿ):",
      "spaceInputLabel": "ಸಾಕಣೆ ಶೆಡ್ ನೆಲದ ವಿಸ್ತೀರ್ಣ (ಚದರ ಅಡಿ):",
      "breedLabel": "ರೇಷ್ಮೆ ಹುಳುವಿನ ತಳಿ:",
      "tempLabel": "ಸಾಕಣೆ ಕೊಠಡಿಯ ತಾಪಮಾನ (°C):",
      "humidityLabel": "ಸಾಪೇಕ್ಷ ತೇವಾಂಶ (%):",
      "calculateButton": "ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಅಂದಾಜಿಸಿ",
      "mae": "MAE:",
      "rmse": "RMSE:",
      "r2": "R² ಸ್ಕೋರ್:",
      "benchmarkBaseline": "ಸೂತ್ರ ಆಧಾರ:",
      "experimentalNotice": "📘 ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಲೆಕ್ಕಾಚಾರ ಸೂಚನೆ:",
      "limitationsTitle": "ಪ್ರಮುಖ ಊಹೆಗಳು ಮತ್ತು ಮಿತಿಗಳು:",
      "availableLeafLabel": "ಲಭ್ಯವಿರುವ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ (ಕೆಜಿ):",
      "biomassHelp": "1 ಸಾಕಣೆ ಚಕ್ರಕ್ಕೆ ಲಭ್ಯವಿರುವ ಒಟ್ಟು ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಕೊಯ್ಲು (1,100 ಕೆಜಿ ಆಧಾರ).",
      "floorSpaceLabel": "ಸಾಕಣೆ ಶೆಡ್ ನೆಲದ ವಿಸ್ತೀರ್ಣ (ಚದರ ಅಡಿ):",
      "floorSpaceHelp": "ಚದರ ಅಡಿಯಲ್ಲಿ ಲಭ್ಯವಿರುವ ಒಟ್ಟು ಸಾಕಣೆ ಶೆಡ್ ನೆಲದ ವಿಸ್ತೀರ್ಣ (400 ಚ.ಅಡಿ ಆಧಾರ).",
      "breedCrossbreed": "ಮಿಶ್ರತಳಿ (PM x CSR2) — ಜನಪ್ರಿಯ ಮತ್ತು ಸಶಕ್ತ",
      "breedBivoltine": "ಬೈವೋಲ್ಟೈನ್ (FC1 x FC2) — ಉತ್ತಮ ದರ್ಜೆಯ ರೇಷ್ಮೆ",
      "breedCsr": "ಬೈವೋಲ್ಟೈನ್ ಡಬಲ್ ಹೈಬ್ರಿಡ್ (CSR2 x CSR4)",
      "breedCrossbreedFull": "ಮಿಶ್ರತಳಿ (PM x CSR2) — ಸಶಕ್ತ ಬಹು-ಪೀಳಿಗೆಯ ಹೈಬ್ರಿಡ್",
      "breedBivoltineFull": "ಬೈವೋಲ್ಟೈನ್ (FC1 x FC2) — ಉತ್ತಮ ಗುಣಮಟ್ಟದ ವಾಣಿಜ್ಯ ರೇಷ್ಮೆ",
      "breedCsrFull": "ಬೈವೋಲ್ಟೈನ್ ಡಬಲ್ ಹೈಬ್ರಿಡ್ (CSR2 x CSR4) — ಹೆಚ್ಚಿನ ಇಳುವರಿ ತಳಿ",
      "breedHelp": "ದಾಖಲೆ ಸಂದರ್ಭಕ್ಕಾಗಿ ಉಳಿಸಲಾಗಿದೆ; ತಳಿಯ ಆಯ್ಕೆಯು ಈ ಸಕ್ರಿಯ ಸಾಮರ್ಥ್ಯ ಸೂತ್ರವನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.",
      "breedNote": "ಆಯ್ಕೆ ಮಾಡಿದ ತಳಿಯನ್ನು ಸಂದರ್ಭಕ್ಕಾಗಿ ಉಳಿಸಲಾಗಿದೆ; ತಳಿಯ ಆಯ್ಕೆಯು ಈ ಲೆಕ್ಕಾಚಾರವನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.",
      "executingRegression": "ಸಂಪನ್ಮೂಲ ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ...",
      "calculateBtn": "ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಅಂದಾಜಿಸಿ",
      "targetMicroclimate": "ಐಚ್ಛಿಕ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ಸಲಹೆ (°C / % RH):",
      "tempPlaceholder": "ತಾಪಮಾನ °C",
      "humidityPlaceholder": "ತೇವಾಂಶ %",
      "roomMicroclimateHelp": "ಉಷ್ಣಾಂಶ ಮತ್ತು ತೇವಾಂಶದ ಎಚ್ಚರಿಕೆಗಾಗಿ ಸಾಕಣೆ ಕೊಠಡಿಯ ಹವಾಮಾನ.",
      "regressionNoticeTitle": "ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ML ಸಿದ್ಧತಾ ಸೂಚನೆ:",
      "regressionNoticeDesc": "ಶಿಫಾರಸುಗಳು ಸಕ್ರಿಯ ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಲೆಕ್ಕಾಚಾರದ ನಿಯಮವನ್ನು ಅನುಸರಿಸುತ್ತವೆ: floor(min((ಎಲೆ ಕೆಜಿ / 1,100) × 50,000, (ಶೆಡ್ ವಿಸ್ತೀರ್ಣ ಚ.ಅಡಿ / 400) × 50,000)). ಈ ನಿಯಮವನ್ನು ಇನ್ನೂ ಕ್ಷೇತ್ರ ದತ್ತಾಂಶದೊಂದಿಗೆ ಸ್ವತಂತ್ರವಾಗಿ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ ಮತ್ತು ಕೃತಕ ದತ್ತಾಂಶದ ಮೇಲೆ ಯಾವುದೇ ML ಮಾದರಿಗೆ ತರಬೇತಿ ನೀಡಲಾಗಿಲ್ಲ.",
      "benchmarkBaselineDesc": "ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ನಿಯಮ ಸಕ್ರಿಯವಾಗಿದೆ.",
      "egLeafPlaceholder": "ಉದಾ. 1100",
      "egSpacePlaceholder": "ಉದಾ. 400",
      "invalidLeafQty": "ದಯವಿಟ್ಟು 1 ರಿಂದ 100,000 ಕೆಜಿ ನಡುವೆ ಮಾನ್ಯವಾದ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ.",
      "invalidFloorSpace": "ದಯವಿಟ್ಟು 1 ರಿಂದ 100,000 ಚದರ ಅಡಿ ನಡುವೆ ಮಾನ್ಯವಾದ ಸಾಕಣೆ ಶೆಡ್ ನೆಲದ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿ.",
      "invalidTemperature": "ದಯವಿಟ್ಟು 10°C ನಿಂದ 45°C ನಡುವಿನ ಮಾನ್ಯ ಕೊಠಡಿ ತಾಪಮಾನವನ್ನು ನಮೂದಿಸಿ.",
      "invalidHumidity": "ದಯವಿಟ್ಟು 20% ರಿಂದ 100% ನಡುವಿನ ಮಾನ್ಯ ಸಾಪೇಕ್ಷ ತೇವಾಂಶವನ್ನು ನಮೂದಿಸಿ.",
      "predictFailed": "ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಲು ವಿಫಲವಾಗಿದೆ."
    },
    "recommendationsSection": {
      "heading": "ಸ್ಮಾರ್ಟ್ ಸಾಕಣೆ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಸಾಮರ್ಥ್ಯ",
      "supportingText": "ಲಭ್ಯವಿರುವ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಕೊಯ್ಲು ಮತ್ತು ಶೆಡ್ ನೆಲದ ವಿಸ್ತೀರ್ಣದಿಂದ 1 ಚಕ್ರಕ್ಕೆ ಗರಿಷ್ಠ ರೇಷ್ಮೆ ಹುಳುಗಳನ್ನು ಲೆಕ್ಕಹಾಕಿ, ಮಿತಿಗೊಳಿಸುವ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಪರಿಸರ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.",
      "badge": "ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಸಲಹಾ ಎಂಜಿನ್",
      "csbStandards": "ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಲೆಕ್ಕಾಚಾರ ನಿಯಮ",
      "recommendedBrushings": "ತಾಂತ್ರಿಕ DFL ಉಲ್ಲೇಖ",
      "dflsUnit": "DFLs",
      "dflsDesc": "ರೋಗಮುಕ್ತ ಮೊಟ್ಟೆಗಳು (~450 ಮೊಟ್ಟೆಗಳು/DFL)",
      "totalLarvae": "ಗರಿಷ್ಠ ಶಿಫಾರಸು ಮಾಡಿದ ರೇಷ್ಮೆ ಹುಳುಗಳು (1 ಚಕ್ರ)",
      "larvaeDesc": "min((ಎಲೆ ಕೆಜಿ / 1,100) × 50,000, (ಶೆಡ್ ವಿಸ್ತೀರ್ಣ ಚ.ಅಡಿ / 400) × 50,000) ಪೂರ್ಣಾಂಕ",
      "recommendedAction": "ಶಿಫಾರಸು ಮಾಡಿದ ಕೃಷಿ ಕ್ರಮ:",
      "climateAdvisoryTitle": "ಹವಾಮಾನ ಸಲಹೆ:",
      "traySpaceConstraint": "ಮುಖ್ಯ ಮಿತಿ: ಶೆಡ್ ನೆಲದ ವಿಸ್ತೀರ್ಣ",
      "leafBiomassConstraint": "ಮುಖ್ಯ ಮಿತಿ: ಎಲೆ ಕೊಯ್ಲು",
      "thermalClimateConstraint": "ಮುಖ್ಯ ಮಿತಿ: ಉಷ್ಣತೆಯ ಒತ್ತಡ",
      "calculatorHeading": "ತೋಟದ ಸಾಮರ್ಥ್ಯದ ನಿಯತಾಂಕಗಳು",
      "calculateButton": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಿ",
      "breedAndMethod": "ರೇಷ್ಮೆ ತಳಿ ಸಂದರ್ಭ",
      "userFormulaSummary": "min((ಎಲೆ ಕೆಜಿ / 1,100) × 50,000, (ವಿಸ್ತೀರ್ಣ ಚ.ಅಡಿ / 400) × 50,000)",
      "chawkiStageTitle": "ಚಾಕಿ ಹಂತ (1 ಮತ್ತು 2 ನೇ ಹಂತ)",
      "lateAgeTitle": "ದೊಡ್ಡ ಹುಳುಗಳ ಹಂತ (4 ಮತ್ತು 5 ನೇ ಹಂತ)",
      "chawkiLeafDesc": "ಕೆಜಿ ಎಲೆ (4%)",
      "chawkiDetails": "ಪ್ಯಾರಾಫಿನ್ ಹೊದಿಕೆಯಡಿ ಹೆಚ್ಚಿನ ತೇವಾಂಶವುಳ್ಳ ಎಳೆಯ ಕತ್ತರಿಸಿದ ಎಲೆಗಳು",
      "lateAgeLeafDesc": "ಕೆಜಿ ಎಲೆ (87%)",
      "lateAgeDetails": "ಗರಿಷ್ಠ ಆಹಾರ: 5 ನೇ ಹಂತವೊಂದೇ 70% ಎಲೆ ತಿನ್ನುತ್ತದೆ",
      "dailyFeedingSchedule": "ದೈನಂದಿನ ಆಹಾರ ವೇಳಾಪಟ್ಟಿ:",
      "mathAuditTitle": "ಲೆಕ್ಕಾಚಾರ ವಿವರಣೆ (ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ನಿಯಮ)",
      "farmGuidanceTitle": "ಪ್ರಮುಖ ಸೂತ್ರ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆ ಟಿಪ್ಪಣಿಗಳು:",
      "norm": "ಪ್ರಮಾಣ:",
      "kgPerDfl": "ಕೆಜಿ/ಡಿಎಫ್‌ಎಲ್",
      "sqftPerDfl": "ಚದರ ಅಡಿ/ಡಿಎಫ್‌ಎಲ್",
      "fetchFailed": "ಸಾಕಣೆ ಶಿಫಾರಸುಗಳನ್ನು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ."
    },
    "results": {
      "title": "ವಿಶ್ಲೇಷಣಾ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ಕೃಷಿ ಮಾಹಿತಿ",
      "leafCardTitle": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ವರ್ಣದ್ರವ್ಯ ಮತ್ತು ಸಸ್ಯ ಸೂಚ್ಯಂಕಗಳು",
      "climateCardTitle": "ಪ್ರಸ್ತುತ ರೇಷ್ಮೆ ಕೃಷಿ ಹವಾಮಾನ ಸ್ಥಿತಿ",
      "yieldCardTitle": "ಗೂಡು ಇಳುವರಿ ಅಂದಾಜು ಫಲಿತಾಂಶ",
      "recomCardTitle": "ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "explanationTitle": "ಈ ಶಿಫಾರಸು ಏಕೆ? (ಪಾರದರ್ಶಕ ಲೆಕ್ಕಾಚಾರದ ಹಂತಗಳು)",
      "statusTag": "ವ್ಯವಸ್ಥೆಯ ಸ್ಥಿತಿ",
      "optimal": "ಅತ್ಯುತ್ತಮ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ",
      "suboptimal": "ಮಧ್ಯಮ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ",
      "challenging": "ತಾಪಮಾನ / ತೇವಾಂಶದ ಒತ್ತಡ",
      "missingInfoTitle": "ಅಗತ್ಯವಿರುವ ಅಪೂರ್ಣ ವಿವರಗಳು",
      "limitationsTitle": "ವಿಧಾನದ ಸೂಚನೆ ಮತ್ತು ಮಿತಿಗಳು",
      "noResultsYet": "ಇನ್ನೂ ಯಾವುದೇ ವಿಶ್ಲೇಷಣೆ ನಡೆಸಲಾಗಿಲ್ಲ. ನಿಮ್ಮ ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮೇಲೆ 'ಸಂಪೂರ್ಣ AI ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
      "explanationSubtitle": "ಬಳಕೆದಾರ-ನಿರ್ಧರಿತ ಸೂತ್ರ ಗಣಿತೀಯ ವಿವರಣೆ"
    },
    "footer": {
      "aboutTitle": "ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಬಗ್ಗೆ",
      "aboutDesc": "ಕಂಪ್ಯೂಟರ್ ವಿಷನ್, ಮೆಷಿನ್ ಲರ್ನಿಂಗ್ ಮತ್ತು ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ತತ್ವಗಳನ್ನು ಬೆಸೆಯುವ ರೇಷ್ಮೆ ರೈತರ ಡಿಜಿಟಲ್ ವೇದಿಕೆ.",
      "quickLinks": "ತ್ವರಿತ ಸಂಪರ್ಕಗಳು",
      "techTitle": "ತಂತ್ರಜ್ಞಾನ ವಾಸ್ತುಶಿಲ್ಪ",
      "techDesc": "FastAPI, Scikit-learn, Next.js ಮತ್ತು Open-Meteo ಹವಾಮಾನ API ಆಧಾರಿತ.",
      "educationalNotice": "ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಸೂಚನೆ: ಈ ಅಪ್ಲಿಕೇಶನ್ ದತ್ತಾಂಶ ಆಧಾರಿತ ಬೆಂಬಲ ಮತ್ತು ಅಂದಾಜುಗಳನ್ನು ನೀಡುತ್ತದೆ. ಪ್ರಮಾಣೀಕೃತ ಕ್ಷೇತ್ರ ಶಿಫಾರಸುಗಳಿಗಾಗಿ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಗಳನ್ನು (SEO) ಸಂಪರ್ಕಿಸಿ.",
      "rights": "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ. ಸಿಲ್ಕ್‌ಮಿತ್ರ AI.",
      "builtForFarmers": "ರೇಷ್ಮೆ ಬೆಳೆಗಾರರಿಗಾಗಿ ಸಮರ್ಪಿತ",
      "csbFramework": "ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ ಚೌಕಟ್ಟು",
      "farmerSupport": "ರೈತ ಸಹಾಯ ಮತ್ತು ವಿಸ್ತರಣೆ",
      "supportQuestion": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ಅಥವಾ ರೇಷ್ಮೆ ಸಾಕಣೆ ಕುರಿತು ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",
      "regionalHubs": "ರಾಮನಗರ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ರೇಷ್ಮೆ ಕೇಂದ್ರಗಳು",
      "fastApiDocs": "FastAPI ಸಂವಾದಾತ್ಮಕ ದಾಖಲೆಗಳು ↗",
      "handcraftedTag": "ರೇಷ್ಮೆ ಕೃಷಿಕರ ಮೇಲಿನ ಗೌರವ ಮತ್ತು ಪ್ರೀತಿಯಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ.",
      "contactExtension": "ಸಂಪರ್ಕ ಮತ್ತು ವಿಸ್ತರಣೆ",
      "educationalNoticeTitle": "ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಕ್ಷೇತ್ರ ಸಂಶೋಧನಾ ಮಾಹಿತಿ:"
    },
    "common": {
      "analyze": "ವಿಶ್ಲೇಷಿಸಿ",
      "calculate": "ಲೆಕ್ಕಹಾಕಿ",
      "predict": "ಅಂದಾಜಿಸಿ",
      "loading": "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
      "error": "ದೋಷ",
      "success": "ಯಶಸ್ವಿ",
      "change": "ಬದಲಾಯಿಸಿ",
      "remove": "ತೆಗೆದುಹಾಕಿ",
      "retry": "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      "na": "ಲಭ್ಯವಿಲ್ಲ"
    },
    "dashboard": {
      "title": "ರೈತರ ನಿರ್ಧಾರ ಬೆಂಬಲ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      "subtitle": "ಸಮಗ್ರ ರೇಷ್ಮೆ ಕೃಷಿ ಮಾಹಿತಿ • ಎಲೆ ಆರೋಗ್ಯ • ವಾತಾವರಣ ಹವಾಮಾನ • ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "tabActionPlan": "ದೈನಂದಿನ ಕಾರ್ಯ ಯೋಜನೆ",
      "tabAssistant": "ರೇಷ್ಮೆ ಮಿತ್ರ AI",
      "tabHistory": "ಇತಿಹಾಸ ಮತ್ತು ಹೋಲಿಕೆ",
      "statusTitle": "ಒಟ್ಟಾರೆ ತೋಟದ ಆರೋಗ್ಯ ಸ್ಥಿತಿ",
      "cardLeafTitle": "ಎಲೆಯ ಸ್ಥಿತಿ",
      "cardClimateTitle": "ವಾತಾವರಣದ ಹವಾಮಾನ",
      "cardCapacityTitle": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "cardYieldTitle": "ಸಂಪನ್ಮೂಲ ವಿವರ",
      "awaitingLeaf": "ಎಲೆ ತಪಾಸಣೆಯ ನಿರೀಕ್ಷೆಯಲ್ಲಿದೆ",
      "awaitingClimate": "ಹವಾಮಾನ ಸಿಂಕ್ ನಿರೀಕ್ಷೆಯಲ್ಲಿದೆ",
      "awaitingCapacity": "ಲೆಕ್ಕಾಚಾರದ ನಿರೀಕ್ಷೆಯಲ್ಲಿದೆ",
      "awaitingYield": "ವಿವರದ ನಿರೀಕ್ಷೆಯಲ್ಲಿದೆ",
      "leafLabel": "ಎಲೆ:",
      "spaceLabel": "ಶೆಡ್:",
      "immediatePriority": "ಇಂದಿನ ತುರ್ತು ಆದ್ಯತೆಯ ಕ್ರಮಗಳು:",
      "stageChecklist": "ಹಂತವಾರು ತೋಟದ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ:",
      "crossModuleTitle": "ಸಮಗ್ರ ಕೃಷಿ ತರ್ಕ ಮತ್ತು ಒಳನೋಟಗಳು:",
      "defaultFeedingAction": "ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ರೇಷ್ಮೆಹುಳುಗಳಿಗೆ ಮೇವು ನೀಡಿ.",
      "defaultHygieneAction": "ತಟ್ಟೆಯ ಹಾಸನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ ಮತ್ತು ತಿನ್ನದೇ ಉಳಿದ ಕಡ್ಡಿಗಳನ್ನು ತೆಗೆಯಿರಿ.",
      "uploadLeafToAnalyze": "ವಿಶ್ಲೇಷಿಸಲು ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
      "syncingClimate": "ಸ್ಥಳೀಯ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನವನ್ನು ಸಿಂಕ್ ಮಾಡಲಾಗುತ್ತಿದೆ",
      "calculateCapacity": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಲೆಕ್ಕಹಾಕಿ",
      "forecastYield": "ರೇಷ್ಮೆ ಹುಳು ಸಂಖ್ಯೆ ಅಂದಾಜಿಸಿ",
      "worms": "ಹುಳುಗಳು",
      "range": "ವ್ಯಾಪ್ತಿ",
      "experimental": "ಪ್ರಾಯೋಗಿಕ",
      "why": "ಕಾರಣ:",
      "extensionAlert": "ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿ ಎಚ್ಚರಿಕೆ:",
      "analyzingParams": "ಎಲೆಯ ಆರೋಗ್ಯ, ಹವಾಮಾನ ಮತ್ತು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯದ ಆಧಾರದ ಮೇಲೆ ತೋಟದ ವಿಶ್ಲೇಷಣೆ ಮಾಡಲಾಗುತ್ತಿದೆ...",
      "approvedFeeding": "ರೇಷ್ಮೆ ಹುಳುಗಳ ಆಹಾರಕ್ಕೆ ಅನುಮೋದಿಸಲಾಗಿದೆ",
      "standardSpacing": "ಸಾಮಾನ್ಯ ಸಾಕಣೆ ಅಂತರವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಲಾಗಿದೆ",
      "leafQualityReasoning": "ಕ್ಲೋರೊಫಿಲ್ ವ್ಯಾಪ್ತಿ ಮತ್ತು ExG ಸೂಚ್ಯಂಕವು ರೇಷ್ಮೆ ಗ್ರಂಥಿಯ ಬೆಳವಣಿಗೆಗೆ ಪೌಷ್ಟಿಕ ಎಲೆಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
      "microclimateReasoning": "ವಾತಾವರಣದ ತಾಪಮಾನವು ಬಾಂಬಿಕ್ಸ್ ಮೋರಿಗೆ ಸೂಕ್ತವಾದ 23-28°C ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.",
      "optimalFocus": "ಉತ್ತಮ ಫೋಕಸ್",
      "synced": "ಸಿಂಕ್ ಆಗಿದೆ",
      "shootRearing": "ಕಡ್ಡಿ ಸಾಕಣೆ ಪದ್ಧತಿ"
    },
    "assistantSection": {
      "title": "ರೇಷ್ಮೆ ಮಿತ್ರ ಎಐ ಸಹಾಯಕ",
      "subtitle": "ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಮತ್ತು CSRTI ಮೈಸೂರು ಪರಿಶೀಲಿಸಿದ ವೈಜ್ಞಾನಿಕ ಮಾರ್ಗದರ್ಶನ",
      "badge": "ಸಂಶೋಧನಾ ಆಧಾರಿತ • CSB ಮಾರ್ಗಸೂಚಿಗಳು",
      "commonQuestions": "ಸಾಮಾನ್ಯ ರೈತರ ಪ್ರಶ್ನೆಗಳು:",
      "inputPlaceholder": "ರೇಷ್ಮೆಹುಳು ರೋಗಗಳು, ಚಾಕಿ ಸಾಕಣೆ, ತಾಪಮಾನ ಅಥವಾ ಡಿಎಫ್‌ಎಲ್ ಸಾಮರ್ಥ್ಯದ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ...",
      "sendButton": "ಕಳುಹಿಸಿ",
      "thinking": "ಮಾಹಿತಿ ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
      "agronomicRationale": "ಕೃಷಿ-ವೈಜ್ಞಾನಿಕ ಸಮರ್ಥನೆ:",
      "practicalSteps": "ಪ್ರಾಯೋಗಿಕ ಕಾರ್ಯ ಕ್ರಮಗಳು:",
      "extensionConsultation": "ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿ ಸಲಹೆ ಪಡೆಯಲು ಶಿಫಾರಸು:",
      "csbGuidance": "ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಮಾರ್ಗದರ್ಶನ",
      "errorComm": "ರೇಷ್ಮೆ ಕೃಷಿ ಸಹಾಯಕರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಲು ವಿಫಲವಾಗಿದೆ.",
      "defaultSources": "ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಮತ್ತು CSRTI ಮೈಸೂರು ತಾಂತ್ರಿಕ ಬುಲೆಟಿನ್‌ಗಳು"
    },
    "historySection": {
      "title": "ರೈತರ ವಿಶ್ಲೇಷಣೆ ಇತಿಹಾಸ ಮತ್ತು ಹೋಲಿಕೆ",
      "subtitle": "ಸುರಕ್ಷಿತ ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ • ಯಾವುದೇ ಖಾಸಗಿ ಮಾಹಿತಿ ಸಂಗ್ರಹವಿಲ್ಲ • ಪಕ್ಕಪಕ್ಕದ ತುಲನಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆ",
      "select1": "1 ನೇ ಅವಧಿ ಆಯ್ಕೆಮಾಡಿ",
      "select2": "2 ನೇ ಅವಧಿ ಆಯ್ಕೆಮಾಡಿ",
      "compareBtn": "ಅವಧಿಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ",
      "errSelectTwo": "ದಯವಿಟ್ಟು ಹೋಲಿಸಲು ಎರಡು ಪ್ರತ್ಯೇಕ ಅವಧಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "errSelectDifferent": "ಹೋಲಿಕೆಯ ಪ್ರಗತಿಯನ್ನು ತಿಳಿಯಲು ಎರಡು ಬೇರೆ ಬೇರೆ ಅವಧಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "errCompareFailed": "ಅವಧಿಗಳನ್ನು ಹೋಲಿಸಲು ವಿಫಲವಾಗಿದೆ.",
      "noSessions": "ಇನ್ನೂ ಯಾವುದೇ ಇತಿಹಾಸ ದಾಖಲಾಗಿಲ್ಲ. ದಾಖಲಿಸಲು ಎಲೆ ತಪಾಸಣೆ ಅಥವಾ ಸಾಕಣೆ ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ.",
      "refreshBtn": "ಇತಿಹಾಸ ನವೀಕರಿಸಿ",
      "compareTitle": "ಹಿಂದಿನ ಎರಡು ದಾಖಲೆಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ:",
      "oneSessionAvailable": "1 ದಾಖಲೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ. ತುಲನಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಮತ್ತೊಂದು ಎಲೆ ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಸಾಕಣೆ ಲೆಕ್ಕಾಚಾರ ಪೂರ್ಣಗೊಳಿಸಿ.",
      "comparisonTrajectory": "ಹೋಲಿಕೆ ಪಥ:",
      "sideBySideAudit": "ಮುಖಾಮುಖಿ ಲೆಕ್ಕಪರಿಶೋಧನೆ",
      "summaryPrefix": "ಸಾರಾಂಶ:",
      "paramProvenance": "ನಿಯತಾಂಕ ಮತ್ತು ಮೂಲ",
      "sessionA": "ದಾಖಲೆ A",
      "sessionB": "ದಾಖಲೆ B",
      "leafConditionRow": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ಸ್ಥಿತಿ",
      "svmClassifier": "AI 48-D SVM ಮಾದರಿ",
      "leafBiomassRow": "ಲಭ್ಯವಿರುವ ಎಲೆಯ ಪ್ರಮಾಣ",
      "farmerManualInput": "ರೈತರ ಮಾಹಿತಿ ನಮೂದು",
      "rearingCapacityRow": "ಶಿಫಾರಸು ಮಾಡಿದ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ",
      "csbFormula": "ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಸೂತ್ರ",
      "cocoonYieldRow": "ಶಿಫಾರಸು ಮಾಡಿದ ಹುಳುಗಳ ಸಂಖ್ಯೆ",
      "yieldModelRow": "CSB ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಎಂಜಿನ್",
      "legacyArchiveTag": "ಹಿಂದಿನ ಗೂಡಿನ ಇಳುವರಿ ದಾಖಲೆ",
      "climateRow": "ವಾತಾವರಣದ ಉಷ್ಣಾಂಶ ಮತ್ತು ತೇವಾಂಶ",
      "weatherApiRow": "ಓಪನ್-ಮೆಟಿಯೊ ಹವಾಮಾನ API",
      "recentRecords": "ಇತ್ತೀಚಿನ ಅನಾಮಧೇಯ ದಾಖಲೆಗಳು",
      "refreshingBtn": "ರಿಫ್ರೆಶ್ ಆಗುತ್ತಿದೆ...",
      "comparingBtn": "ಹೋಲಿಸಲಾಗುತ್ತಿದೆ..."
    }
  },
  "mr": {
    "nav": {
      "title": "सिल्कमित्र AI",
      "tagline": "रेशीम शेतीसाठी आपला विश्वासू डिजिटल साथीदार",
      "home": "मुख्यपृष्ठ",
      "ourStory": "आमची गोष्ट",
      "dashboard": "डॅशबोर्ड",
      "leafAnalysis": "पाला विश्लेषण",
      "climate": "हवामान",
      "climateAnalysis": "हवामान विश्लेषण",
      "yield": "संगोपन क्षमता",
      "yieldPrediction": "रेशीम कीटक संगोपन क्षमता",
      "rearingCapacity": "संगोपन क्षमता",
      "howItWorks": "हे कसे कार्य करते",
      "about": "सिल्कमित्र बद्दल",
      "startAnalysis": "पाला तपासा",
      "selectLanguage": "भाषा निवडा",
      "docs": "API दस्तऐवज",
      "openStudio": "स्टुडिओ उघडा",
      "analyzeLeaf": "पाला विश्लेषण",
      "backendConnected": "FastAPI रेशीम बॅकएंड जोडलेले आहे (पोर्ट 8001)",
      "backendDisconnected": "बॅकएंड डिस्कनेक्ट झाले आहे",
      "toggleMenu": "नेव्हिगेशन मेनू उघडा/बंद करा",
      "offlineShort": "बंद"
    },
    "hero": {
      "badge": "नैसर्गिक तुती बाग",
      "title": "जिथे प्रत्येक पान",
      "titleHighlight": "सांगते एक कथा",
      "headline": "जिथे प्रत्येक पान सांगते एक कथा",
      "supportingText": "निरोगी तुती बाग, दर्जेदार रेशीम अळी संगोपन आणि अचूक निर्णयांसाठी आपला बुद्धिमान मार्गदर्शक.",
      "primaryButton": "सिल्कमित्र पहा",
      "secondaryButton": "पाला तपासा",
      "tagLeaf": "तुती पाला गुणवत्ता",
      "tagClimate": "सूक्ष्म हवामान विश्लेषण",
      "tagRecommendations": "वैज्ञानिक संगोपन क्षमता",
      "silkwormTooltip": "बॉम्बिक्स मोरी — ताजी पाने खाणारी ५ व्या अवस्थेतील रेशीम अळी",
      "liveCvScanner": "● लाइव्ह CV स्कॅनर",
      "exgIndex": "ExG निर्देशांक:",
      "tapToLaunch": "पाला विश्लेषण स्टुडिओ सुरू करण्यासाठी टॅप करा",
      "habitat": "रेशीम अळी अधिवास",
      "foraging": "सक्रिय पोषण",
      "titlePart1": "जिथे प्रत्येक पान",
      "bombyxInstar": "बॉम्बिक्स मोरी (5 वी अवस्था)"
    },
    "aboutSection": {
      "badge": "अध्याय ०१ • आमची गोष्ट",
      "titlePart1": "जिथे निसर्गाशी जुळते",
      "titlePart2": "अत्याधुनिक कृषी तंत्रज्ञान",
      "subtitle": "रेशीम शेती ही पाच हजार वर्षांची नाजूक कला आहे. सिल्कमित्र AI पारंपारिक शेतकरी अनुभवाला कॉम्प्युटर व्हिजन आणि थेट हवामान विज्ञानाची जोड देते.",
      "imageCaption": "बॉम्बिक्स मोरी — ५ व्या अवस्थेत पाला खाताना",
      "imageLocation": "रामनगर, कर्नाटक",
      "narrativeP1": "१०० रोगमुक्त अंडीपुंजांच्या (DFLs) एका बॅचसाठी १,१५० किलोग्रॅमपेक्षा जास्त ताजा, कोवळा तुती पाला आणि नियंत्रित तापमानाची गरज असते.",
      "narrativeP2": "पानाच्या ओलाव्यात किंवा तापमानात किंचितही चूक झाल्यास फ्लेचरी किंवा मस्कार्डिनसारखे प्राणघातक आजार होऊन संपूर्ण पीक नष्ट होऊ शकते.",
      "narrativeP3": "सिल्कमित्र AI पाल्यातील हरितद्रव्याचे (क्लोरोफिल) विश्लेषण करून, ट्रे क्षमतेची अचूक गणना करून आणि हवामान धोके ओळखून शेतकऱ्यांचे नुकसान टाळते.",
      "stat1Value": "१०,०००×",
      "stat1Label": "अंड्यातून बाहेर आल्यापासून ५ व्या अवस्थेपर्यंत वजनातील वाढ",
      "stat2Value": "९००–१५०० मी",
      "stat2Label": "एका कोशातून निघणारा सलग रेशीम धागा",
      "challengeTitle": "रेशीम शेतीतील आव्हाने",
      "challengeSubtitle": "रेशीम कीटक संगोपनात अत्यंत काळजी आवश्यक असते. शेतकऱ्यांच्या समस्या:",
      "challenge1": "खराब किंवा पोषण नसलेल्या पाल्यामुळे अचानक होणारे पिकाचे नुकसान.",
      "challenge2": "अंदाज न आल्यामुळे पाला कमी पडणे किंवा वाया जाणे.",
      "challenge3": "अचानक तापमान किंवा आर्द्रता वाढल्याने फ्लेचरी आणि ग्रासरी आजारांचा प्रादुर्भाव.",
      "challenge4": "५ व्या अवस्थेतील नाजूक काळात रेशीम विस्तार अधिकाऱ्यांचा सल्ला तातडीने न मिळणे.",
      "solutionTitle": "सिल्कमित्र AI चा उपाय",
      "solutionSubtitle": "शेतकऱ्यांचा पारदर्शक डिजिटल मार्गदर्शक:",
      "solution1": "कोणत्याही महागड्या उपकरणाशिवाय मोबाईलवरून पाल्याच्या गुणवत्तेची तपासणी.",
      "solution2": "स्थानिक थेट हवामान अंदाजानुसार तापमान व आर्द्रता व्यवस्थापन.",
      "solution3": "केंद्रीय रेशीम मंडळाच्या (CSB) वैज्ञानिक नियमांनुसार अचूक अंडीपुंज व जागा नियोजन.",
      "solution4": "१००% पारदर्शक आकडेमोड, कोणत्याही खोट्या दाव्यांशिवाय.",
      "techStackTitle": "अंमलात आणलेले तंत्रज्ञान",
      "roadmapTitle": "मर्यादा आणि भविष्यातील व्याप्ती",
      "roadmapDesc": "सध्याचे प्रतिमा विश्लेषण पानावरील हरितद्रव्य आणि पोताचे मूल्यांकन करते. उत्पादन मॉडेल कृषी मानदंडाचा अंदाज वापरते. प्रादेशिक विस्तार अधिकाऱ्यांचे मार्गदर्शन शिफारसीय आहे.",
      "techBackend": "FastAPI (पायथन 3.14) मायक्रोसर्व्हिसेस.",
      "techCV": "YOLOv8 डाग ओळख आणि 48-D SVM रोग निदान.",
      "techML": "प्रमाणित CSB/CSRTI रेशीम कीटक संगोपन क्षमता इंजिन आणि 48-D पान SVM वर्गीकरण.",
      "techMeteorology": "जिल्हा आणि GPS हवामानासाठी ओपन-मेटिओ थेट API.",
      "techFrontend": "नेक्स्ट.जेएस 16, आधुनिक सीएसएस आणि बहुभाषिक समर्थन.",
      "techTitleBackend": "बॅकएंड:",
      "techTitleCV": "संगणक दृष्टी:",
      "techTitleML": "मशीन लर्निंग:",
      "techTitleMeteorology": "हवामानशास्त्र:",
      "techTitleFrontend": "फ्रंटएंड:",
      "imageAlt": "संगोपन ट्रेमध्ये ताजा तुतीचा पाला खाणाऱ्या 5 व्या अवस्थेतील रेशीम अळ्या"
    },
    "sericultureChronicle": {
      "badge": "विभाग ०२ • रेशीम प्रवास",
      "title": "तुतीच्या पाल्यापासून चमकदार रेशमापर्यंत",
      "subtitle": "बॉम्बिक्स मोरी कीटकाचे चार टप्प्यांतील रूपांतर आणि प्रत्येक टप्प्यात आवश्यक असलेली वैज्ञानिक काळजी.",
      "chapter": "अध्याय",
      "stages": [
        {
          "id": "chawki",
          "chapter": "अध्याय I",
          "phase": "चाकी संगोपन (१ ली व २ री अवस्था)",
          "title": "कोवळा तुती पाला पोषण आणि सूक्ष्म-हवामान काळजी",
          "lead": "चाकी अवस्थेत नुकत्याच जन्मलेल्या नाजूक रेशीम अळ्यांना कोवळ्या, रसरशीत तुतीच्या पानांची आणि नियंत्रित तापमानाची गरज असते.",
          "details": [
            {
              "label": "आदर्श तापमान",
              "value": "२७°C – २८°C"
            },
            {
              "label": "सापेक्ष आर्द्रता",
              "value": "८५% – ९०%"
            },
            {
              "label": "पाला कापण्याचा आकार",
              "value": "०.५ – १.० सेमी बारीक तुकडे"
            },
            {
              "label": "CSB पाला प्रमाण",
              "value": "१५ – २० किलो पाला / १०० DFLs"
            }
          ],
          "description": "योग्य तापमान आणि पॅराफिन कागदाने झाकल्यामुळे लहान अळ्यांमधील ओलावा टिकून राहतो. निरोगी चाकी संगोपनामुळे अळ्या एकत्र कात टाकतात आणि दर्जेदार कोष तयार होतात.",
          "shortLabel": "चाकी",
          "alt": "संगोपन ट्रेमध्ये ताजा हिरवा तुतीचा पाला खाणाऱ्या रेशीम अळ्या"
        },
        {
          "id": "voracious",
          "chapter": "अध्याय II",
          "phase": "मोठ्या अळ्यांचे संगोपन (३ री ते ५ वी अवस्था)",
          "title": "जलद पाला पचन आणि प्रचंड वाढ",
          "lead": "५ व्या अवस्थेत रेशीम अळ्या आपल्या संपूर्ण आयुष्यातील ८५% पेक्षा जास्त पाला अवघ्या सात दिवसांत फस्त करतात.",
          "details": [
            {
              "label": "आदर्श तापमान",
              "value": "२४°C – २६°C"
            },
            {
              "label": "सापेक्ष आर्द्रता",
              "value": "७०% – ७५%"
            },
            {
              "label": "पायाची गरज",
              "value": "~१,१५० किलो ताजी पाने / १०० DFLs"
            },
            {
              "label": "वजन वाढ गुणक",
              "value": "जन्मापेक्षा १०,००० पटीने वाढ"
            }
          ],
          "description": "रॅकवर योग्य अंतर ठेवल्याने हवा खेळती राहते. पाल्यातील भरपूर क्लोरोफिल आणि ७०% पेक्षा जास्त ओलावा अळ्यांच्या रेशीम ग्रंथींच्या वाढीसाठी आवश्यक असतो.",
          "shortLabel": "मोठी अवस्था",
          "alt": "सकाळच्या कोवळ्या उन्हात आणि धुक्यात हिरवीगार तुतीची बाग"
        },
        {
          "id": "chandrike",
          "chapter": "अध्याय III",
          "phase": "चंद्रिकेवर कोष बांधणी (कताई अवस्था)",
          "title": "चंद्रिकेवर कोष विणण्याची कला",
          "lead": "जेव्हा रेशीम अळ्या पिवळसर-पारदर्शक होतात, तेव्हा त्या पाला खाणे बंद करतात आणि कोष विणण्यासाठी बांबूच्या चंद्रिकेवर चढतात.",
          "details": [
            {
              "label": "कोष विणण्याचा वेळ",
              "value": "४८ – ७२ अखंड तास"
            },
            {
              "label": "८-आकाराची हालचाल",
              "value": "३,००,००० पेक्षा जास्त वेळा मान हलवणे"
            },
            {
              "label": "धाग्याची लांबी",
              "value": "९०० – १,५०० मीटर प्रति कोष"
            },
            {
              "label": "रेशीम प्रथिने",
              "value": "फायब्रॉइन (७५%) + सेरिसिन डिंक (२५%)"
            }
          ],
          "description": "प्रौढ अळी आपल्या मुखातील ग्रंथीमधून द्रव रेशीम सोडते, जे हवेच्या संपर्कात येताच घट्ट होऊन मजबूत, हवेशीर आणि सुंदर रेशीम कोष बनवते.",
          "shortLabel": "चंद्रिके",
          "alt": "बांबूच्या चंद्रिकेवर सुंदर पांढरे आणि सोनेरी रेशीम कोश"
        },
        {
          "id": "reeling",
          "chapter": "अध्याय IV",
          "phase": "कोष तोडणी आणि रीलिंग (कच्चे रेशीम)",
          "title": "चमकदार नैसर्गिक रेशीम धाग्याची प्राप्ती",
          "lead": "कोष बांधणीनंतर ६ ते ८ व्या दिवशी उत्तम ए-ग्रेड कोषांची तोडणी केली जाते आणि त्यांचे चमकदार कच्चे रेशीम धागे काढले जातात.",
          "details": [
            {
              "label": "व्यावसायिक रेंडिटा",
              "value": "५.५ – ७.५ किलो कोष / १ किलो रेशीम"
            },
            {
              "label": "धाग्याची ताकद",
              "value": "समान जाडीच्या पोलादासारखी मजबूत"
            },
            {
              "label": "चमक व परावर्तन",
              "value": "त्रिकोणी नैसर्गिक प्रिझम रचना"
            },
            {
              "label": "रेशीम ग्रेड",
              "value": "3A ते 4A आंतरराष्ट्रीय दर्जा"
            }
          ],
          "description": "कोमट पाण्यात सेरिसिन डिंक मऊ होतो, ज्यामुळे ६ ते ८ कोशांचे तलम धागे एकत्र करून उत्कृष्ट चमक आणि ताकदीचा रेशीम धागा तयार केला जातो.",
          "shortLabel": "रीलिंग",
          "alt": "चमकदार सोनेरी आणि मोत्यासारख्या कच्च्या रेशीम धाग्यांची रीलींग"
        }
      ],
      "analyzeFeedCta": "तुती पाला तपासा",
      "estimateHarvestCta": "संगोपन क्षमता मोजा ↗"
    },
    "features": {
      "badge": "एकीकृत कृषी क्षमता",
      "title": "एकीकृत रेशीम शेती बुद्धिमत्ता",
      "subtitle": "आपल्या रेशीम पिकाचे उत्पादन वाढवण्यासाठी चार खास डिझाइन केलेले मॉड्यूल्स.",
      "leafTitle": "पाला विश्लेषण स्टुडिओ",
      "leafDesc": "कॉम्प्युटर व्हिजन तंत्रज्ञानाने पाल्यातील हिरवेपणा (ExG), क्षेत्रफळ आणि क्लोरोफिल गुणवत्तेची तपासणी.",
      "climateTitle": "थेट हवामान समन्वय",
      "climateDesc": "अळ्यांच्या आरोग्यासाठी अत्यंत महत्त्वाच्या असलेल्या तापमान व आर्द्रतेची थेट तपासणी.",
      "yieldTitle": "कोष उत्पादन अंदाज",
      "yieldDesc": "उपलब्ध पाल्याच्या आधारे ताज्या हिरव्या कोषांच्या संभाव्य उत्पादनाचा मशीन लर्निंग अंदाज.",
      "recomTitle": "स्पष्ट संगोपन क्षमता",
      "recomDesc": "केंद्रीय रेशीम मंडळाच्या (CSB) नियमांनुसार आवश्यक अंडीपुंज (DFLs) व ट्रे जागेचे अचूक गणित.",
      "exploreModule": "माहिती पहा",
      "tagCv": "कॉम्प्युटर व्हिजन",
      "tagMeteo": "थेट हवामान",
      "tagMl": "क्षमता सूत्र",
      "tagAgronomy": "वैज्ञानिक कृषी"
    },
    "howItWorks": {
      "badge": "विभाग ०५ • कार्यपद्धती",
      "title": "सिल्कमित्र AI कसे कार्य करते",
      "subtitle": "रेशीम शेतीच्या अचूकतेसाठी विकसित केलेली पारदर्शक डिजिटल प्रणाली.",
      "step1Title": "१. पाल्याचा फोटो अपलोड करा",
      "step1Desc": "आपल्या बागेतील पानांचा स्पष्ट फोटो काढा. ५ MB पर्यंतच्या JPEG, PNG, WebP फायली चालतात.",
      "step2Title": "२. प्रतिमा विश्लेषण व प्रक्रिया",
      "step2Desc": "प्रणाली फोटोची गुणवत्ता तपासून पार्श्वभूमीतील अनावश्यक भाग काढते आणि RGB व HSV रंग तपासते.",
      "step3Title": "३. हरितद्रव्य निर्देशांक (ExG व HSV)",
      "step3Desc": "अतिरिक्त हिरवा निर्देशांक (ExG = 2G - R - B), पाल्याचा हिरवा विस्तार आणि मुख्य रंग वेगळे करते.",
      "step4Title": "४. आरोग्य व गुणवत्ता तपासणी",
      "step4Desc": "हरितद्रव्याची घनता ओळखून पानावरील पिवळेपणा किंवा रोगाचा धोका सांगते आणि खाण्यायोग्य आहे का ते ठरवते.",
      "step5Title": "५. स्पष्ट वैज्ञानिक मार्गदर्शन",
      "step5Desc": "पाल्याचे प्रमाण, संगोपनाची जागा आणि हवामानानुसार वैयक्तिक सल्ला मिळवा.",
      "step6Title": "६. कृतीयोग्य रेशीम संगोपन साहाय्य",
      "step6Desc": "शेतकऱ्यांना पाला व्यवस्थापन, रोग प्रतिबंध आणि जास्तीत जास्त रेशीम उत्पादनासाठी स्पष्ट आणि पारदर्शक परिणाम दिले जातात।",
      "separateModulesTitle": "स्वतंत्र विश्लेषणात्मक मॉड्यूल्स:",
      "separateModulesDesc": "कृपया नोंद घ्या: पर्यावरण हवामान विश्लेषण (थेट ओपन-मेटिओ हवामान डेटा) आणि रेशीम कीटक संगोपन क्षमता अंदाज (केंद्रीय रेशीम मंडळ व CSRTI म्हैसूर सूत्रे) स्वतंत्रपणे कार्य करतात. आपण प्रत्येक मॉड्यूल स्वतंत्रपणे वापरू शकता किंवा सर्वसमावेशक माहितीसाठी एकत्र करू शकता.",
      "stepLabel": "पायरी",
      "step1Detail": "5 MB पर्यंतचे JPEG, PNG आणि WebP फॉरमॅट चालतात.",
      "step2Detail": "FastAPI बॅकएंडवर Pillow आणि NumPy अल्गोरिदमद्वारे प्रक्रिया केली जाते.",
      "step3Detail": "शेतकरी जिल्ह्यानुसार किंवा GPS द्वारे हवामान व उष्णता ताण तपासू शकतात.",
      "step4Detail": "माहितीमध्ये पाल्याचे वजन (किलो), ट्रे क्षेत्रफळ (चौ. फूट) व जात समाविष्ट आहे.",
      "step5Detail": "आपली तुकडी पाल्याच्या कमतरतेमुळे मर्यादित आहे की ट्रेच्या जागेमुळे, हे स्पष्ट करते.",
      "step6Detail": "थेट हवामान निरीक्षणे आणि ML अंदाज स्वतंत्रपणे पारदर्शकपणे दाखवते.",
      "modularArchitectureTitle": "मॉड्यूलर आर्किटेक्चर सूचना",
      "modularArchitectureDesc": "सिल्कमित्र एआय मॉड्यूलर स्वातंत्र्यासह तयार केले गेले आहे. आपण केवळ छायाचित्रांवरून पान तपासू शकता, आकडे न टाकता हवामान पाहू शकता, किंवा उपलब्ध पाला व जागेनुसार रेशीम अळ्यांची संगोपन क्षमता मोजू शकता."
    },
    "workspace": {
      "sectionTitle": "रेशीम विश्लेषण कार्यक्षेत्र",
      "sectionSubtitle": "एकाच ठिकाणी आपल्या तुती बागेचे दृश्य आणि हवामानाचे संपूर्ण विश्लेषण करा.",
      "uploadHeading": "१. तुती पाल्याचा फोटो अपलोड",
      "dragDropText": "पानाचा फोटो येथे ओढा किंवा",
      "browseButton": "फाईल निवडा",
      "cameraButton": "📸 कॅमेऱ्याने फोटो घ्या",
      "photoTip": "टीप: दिवसाच्या प्रकाशात एक पान सपाट जागेवर ठेवा आणि स्थिर फोटो घ्या.",
      "offlineError": "नेटवर्क उपलब्ध नाही. कृपया इंटरनेट तपासा किंवा पुन्हा प्रयत्न करा.",
      "supportsText": "JPEG, PNG, WebP समर्थित (कमाल ५ MB)",
      "selectedImage": "निवडलेला फोटो:",
      "changeImage": "बदला",
      "removeImage": "काढून टाका",
      "farmInputsHeading": "२. शेती संगोपन इनपुट तपशील",
      "leafQuantityLabel": "उपलब्ध तुती पाल्याचे वजन (किलो)",
      "leafQuantityHint": "पुढील २५-३० दिवसांच्या संपूर्ण संगोपन बॅचसाठी उपलब्ध अंदाजे पाला.",
      "spaceLabel": "संगोपन बेड / ट्रेची जागा (चौरस फूट)",
      "spaceHint": "५ व्या अवस्थेतील मोठ्या अळ्यांसाठी उपलब्ध एकूण स्वच्छ ट्रेचे क्षेत्रफळ.",
      "breedLabel": "रेशीम कीटक संकरित जात",
      "breedHint": "आपल्या शेतात संगोपन केली जाणारी व्यावसायिक संकरित जात.",
      "locationLabel": "रेशीम उत्पादक जिल्हा / ठिकाण",
      "useGpsButton": "📍 शेताचे GPS ओळखा",
      "detectingGps": "शेताचे GPS शोधत आहे...",
      "analyzeButton": "🌿 संपूर्ण AI विश्लेषण सुरू करा",
      "analyzingButton": "माहिती तपासत आहे...",
      "backendOffline": "सर्व्हर सध्या ऑफलाइन आहे. निकाल स्थानिक अंदाजांवर आधारित असतील.",
      "fastApiConnecting": "FastAPI बॅकएंड कनेक्ट होत आहे:",
      "validationUnsupported": "असमर्थित फाईल प्रकार. कृपया स्पष्ट JPEG, PNG किंवा WebP फोटो अपलोड करा."
    },
    "leafSection": {
      "heading": "पानाच्या गुणवत्तेचे दृश्य विश्लेषण",
      "supportingText": "आपल्या शेतातील फोटोवरून थेट क्लोरोफिल घनता, पिवळेपणा आणि पाल्याची ताजी गुणवत्ता तपासा.",
      "dragDropText": "पानाचा फोटो येथे ओढा किंवा",
      "browseButton": "फाईल निवडा",
      "cameraButton": "📸 कॅमेऱ्याने फोटो घ्या",
      "photoTip": "टीप: दिवसाच्या प्रकाशात एक पान सपाट जागेवर ठेवा आणि स्थिर फोटो घ्या.",
      "offlineError": "नेटवर्क उपलब्ध नाही. कृपया इंटरनेट तपासा किंवा पुन्हा प्रयत्न करा.",
      "supportsText": "JPEG, PNG, WebP समर्थित (कमाल ५ MB)",
      "selectedImage": "निवडलेला फोटो:",
      "changeImage": "बदला",
      "removeImage": "काढून टाका",
      "scanningNotice": "थेट CV स्कॅनर पानातील क्लोरोफिल तपासत आहे",
      "scannerActive": "दृश्य स्कॅनर सक्रिय आहे",
      "cvNotice": "संगणक दृष्टी सूचना:",
      "decodedRes": "रेझोल्यूशन",
      "greenCoverage": "हिरवे कव्हरेज",
      "chlorophyllSpectrum": "हरितद्रव्य स्पेक्ट्रम",
      "exgIndex": "ExG निर्देशांक",
      "normalizedExg": "प्रमाणित 2G - R - B",
      "nonGreenRatio": "अ-हिरवे प्रमाण",
      "chlorosisShadow": "पिवळेपणा / सावली",
      "hsvHueCenter": "HSV रंग केंद्र",
      "saturation": "संतृप्तता:",
      "dominantSwatches": "प्रमुख रंगद्रव्य नमुने:",
      "cvObservations": "संगणक दृष्टी निरीक्षणे:",
      "validationUnsupported": "असमर्थित फाईल प्रकार. कृपया स्पष्ट JPEG, PNG किंवा WebP फोटो अपलोड करा.",
      "validationSizeExceeded": "फोटो ५ MB पेक्षा मोठा आहे. कृपया लहान फाईल निवडा.",
      "diseaseDiagnosisTitle": "तुती पानावरील रोग निदान",
      "diseaseDiagnosisSubtitle": "48-D मल्टी-फीचर सपोर्ट व्हेक्टर मशीन (97.21% बेंचमार्क अचूकता)",
      "silkwormSafety": "रेशीम कीटक आहार सुरक्षितता",
      "safeToFeed": "रेशीम कीटकांना खाऊ घालण्यास सुरक्षित",
      "safeInstars": "सर्व अवस्था (चाकी आणि मोठी अवस्था)",
      "unsafeToFeed": "रेशीम कीटकांना खाऊ घालण्यास हानिकारक",
      "unsafeInstars": "1 ल्या ते 4 थ्या अवस्थेला खाऊ घालू नका",
      "causalPathogen": "कारक रोगाणू:",
      "diagnosticConfidence": "अचूकता विश्वास",
      "treatmentAdvisory": "रोग निवारण सल्ला:",
      "classProbabilities": "संभाव्यता वितरण",
      "healthyLabel": "निरोगी पाने",
      "leafRustLabel": "पानावरील तांबेरा (Cerotelium fici)",
      "leafSpotLabel": "पानावरील ठिपके (Cercospora moricola)",
      "benchmarkAccuracy": "97.21% अचूकता",
      "twoStageTitle": "दोन-टप्प्यांची व्हिजन रचना",
      "twoStageSubtitle": "टप्पा 1 (YOLO स्थानिक डाग शोध) ➔ टप्पा 2 (SVM 48-D वैद्यकीय रोग निदान)",
      "stage1Title": "टप्पा 1: स्थानिक डाग शोध (YOLOv8)",
      "stage2Title": "टप्पा 2: वैद्यकीय वर्गीकरण (48-D SVM)",
      "annotatedFoliar": "चिन्हांकित पानाची प्रतिमा (स्थानिक ROI थर)",
      "boxNormalizedTip": "प्रमाणित समन्वयाद्वारे समायोजित केलेले बॉक्सेस",
      "noFocalLesions": "कोणतेही केंद्रित डाग आढळले नाहीत.",
      "noFocalLesionsDesc": "पानाच्या पृष्ठभागावर शोध मर्यादेपेक्षा जास्त कोणतेही केंद्रित डाग किंवा पुटकुळ्या आढळल्या नाहीत. संपूर्ण पान टप्पा 2 मधील 48-D स्पेक्ट्रोमेट्रीसाठी पाठवले गेले.",
      "clickBoxTip": "टीप: क्षेत्रीय वर्गीकरण पाहण्यासाठी वरील कोणत्याही केशरी बॉक्सवर क्लिक करा.",
      "auxDescriptors": "साहाय्यक संगणकीय व्हिजन मापदंड (LBP, हिस्टोग्राम, पानाच्या रचना)",
      "lbpTextureTitle": "LBP सूक्ष्म-रचना (P=8, R=1)",
      "colorHistTitle": "मल्टी-चॅनल हिस्टोग्राम",
      "contourMorphTitle": "पानाचा आकार आणि रूपरेषा",
      "opencvPreTitle": "OpenCV पूर्व-प्रक्रिया",
      "regionLabel": "भाग",
      "dominantVisual": "प्रमुख दृश्य लक्षण:",
      "peakConfidence": "कमाल अचूकता:",
      "yoloNote": "टीप: YOLO केवळ स्थानिक सीमा ओळखतो. प्रमाणित रोग निदान खालील 48-D SVM द्वारे केले जाते.",
      "visualFeaturesComputed": "दृश्य वैशिष्ट्ये मोजणी",
      "dominantPigments": "प्रमुख रंगद्रव्ये:",
      "observationLabel": "निरीक्षण:",
      "awaitingImage": "पानाच्या छायाचित्राची प्रतीक्षा",
      "awaitingImageDesc": "डावीकडे छायाचित्र निवडा आणि हरितद्रव्य मोजण्यासाठी 'पानाचा रंग आणि आरोग्य तपासा' वर क्लिक करा.",
      "extractingPigments": "पानातील रंगद्रव्ये तपासली जात आहेत...",
      "analyzeBtn": "पानाचा रंग आणि आरोग्य तपासा",
      "inconclusive": "अनिर्णायक — तज्ञांचा सल्ला घ्या",
      "inconclusiveDesc": "विस्तार अधिकाऱ्यांच्या पडताळणीशिवाय अळ्यांना खाऊ घालू नका",
      "visualReflectanceFeatures": "दृश्य परावर्तन आणि स्पष्टीकरणात्मक वैशिष्ट्ये:",
      "recommendedNextAction": "शिफारस केलेली पुढील कृती:",
      "pathologicalLimitations": "मॉडेल मर्यादा आणि रोगशास्त्रीय निकष:",
      "greenCoverageRatio": "हिरवे आवरण प्रमाण",
      "chlorophyllAreaDesc": "पानाच्या भागातील हरितद्रव्याचे प्रमाण",
      "excessGreenIndex": "एक्सेस ग्रीन इंडेक्स (ExG)",
      "normalizedReflectanceDesc": "प्रमाणित परावर्तन: 2G - R - B",
      "dominantSurfacePigments": "पृष्ठभागावरील प्रमुख रंगद्रव्ये:",
      "observationMorphology": "निरीक्षण व पानांची रचना:",
      "preliminaryNoticeTitle": "प्राथमिक प्रतिमा विश्लेषण सूचना:",
      "preliminaryNoticeDesc": "हे तंत्रज्ञान हरितद्रव्याच्या आधारे संगोपन निर्णय सहाय्य करते. ही प्रयोगशाळा तपासणीची पर्यायी चाचणी नाही.",
      "uniformChlorophyllDesc": "पानावर एकसारखे हरितद्रव्य वितरण. रेशीम कीटक खाद्यासाठी योग्य.",
      "resolutionLabel": "रेझोल्यूशन:",
      "formatLabel": "स्वरूप:",
      "fileSizeLabel": "फाइल आकार:",
      "pillowCvChip": "पिलो व नमपाय सीव्ही",
      "badge": "विभाग 02 • तुती पाला विश्लेषण",
      "description": "आपल्या शेतातील फोटोवरून थेट क्लोरोफिल घनता, पिवळेपणा आणि पाल्याची ताजी गुणवत्ता तपासा.",
      "spectrumDesc": "हरितद्रव्य परावर्तन, HSV स्पेक्ट्रम आणि रंगबदल निर्देशांक",
      "uploadInstruction": "पानाचा फोटो अपलोड करा",
      "uploadSubtext": "JPEG, PNG, किंवा WebP (कमाल 5 MB)",
      "buttonAnalyze": "पानाचा रंग आणि आरोग्य तपासा",
      "roiExperimentalBadge": "संभाव्य पानावरील डाग (ROI) • प्रायोगिक संगणक दृष्टी ओळख",
      "regionsLabel": "भाग",
      "pending": "प्रलंबित",
      "yoloAlt": "YOLO बाउंडिंग बॉक्ससह अपलोड केलेले तुतीचे पान",
      "previewAlt": "अपलोड केलेल्या तुतीच्या पानाचे पूर्वावलोकन",
      "previewUnavailable": "प्रतिमा पूर्वावलोकन उपलब्ध नाही",
      "identifiedPrefix": "पानाच्या पृष्ठभागावर",
      "identifiedSuffix": "ओळखले गेले.",
      "awaitingSvm": "SVM वर्गीकरणाची प्रतीक्षा आहे...",
      "uniformityLabel": "एकसारखेपणा:",
      "roughnessLabel": "खडबडीतपणा:",
      "peakHueLabel": "कमाल रंग कोन:",
      "grBalanceLabel": "हिरवा/लाल समतोल:",
      "hueEntropyLabel": "रंग एन्ट्रॉपी:",
      "solidityLabel": "घनता:",
      "compactnessLabel": "सुसंबद्धता:",
      "otsuLabel": "ओत्सू मर्यादा:",
      "edgeDensityLabel": "कडा घनता:",
      "leafPixelRatioLabel": "पान पिक्सेल प्रमाण:",
      "demoMode": "डेमो मोड",
      "selectImageFirst": "कृपया प्रथम तुतीच्या पानाचा फोटो निवडा किंवा अपलोड करा.",
      "analyzeFailed": "पानाच्या फोटोचे विश्लेषण करण्यात अयशस्वी."
    },
    "climateSection": {
      "heading": "सूक्ष्म हवामान व पर्यावरणीय अनुकूलता",
      "supportingText": "निरोगी रेशीम कोष बांधणीसाठी थेट वातावरणातील तापमान, आर्द्रता आणि पावसाची स्थिती.",
      "optimalTemp": "अनुकूल: 23° - 28°C",
      "optimalHumidity": "अनुकूल: 70% - 85%",
      "liveBadge": "थेट हवामान निरीक्षण",
      "gpsButton": "स्थानिक शेताचे हवामान सिंक करा",
      "station": "स्थानक",
      "source": "स्रोत",
      "temperature": "तापमान",
      "humidity": "आर्द्रता",
      "condition": "हवामान स्थिती",
      "windSpeed": "वाऱ्याचा वेग",
      "precipitation": "पाऊस:",
      "naturalVentilation": "नैसर्गिक ट्रे वायुविजन",
      "microclimateAdvisory": "सूक्ष्म हवामान कृषी-वैज्ञानिक विश्लेषण:",
      "liveTimestamp": "थेट हवामान फीड • वेळ:",
      "gpsAcquired": "GPS प्राप्त झाले:",
      "gpsError": "स्थान परवानगी नाकारली. निवडलेल्या जिल्ह्याचा वापर केला जात आहे.",
      "gpsNotSupported": "ब्राउझरमध्ये GPS समर्थित नाही. कृपया जिल्हा स्वतः निवडा.",
      "selectDistrict": "जिल्हा / हवामान केंद्र निवडा:",
      "stabilityHeading": "वातावरणीय स्थिरता आणि तापमान सुरक्षा श्रेणी",
      "outdoorNoticeTitle": "बाहेरील वातावरण विरूद्ध संगोपन खोली नोंद:",
      "outdoorNoticeText": "ही आकडेवारी प्रादेशिक हवामानाची आहे. रेशीम संगोपन गृहामध्ये हवा, ओली पोती किंवा हीटर वापरून तापमान व आर्द्रता नियंत्रित ठेवावी.",
      "lowHumidityAlertTitle": "गंभीर कमी आर्द्रता इशारा:",
      "lowHumidityAlertText": "सापेक्ष आर्द्रता 60% पेक्षा कमी आहे. कोरडेपणामुळे पाने सुकतात. चाकी ट्रे पॅराफिन कागदाने झाका आणि खोलीत ओली गोणपाटाची पोती लावून आर्द्रता राखा!",
      "chawkiTitle": "चाकी (1 ली आणि 2 री अवस्था)",
      "lateAgeTitle": "मोठ्या अळ्या (4 थी आणि 5 वी अवस्था)",
      "chawkiNorms": "26-28°C • 80-85% RH (पॅराफिन कागदाखाली कोवळी बारीक पाने)",
      "lateAgeNorms": "24-26°C • 70-75% RH (हवेशीर खोलीत संपूर्ण फांद्या)",
      "sourceLive": "थेट हवामान फीड (ओपन-मेटिओ)",
      "sourceCached": "कॅश केलेली निरीक्षणे",
      "sourceOffline": "जिल्हा ऐतिहासिक बेंचमार्क (ऑफलाइन बॅकअप)",
      "detectGps": "शेताचे GPS शोधा",
      "csbBenchmarksTitle": "केंद्रीय रेशीम मंडळ (CSB) सूक्ष्म हवामान मानके",
      "csbBenchmarksDesc": "रेशीमकीटक (बॉम्बिक्स मोरी) नाजूक शीत-रक्ताचे कीटक आहेत. तापमान आणि आर्द्रता पाचक एन्झाईम स्राव, वाढीचा वेग, कोषाच्या धाग्याची लांबी आणि मृत्यूचा धोका थेट नियंत्रित करतात।",
      "optimalZone": "✓ अनुकूल क्षेत्र (23°C – 28°C)",
      "optimalZoneDesc": "वेगवान पाला खाणे, उच्च कोष कवच प्रमाण आणि कमी रोगाचा प्रादुर्भाव राखतो. चाकी काळात 70% - 85% आणि 5व्या अवस्थेत 70% - 75% आर्द्रता ठेवा।",
      "suboptimalZone": "⚠ मध्यम स्तर (20°C – 23°C / 28°C – 31°C)",
      "suboptimalZoneDesc": "23°C पेक्षा कमी तापमान चयापचय मंदावून कालावधी 3-5 दिवस वाढवतो. 28°C पेक्षा जास्त निर्जलीकरण वाढवतो. योग्य वायुवीजन किंवा ओल्या पोत्यांचा वापर करा।",
      "criticalStressZone": "✕ तीव्र ताण (>31°C किंवा <18°C)",
      "criticalStressZoneDesc": "जास्त तापमान आणि >85% आर्द्रतेमुळे ग्रासरी आणि फ्लॅचेरी रोगाचा प्रादुर्भाव होतो. त्वरित तापमान नियंत्रण आणि चुन्याची भुकटी टाकणे आवश्यक आहे।",
      "syncing": "सिंक होत आहे...",
      "refreshObservations": "हवामान रीफ्रेश करा",
      "badge": "विभाग 03 • पर्यावरणीय हवामान विश्लेषण",
      "calm": "शांत",
      "kmhUnit": "किमी/तास",
      "fetchFailed": "थेट हवामान नोंदी मिळवण्यात अयशस्वी."
    },
    "yieldSection": {
      "featureTitle": "रेशीम कीटक संगोपन क्षमता",
      "heading": "मी किती रेशीम अळ्यांचे संगोपन करावे?",
      "supportingText": "उपलब्ध तुती पाला उत्पादन आणि संगोपन शेडच्या मजल्याच्या क्षेत्रफळावरून १ चक्रासाठी कमाल शिफारस केलेल्या रेशीम अळ्यांची संख्या मोजा.",
      "badge": "AI-आधारित रेशीम कीटक संगोपन क्षमता अंदाज",
      "modelArchitecture": "गणना इंजिन:",
      "projectedHarvest": "कमाल शिफारस केलेल्या रेशीम अळ्या (१ चक्र)",
      "silkwormsUnit": "वैयक्तिक रेशीम अळ्या",
      "equivalentDflsLabel": "सममूल्य अंडीपुंज (450 अळ्या/DFL):",
      "predictionRange": "संसाधन-मर्यादा कक्षा:",
      "inputBasis": "इनपुट सारांश:",
      "freshLeafBiomass": "तुती पाला",
      "floorSpaceSummary": "शेड क्षेत्रफळ",
      "sqftUnit": "चौरस फूट",
      "breed": "जात:",
      "limitingFactorLabel": "मर्यादित घटक:",
      "limitingTag": "मर्यादा",
      "leafCapacityTitle": "पाला-आधारित क्षमता",
      "spaceCapacityTitle": "जागा-आधारित क्षमता",
      "leafNormSummary": "सूत्र: (पाला किलो / १,१००) × ५०,०००",
      "spaceNormSummary": "सूत्र: (शेड क्षेत्रफळ चौ.फूट / ४००) × ५०,०००",
      "explanationTitle": "शिफारसीचे स्पष्टीकरण:",
      "climateAdvisoryLabel": "🌡️ सूक्ष्म हवामान सल्ला:",
      "awaitingInputsMsg": "क्षमता मोजण्यासाठी उपलब्ध तुती पाला उत्पादन (किलो), शेड क्षेत्रफळ (चौ.फूट) आणि जात प्रविष्ट करा.",
      "benchmarkValidation": "संसाधन मर्यादा पडताळणी:",
      "testBatches": "चाचणी बॅचेस:",
      "rigorNotice": "गणना सूचना:",
      "paramsHeading": "शेत संसाधने आणि रेशीम कीटक जात घटक",
      "leafInputLabel": "उपलब्ध तुती पाला उत्पादन (किलो):",
      "spaceInputLabel": "संगोपन शेड मजला क्षेत्रफळ (चौरस फूट):",
      "breedLabel": "रेशीम कीटकांची जात / प्रजाती:",
      "tempLabel": "संगोपन खोलीचे तापमान (°C):",
      "humidityLabel": "सापेक्ष आर्द्रता (%):",
      "calculateButton": "रेशीम कीटक संगोपन क्षमतेचा अंदाज घ्या",
      "mae": "MAE:",
      "rmse": "RMSE:",
      "r2": "R² स्कोअर:",
      "benchmarkBaseline": "सूत्र आधार:",
      "experimentalNotice": "📘 वापरकर्ता-निर्धारित गणना सूचना:",
      "limitationsTitle": "महत्त्वाची गृहीतके आणि मर्यादा:",
      "availableLeafLabel": "उपलब्ध तुती पाला (किलो):",
      "biomassHelp": "१ संगोपन चक्रासाठी उपलब्ध एकूण ताजा तुती पाला उत्पादन (१,१०० किलो संदर्भ प्रमाण).",
      "floorSpaceLabel": "संगोपन शेड मजला क्षेत्रफळ (चौरस फूट):",
      "floorSpaceHelp": "चौरस फुटांमध्ये उपलब्ध एकूण संगोपन शेड क्षेत्रफळ (४०० चौ.फूट संदर्भ प्रमाण).",
      "breedCrossbreed": "क्रॉसब्रीड (PM x CSR2) — लोकप्रिय व काटक जात",
      "breedBivoltine": "बायव्होल्टाईन (FC1 x FC2) — उच्च दर्जाचे रेशीम",
      "breedCsr": "बायव्होल्टाईन डबल हायब्रीड (CSR2 x CSR4)",
      "breedCrossbreedFull": "क्रॉसब्रीड (PM x CSR2) — काटक मल्टीव्होल्टाईन संकर",
      "breedBivoltineFull": "बायव्होल्टाईन (FC1 x FC2) — उच्च दर्जाचे व्यावसायिक रेशीम",
      "breedCsrFull": "बायव्होल्टाईन डबल हायब्रीड (CSR2 x CSR4) — उच्च उत्पादन जात",
      "breedHelp": "नोंदीच्या संदर्भासाठी जतन केले जाते; जातीच्या निवडीमुळे या सक्रिय क्षमता सूत्रात बदल होत नाही.",
      "breedNote": "निवडलेली जात केवळ संदर्भासाठी आहे; जातीच्या निवडीमुळे ही सक्रिय गणना बदलत नाही.",
      "executingRegression": "संसाधन क्षमतेची गणना सुरू आहे...",
      "calculateBtn": "रेशीम कीटक संगोपन क्षमतेचा अंदाज घ्या",
      "targetMicroclimate": "पर्यायी सूक्ष्म हवामान सल्ला (°C / % RH):",
      "tempPlaceholder": "तापमान °C",
      "humidityPlaceholder": "आर्द्रता %",
      "roomMicroclimateHelp": "ताण/आर्द्रता इशाऱ्यांसाठी संगोपन खोलीतील तापमान व आर्द्रता.",
      "regressionNoticeTitle": "वापरकर्ता-निर्धारित गणना व ML सज्जता सूचना:",
      "regressionNoticeDesc": "शिफारसी सक्रिय वापरकर्ता-निर्धारित गणना नियमाचे पालन करतात: floor(min((पाला किलो / १,१००) × ५०,०००, (शेड क्षेत्र चौ.फूट / ४००) × ५०,०००)). हा नियम अद्याप क्षेत्रीय रेशीम कोष डेटासह स्वतंत्रपणे प्रमाणित नाही आणि बनावट नोंदींवर कोणतेही ML मॉडेल प्रशिक्षित केलेले नाही.",
      "benchmarkBaselineDesc": "वापरकर्ता-निर्धारित संगोपन क्षमता नियम सक्रिय.",
      "egLeafPlaceholder": "उदा. 1100",
      "egSpacePlaceholder": "उदा. 400",
      "invalidLeafQty": "कृपया 1 ते 100,000 किलो दरम्यान वैध तुती पाला प्रमाण प्रविष्ट करा.",
      "invalidFloorSpace": "कृपया 1 ते 100,000 चौ.फूट दरम्यान वैध संगोपन शेड क्षेत्रफळ प्रविष्ट करा.",
      "invalidTemperature": "कृपया 10°C ते 45°C दरम्यान वैध खोलीचे तापमान प्रविष्ट करा.",
      "invalidHumidity": "कृपया 20% ते 100% दरम्यान वैध सापेक्ष आर्द्रता प्रविष्ट करा.",
      "predictFailed": "रेशीम कीटक संगोपन क्षमता मोजण्यात अयशस्वी."
    },
    "recommendationsSection": {
      "heading": "स्मार्ट संगोपन मार्गदर्शन व क्षमता",
      "supportingText": "उपलब्ध तुती पाला आणि शेड क्षेत्रफळातून १ चक्रासाठी कमाल रेशीम अळ्या मोजा, मर्यादित संसाधने ओळखा आणि हवामान मार्गदर्शन पहा.",
      "badge": "वापरकर्ता-निर्धारित क्षमता व सल्ला प्रणाली",
      "csbStandards": "वापरकर्ता-निर्धारित संगोपन क्षमता गणना नियम",
      "recommendedBrushings": "तांत्रिक DFL संदर्भ",
      "dflsUnit": "DFLs",
      "dflsDesc": "रोगमुक्त अंडीपुंज (~४५० अंडी/DFL)",
      "totalLarvae": "कमाल शिफारस केलेल्या रेशीम अळ्या (१ चक्र)",
      "larvaeDesc": "min((पाला किलो / १,१००) × ५०,०००, (शेड क्षेत्र चौ.फूट / ४००) × ५०,०००) चा पूर्णांक",
      "recommendedAction": "शिफारस केलेली कृती:",
      "climateAdvisoryTitle": "हवामान सल्ला:",
      "traySpaceConstraint": "मुख्य मर्यादा: शेड मजला क्षेत्रफळ",
      "leafBiomassConstraint": "मुख्य मर्यादा: पाला उत्पादन",
      "thermalClimateConstraint": "मुख्य मर्यादा: तापमान ताण",
      "calculatorHeading": "शेत क्षमता घटक",
      "calculateButton": "संगोपन क्षमतेची गणना करा",
      "breedAndMethod": "रेशीम कीटक जात संदर्भ",
      "userFormulaSummary": "min((पाला किलो / १,१००) × ५०,०००, (क्षेत्र चौ.फूट / ४००) × ५०,०००)",
      "chawkiStageTitle": "चाकी अवस्था (1 ली आणि 2 री अवस्था)",
      "lateAgeTitle": "मोठ्या अळ्यांची अवस्था (4 थी आणि 5 वी अवस्था)",
      "chawkiLeafDesc": "किलो पाला (4%)",
      "chawkiDetails": "झाकणाखाली जास्त ओलावा असलेली कोवळी बारीक पाने",
      "lateAgeLeafDesc": "किलो पाला (87%)",
      "lateAgeDetails": "कमाल खाद्यान्न: एकट्या 5 व्या अवस्थेत 70% पाला लागतो",
      "dailyFeedingSchedule": "दैनंदिन खाद्य वेळापत्रक:",
      "mathAuditTitle": "गणना स्पष्टीकरण (वापरकर्ता-निर्धारित नियम)",
      "farmGuidanceTitle": "महत्त्वाची सूत्र मर्यादा आणि परिचालन सूचना:",
      "norm": "प्रमाण:",
      "kgPerDfl": "किलो/डीएफएल",
      "sqftPerDfl": "चौरस फूट/डीएफएल",
      "fetchFailed": "संगोपन शिफारशी तयार करण्यात अयशस्वी."
    },
    "results": {
      "title": "विश्लेषण निकाल आणि शेती माहिती",
      "leafCardTitle": "तुती पाला रंगद्रव्य व वनस्पती निर्देशांक",
      "climateCardTitle": "थेट रेशीम शेती सूक्ष्म-हवामान स्थिती",
      "yieldCardTitle": "कोष उत्पादन अंदाज निकाल",
      "recomCardTitle": "रेशीम कीटक संगोपन क्षमता",
      "explanationTitle": "ही शिफारस का? (पारदर्शक आकडेमोडीचे टप्पे)",
      "statusTag": "प्रणाली स्थिती",
      "optimal": "अनुकूल सूक्ष्म-हवामान",
      "suboptimal": "मध्यम सूक्ष्म-हवामान",
      "challenging": "तापमान / आर्द्रता ताण",
      "missingInfoTitle": "आवश्यक अपूर्ण माहिती",
      "limitationsTitle": "पद्धत सूचना आणि मर्यादा",
      "noResultsYet": "अद्याप कोणतेही विश्लेषण केलेले नाही. जिल्हा निवडा किंवा पाल्याचा फोटो अपलोड करा आणि वर 'संपूर्ण AI विश्लेषण' वर क्लिक करा.",
      "explanationSubtitle": "वापरकर्ता-निर्धारित सूत्र गणितीय तपशील"
    },
    "footer": {
      "aboutTitle": "सिल्कमित्र AI बद्दल",
      "aboutDesc": "कॉम्प्युटर व्हिजन, मशीन लर्निंग आणि केंद्रीय रेशीम मंडळाच्या (CSB) तत्त्वांना जोडणारे रेशीम उत्पादकांसाठीचे डिजिटल व्यासपीठ.",
      "quickLinks": "जलद लिंक्स",
      "techTitle": "तांत्रिक रचना",
      "techDesc": "FastAPI, Scikit-learn, Next.js आणि Open-Meteo हवामान API द्वारा संचालित.",
      "educationalNotice": "शैक्षणिक व प्रात्यक्षिक सूचना: हे ॲप्लिकेशन वैज्ञानिक मानकांवर आधारित निर्णय समर्थन देते. अधिकृत शिफारशींसाठी नेहमी स्थानिक रेशीम विस्तार अधिकाऱ्यांचा (SEO) सल्ला घ्या.",
      "rights": "सर्व हक्क राखीव. सिल्कमित्र AI.",
      "builtForFarmers": "रेशीम उत्पादकांसाठी समर्पित",
      "csbFramework": "केंद्रीय रेशीम मंडळ फ्रेमवर्क",
      "farmerSupport": "शेतकरी मदत व विस्तार कक्ष",
      "supportQuestion": "तुती पाला किंवा रेशीम कीटक संगोपनाविषयी काही प्रश्न आहेत का?",
      "regionalHubs": "रामनगर व प्रादेशिक रेशीम केंद्रे",
      "fastApiDocs": "FastAPI परस्परसंवादी दस्तऐवज ↗",
      "handcraftedTag": "रेशीम उत्पादकांविषयीच्या आदरातून आणि प्रेमातून निर्मित.",
      "contactExtension": "संपर्क व विस्तार",
      "educationalNoticeTitle": "शैक्षणिक व क्षेत्रीय संशोधन सूचना:"
    },
    "common": {
      "analyze": "विश्लेषण करा",
      "calculate": "गणना करा",
      "predict": "अंदाज लावा",
      "loading": "माहिती लोड होत आहे...",
      "error": "त्रुटी",
      "success": "यशस्वी",
      "change": "बदला",
      "remove": "काढून टाका",
      "retry": "पुन्हा प्रयत्न करा",
      "na": "उपलब्ध नाही"
    },
    "dashboard": {
      "title": "शेतकरी निर्णय सहाय्यता डॅशबोर्ड",
      "subtitle": "एकीकृत रेशीम बुद्धिमत्ता • पाल्याचे आरोग्य • सूक्ष्म हवामान • संगोपन क्षमता",
      "tabActionPlan": "दैनिक कृती आराखडा",
      "tabAssistant": "रेशीम मित्र AI",
      "tabHistory": "इतिहास व तुलना",
      "statusTitle": "शेताची एकूण आरोग्य स्थिती",
      "cardLeafTitle": "पाल्याची स्थिती",
      "cardClimateTitle": "परिसरातील हवामान",
      "cardCapacityTitle": "संगोपन क्षमता",
      "cardYieldTitle": "संसाधन तपशील",
      "awaitingLeaf": "पाला तपासणी प्रलंबित",
      "awaitingClimate": "हवामान माहिती प्रलंबित",
      "awaitingCapacity": "नियोजन प्रलंबित",
      "awaitingYield": "तपशील प्रलंबित",
      "leafLabel": "पाला:",
      "spaceLabel": "शेड:",
      "immediatePriority": "आजच्या तातडीच्या प्राधान्य कृती:",
      "stageChecklist": "टप्प्याटप्प्याने शेत तपासणी यादी:",
      "crossModuleTitle": "एकीकृत कृषी तर्क आणि माहिती विश्लेषण:",
      "defaultFeedingAction": "रेशीम कीटकांना ठरलेल्या वेळेवर ताजा पाला खाऊ घाला.",
      "defaultHygieneAction": "संगोपन पात्र स्वच्छ ठेवा आणि उरलेले शिळे देठ काढून टाका.",
      "uploadLeafToAnalyze": "विश्लेषणासाठी तुतीचे पान अपलोड करा",
      "syncingClimate": "स्थानिक सूक्ष्म हवामान जुळवले जात आहे",
      "calculateCapacity": "संगोपन क्षमता मोजा",
      "forecastYield": "रेशीम अळ्या संख्या अंदाज घ्या",
      "worms": "अळ्या",
      "range": "कक्षा",
      "experimental": "प्रायोगिक",
      "why": "कारण:",
      "extensionAlert": "रेशीम विस्तार अधिकारी इशारा:",
      "analyzingParams": "पानांचे आरोग्य, स्थानिक हवामान आणि संगोपन क्षमतेवर आधारित शेताचे विश्लेषण केले जात आहे...",
      "approvedFeeding": "रेशीम कीटक खाद्यासाठी मंजूर",
      "standardSpacing": "प्रमाणित संगोपन अंतर राखले आहे",
      "leafQualityReasoning": "हरितद्रव्य कव्हरेज आणि ExG निर्देशांक रेशीम ग्रंथींच्या वाढीसाठी पौष्टिक पाने दर्शवतात.",
      "microclimateReasoning": "वातावरणातील तापमान बॉम्बिक्स मोरीसाठी 23-28°C च्या अनुकूल मर्यादेत आहे.",
      "optimalFocus": "उत्कृष्ट फोकस",
      "synced": "सिंक झाले",
      "shootRearing": "फांदी संगोपन पद्धत"
    },
    "assistantSection": {
      "title": "रेशीम मित्र एआय सहाय्यक",
      "subtitle": "केंद्रीय रेशीम मंडळ (CSB) व CSRTI म्हैसूर प्रमाणित वैज्ञानिक मार्गदर्शन",
      "badge": "संशोधनावर आधारित • CSB मार्गदर्शक तत्त्वे",
      "commonQuestions": "नेहमी विचारले जाणारे प्रश्न:",
      "inputPlaceholder": "रेशीम कीटक रोग, चावकी संगोपन, तापमान नियंत्रण किंवा डीएफएल नियोजनाबद्दल विचारा...",
      "sendButton": "विचारा",
      "thinking": "माहिती शोधत आहे...",
      "agronomicRationale": "कृषी-वैज्ञानिक कारणमीमांसा:",
      "practicalSteps": "प्रत्यक्ष कृती पायऱ्या:",
      "extensionConsultation": "विस्तार अधिकाऱ्यांचा सल्ला घेण्याची शिफारस:",
      "csbGuidance": "केंद्रीय रेशीम मंडळ मार्गदर्शन",
      "errorComm": "रेशीम सहाय्यकाशी संपर्क साधण्यात अयशस्वी.",
      "defaultSources": "केंद्रीय रेशीम मंडळ (CSB) आणि CSRTI म्हैसूर तांत्रिक बुलेटिन"
    },
    "historySection": {
      "title": "शेतकरी विश्लेषण इतिहास आणि तुलना",
      "subtitle": "स्थानिक सुरक्षित साठवणूक • कोणतीही खाजगी माहिती संकलित नाही • सत्रांची समोरासमोर तुलना",
      "select1": "पहिले सत्र निवडा",
      "select2": "दुसरे सत्र निवडा",
      "compareBtn": "सत्रांची तुलना करा",
      "errSelectTwo": "तुलना करण्यासाठी कृपया दोन वेगळी सत्रे निवडा.",
      "errSelectDifferent": "तुलना योग्य होण्यासाठी दोन भिन्न सत्रे निवडा.",
      "errCompareFailed": "सत्रांची तुलना करणे अयशस्वी.",
      "noSessions": "अद्याप कोणतेही सत्र जतन केलेले नाही. इतिहास नोंदवण्यासाठी पाला तपासणी किंवा नियोजन करा.",
      "refreshBtn": "इतिहास रिफ्रेश करा",
      "compareTitle": "मागील दोन नोंदींची तुलना करा:",
      "oneSessionAvailable": "डिस्कवर 1 नोंद उपलब्ध आहे. तुलनात्मक विश्लेषणासाठी आणखी एक पान स्कॅन किंवा संगोपन गणना पूर्ण करा.",
      "comparisonTrajectory": "तुलनात्मक कल:",
      "sideBySideAudit": "समोरासमोर तपासणी",
      "summaryPrefix": "सारांश:",
      "paramProvenance": "घटक आणि स्रोत",
      "sessionA": "नोंद A",
      "sessionB": "नोंद B",
      "leafConditionRow": "तुतीच्या पानांची स्थिती",
      "svmClassifier": "AI 48-D SVM मॉडेल",
      "leafBiomassRow": "उपलब्ध पाला बायोमास",
      "farmerManualInput": "शेतकरी माहिती नोंद",
      "rearingCapacityRow": "शिफारस केलेली संगोपन क्षमता",
      "csbFormula": "केंद्रीय रेशीम मंडळ सूत्र",
      "cocoonYieldRow": "शिफारस केलेली अळ्या संख्या",
      "yieldModelRow": "CSB संगोपन क्षमता इंजिन",
      "legacyArchiveTag": "मागील कोष उत्पादन नोंद",
      "climateRow": "वातावरणातील तापमान व आर्द्रता",
      "weatherApiRow": "ओपन-मेटिओ हवामान API",
      "recentRecords": "नुकत्याच जतन केलेल्या नोंदी",
      "refreshingBtn": "रीफ्रेश होत आहे...",
      "comparingBtn": "तुलना होत आहे..."
    }
  }
};
```

## Part F — `data/metadata/` and `data/templates/` Files (First 30 Lines Each)

### Directory Listing: `data/metadata/`

- `data/metadata/dataset_validation_summary.json` (2,435 bytes)
- `data/metadata/mulberry_master_manifest.csv` (294,818 bytes)
- `data/metadata/mulberry_master_manifest.json` (699,168 bytes)
- `data/metadata/mulberry_scientific_splits.csv` (366,415 bytes)

#### `data/metadata/dataset_validation_summary.json` (First 30 Lines)

```json
{
  "kaggle_mulberry_raw_images": 1091,
  "kaggle_mulberry_exact_duplicates_excluded": 17,
  "kaggle_mulberry_unique_images": 1074,
  "near_duplicate_threshold_dhash_hamming": 6,
  "near_duplicate_edges_found": 6,
  "cross_class_near_duplicate_edges": 0,
  "total_grouped_clusters": 1068,
  "multi_image_clusters": 6,
  "cluster_size_distribution": {
    "1": 1062,
    "2": 6
  },
  "multi_class_clusters": 0,
  "split_totals": {
    "train": 748,
    "val": 163,
    "test": 163
  },
  "class_split_distribution": {
    "Healthy": {
      "train": 295,
      "val": 64,
      "test": 64
    },
    "Leaf Rust": {
      "train": 341,
      "val": 74,
      "test": 74
    },
... (64 more lines omitted)
```

#### `data/metadata/mulberry_master_manifest.csv` (First 30 Lines)

```csv
filename,class,rel_path,sha256,dhash,ahash,width,height,mode,brightness,contrast,blur_score,is_augmented,is_corrupt
h (1).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (1).JPG,6b6e009644130517f292a96f9b874ab030f055b32ed20fea6a3fba1f5fb0fa9f,b2719080c0f0f0f2,0038fc7c7c3c3c3e,6000,4000,RGB,96.46,42.85,46.19,False,False
h (10).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (10).JPG,a955a460abbe977ccdd15cdc2cde729d88a3568d523416049a63facb9dce5031,1878e8a9c0f665cd,0c1c3cfc7c3b0707,6000,4000,RGB,100.51,34.63,48.38,False,False
h (11).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (11).JPG,48fb9dc07ed6b13c8931c5b8a6e2792b3c7d3af8c652c818cafa7a14f357d86e,7b9acb23c9e0e0ec,01400119fd7cff3e,6000,4000,RGB,114.8,37.51,42.81,False,False
h (12).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (12).JPG,e83afc3b612b365a7ea4d7702ba731aeb6e7bbd22c4159ddac145aa513e146d2,3960e0b030d05858,1d3e7efefc080c08,6000,4000,RGB,97.16,41.77,46.4,False,False
h (13).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (13).JPG,314393dd7f699f81f0b995058ba55bea86508519f22d98482aeec483de5602ce,33292ce4e06856d6,0304847cfe3f1f5e,6000,4000,RGB,84.74,37.45,45.38,False,False
h (14).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (14).JPG,8ec18a757e5cde425c93df9ca9e980c0ead59ac3014e56a08bedb739dafa307c,7852c94d64c0c4f9,04386d00feff7e1c,6000,4000,RGB,110.22,36.32,52.35,False,False
h (15).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (15).JPG,2dcbb2c8fbca81907e2b3c83e272718c542bca2800c6aab9db797c865a107070,f0e4c24080c460b2,0c3e7af8fc7e3e1e,6000,4000,RGB,107.34,37.67,49.35,False,False
h (16).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (16).JPG,97b1ef9dcafbaf67e1e875472a969a201e860e0f71495dc21e6a0ff99e0f603e,3164c48080e06034,083c7efcfc3e1e1e,6000,4000,RGB,98.65,41.84,46.05,False,False
h (2).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (2).JPG,ada407979c899d9bdf45f014c3fb8abd6fb51a9bc1836ac8ad4e4fffcb0b8bb0,f9fdfc393994e6e6,1d7ffefc0c000212,6000,4000,RGB,102.94,31.36,44.03,False,False
h (3).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (3).JPG,5914ab9dacb27d5448be49250076dc28bbba3e75f87326025b195f52d1171d84,b1f2d0f0c6cde838,5f3f3e7c7a771e04,6000,4000,RGB,101.38,32.36,44.06,False,False
h (4).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (4).JPG,b4ab297827b41f391c7b7236f7435dd77bb96308ecc796a0297d7e59790fca12,73499c262538184c,8320ce97fcfcecec,6000,4000,RGB,104.24,36.21,54.47,False,False
h (5).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (5).JPG,2028d69b5a91cf2abe4973e55e54db0c023f5a92bfd2bd6ebaeaf25207c03903,73e1f0c0c0e0e4f1,1b787c70783e3e1f,6000,4000,RGB,94.93,37.31,55.47,False,False
h (6).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (6).JPG,51e5beae438333212b68079186ef077eeb7d87edec054d75d6743414b83a57b8,32523979e0cdc978,98188c19fe6f2c3c,6000,4000,RGB,98.79,31.9,54.74,False,False
h (7).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (7).JPG,96071ba6cfcc4cb7792d8cdf22d79d308a7c3436b5beffe0f2b4288a366e4f7c,34b0f0c0e0a0f262,181c3e7efcfc7e3b,6000,4000,RGB,103.41,39.18,49.03,False,False
h (9).JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h (9).JPG,31444299b3bdf704d82d852df420a9254f29ea97ef667df17d422d3fbd7c5552,23717178f0c0e091,f8383c1c3cfe7c00,6000,4000,RGB,93.23,39.88,51.12,False,False
h.JPG,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/h.JPG,31c52c8243564d3af4bdb8a6e5f10380c0657245f17572e375459ca492b7f908,f9fdbc393994e6a6,1d7ffffc0c001206,6000,4000,RGB,111.21,32.53,42.96,False,False
Healthy_1.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_1.jpg,31c52c8243564d3af4bdb8a6e5f10380c0657245f17572e375459ca492b7f908,f9fdbc393994e6a6,1d7ffffc0c001206,6000,4000,RGB,111.21,32.53,42.96,False,False
Healthy_10.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_10.jpg,e83afc3b612b365a7ea4d7702ba731aeb6e7bbd22c4159ddac145aa513e146d2,3960e0b030d05858,1d3e7efefc080c08,6000,4000,RGB,97.16,41.77,46.4,False,False
Healthy_11.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_11.jpg,314393dd7f699f81f0b995058ba55bea86508519f22d98482aeec483de5602ce,33292ce4e06856d6,0304847cfe3f1f5e,6000,4000,RGB,84.74,37.45,45.38,False,False
Healthy_12.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_12.jpg,2dcbb2c8fbca81907e2b3c83e272718c542bca2800c6aab9db797c865a107070,f0e4c24080c460b2,0c3e7af8fc7e3e1e,6000,4000,RGB,107.34,37.67,49.35,False,False
Healthy_13.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_13.jpg,8ec18a757e5cde425c93df9ca9e980c0ead59ac3014e56a08bedb739dafa307c,7852c94d64c0c4f9,04386d00feff7e1c,6000,4000,RGB,110.22,36.32,52.35,False,False
Healthy_14.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_14.jpg,97b1ef9dcafbaf67e1e875472a969a201e860e0f71495dc21e6a0ff99e0f603e,3164c48080e06034,083c7efcfc3e1e1e,6000,4000,RGB,98.65,41.84,46.05,False,False
Healthy_15.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_15.jpg,ada407979c899d9bdf45f014c3fb8abd6fb51a9bc1836ac8ad4e4fffcb0b8bb0,f9fdfc393994e6e6,1d7ffefc0c000212,6000,4000,RGB,102.94,31.36,44.03,False,False
Healthy_17.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_17.jpg,5914ab9dacb27d5448be49250076dc28bbba3e75f87326025b195f52d1171d84,b1f2d0f0c6cde838,5f3f3e7c7a771e04,6000,4000,RGB,101.38,32.36,44.06,False,False
Healthy_18.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_18.jpg,c297611c79bcc78fde7eab008b09874a063ac9bbac379ed6c0b43ab85b70adc2,0c6fc998b0e0f03f,07032840187c7f8f,6000,4000,RGB,119.6,39.25,54.58,False,False
Healthy_19.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_19.jpg,0131e0875f6d53442cde25260fe2bc3895b49b6d3fc464cf3f341de5ad1a370e,cee263d9e4c2e8e1,071f31003e7f7c7c,6000,4000,RGB,110.82,39.06,62.67,False,False
Healthy_2.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_2.jpg,2028d69b5a91cf2abe4973e55e54db0c023f5a92bfd2bd6ebaeaf25207c03903,73e1f0c0c0e0e4f1,1b787c70783e3e1f,6000,4000,RGB,94.93,37.31,55.47,False,False
Healthy_20.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_20.jpg,b4ab297827b41f391c7b7236f7435dd77bb96308ecc796a0297d7e59790fca12,73499c262538184c,8320ce97fcfcecec,6000,4000,RGB,104.24,36.21,54.47,False,False
Healthy_3.jpg,Disease Free leaves,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_3.jpg,51e5beae438333212b68079186ef077eeb7d87edec054d75d6743414b83a57b8,32523979e0cdc978,98188c19fe6f2c3c,6000,4000,RGB,98.79,31.9,54.74,False,False
... (1062 more lines omitted)
```

#### `data/metadata/mulberry_master_manifest.json` (First 30 Lines)

```json
[
  {
    "image_id": "MLBRY_0001",
    "original_filename": "h (1).JPG",
    "relative_source_path": "Disease Free leaves/h (1).JPG",
    "dataset_source": "Kaggle nahiduzzaman13 / BSDB Rajshahi",
    "disease_class": "Healthy",
    "resolution": "6000x4000",
    "width": 6000,
    "height": 4000,
    "location": "Rajshahi, Bangladesh",
    "collection_date": "2023",
    "annotation_status": "Image-Level Ground Truth",
    "license": "CC0: Public Domain",
    "sha256_hash": "6b6e009644130517f292a96f9b874ab030f055b32ed20fea6a3fba1f5fb0fa9f",
    "duplicate_status": "Unique",
    "split_assignment": "train"
  },
  {
    "image_id": "MLBRY_0002",
    "original_filename": "h (10).JPG",
    "relative_source_path": "Disease Free leaves/h (10).JPG",
    "dataset_source": "Kaggle nahiduzzaman13 / BSDB Rajshahi",
    "disease_class": "Healthy",
    "resolution": "6000x4000",
    "width": 6000,
    "height": 4000,
    "location": "Rajshahi, Bangladesh",
    "collection_date": "2023",
    "annotation_status": "Image-Level Ground Truth",
... (18519 more lines omitted)
```

#### `data/metadata/mulberry_scientific_splits.csv` (First 30 Lines)

```csv
filename,class,target_class,rel_path,sha256,dhash,ahash,width,height,mode,brightness,contrast,blur_score,is_augmented,is_corrupt,is_exact_duplicate,duplicate_of_rel_path,cluster_id,cluster_size,split,provenance_category
Healthy_1.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_1.jpg,31c52c8243564d3af4bdb8a6e5f10380c0657245f17572e375459ca492b7f908,f9fdbc393994e6a6,1d7ffffc0c001206,6000,4000,RGB,111.21,32.53,42.96,False,False,False,,GRP_0000,2,train,authentic_kaggle_mulberry_bsdb
Healthy_10.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_10.jpg,e83afc3b612b365a7ea4d7702ba731aeb6e7bbd22c4159ddac145aa513e146d2,3960e0b030d05858,1d3e7efefc080c08,6000,4000,RGB,97.16,41.77,46.4,False,False,False,,GRP_0001,1,test,authentic_kaggle_mulberry_bsdb
Healthy_11.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_11.jpg,314393dd7f699f81f0b995058ba55bea86508519f22d98482aeec483de5602ce,33292ce4e06856d6,0304847cfe3f1f5e,6000,4000,RGB,84.74,37.45,45.38,False,False,False,,GRP_0002,1,train,authentic_kaggle_mulberry_bsdb
Healthy_12.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_12.jpg,2dcbb2c8fbca81907e2b3c83e272718c542bca2800c6aab9db797c865a107070,f0e4c24080c460b2,0c3e7af8fc7e3e1e,6000,4000,RGB,107.34,37.67,49.35,False,False,False,,GRP_0003,1,train,authentic_kaggle_mulberry_bsdb
Healthy_13.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_13.jpg,8ec18a757e5cde425c93df9ca9e980c0ead59ac3014e56a08bedb739dafa307c,7852c94d64c0c4f9,04386d00feff7e1c,6000,4000,RGB,110.22,36.32,52.35,False,False,False,,GRP_0004,1,train,authentic_kaggle_mulberry_bsdb
Healthy_14.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_14.jpg,97b1ef9dcafbaf67e1e875472a969a201e860e0f71495dc21e6a0ff99e0f603e,3164c48080e06034,083c7efcfc3e1e1e,6000,4000,RGB,98.65,41.84,46.05,False,False,False,,GRP_0005,1,test,authentic_kaggle_mulberry_bsdb
Healthy_15.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_15.jpg,ada407979c899d9bdf45f014c3fb8abd6fb51a9bc1836ac8ad4e4fffcb0b8bb0,f9fdfc393994e6e6,1d7ffefc0c000212,6000,4000,RGB,102.94,31.36,44.03,False,False,False,,GRP_0000,2,train,authentic_kaggle_mulberry_bsdb
Healthy_17.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_17.jpg,5914ab9dacb27d5448be49250076dc28bbba3e75f87326025b195f52d1171d84,b1f2d0f0c6cde838,5f3f3e7c7a771e04,6000,4000,RGB,101.38,32.36,44.06,False,False,False,,GRP_0006,1,train,authentic_kaggle_mulberry_bsdb
Healthy_18.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_18.jpg,c297611c79bcc78fde7eab008b09874a063ac9bbac379ed6c0b43ab85b70adc2,0c6fc998b0e0f03f,07032840187c7f8f,6000,4000,RGB,119.6,39.25,54.58,False,False,False,,GRP_0007,1,train,authentic_kaggle_mulberry_bsdb
Healthy_19.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_19.jpg,0131e0875f6d53442cde25260fe2bc3895b49b6d3fc464cf3f341de5ad1a370e,cee263d9e4c2e8e1,071f31003e7f7c7c,6000,4000,RGB,110.82,39.06,62.67,False,False,False,,GRP_0008,1,train,authentic_kaggle_mulberry_bsdb
Healthy_2.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_2.jpg,2028d69b5a91cf2abe4973e55e54db0c023f5a92bfd2bd6ebaeaf25207c03903,73e1f0c0c0e0e4f1,1b787c70783e3e1f,6000,4000,RGB,94.93,37.31,55.47,False,False,False,,GRP_0009,1,train,authentic_kaggle_mulberry_bsdb
Healthy_20.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_20.jpg,b4ab297827b41f391c7b7236f7435dd77bb96308ecc796a0297d7e59790fca12,73499c262538184c,8320ce97fcfcecec,6000,4000,RGB,104.24,36.21,54.47,False,False,False,,GRP_0010,1,train,authentic_kaggle_mulberry_bsdb
Healthy_3.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_3.jpg,51e5beae438333212b68079186ef077eeb7d87edec054d75d6743414b83a57b8,32523979e0cdc978,98188c19fe6f2c3c,6000,4000,RGB,98.79,31.9,54.74,False,False,False,,GRP_0011,1,val,authentic_kaggle_mulberry_bsdb
Healthy_4.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_4.jpg,6b6e009644130517f292a96f9b874ab030f055b32ed20fea6a3fba1f5fb0fa9f,b2719080c0f0f0f2,0038fc7c7c3c3c3e,6000,4000,RGB,96.46,42.85,46.19,False,False,False,,GRP_0012,1,test,authentic_kaggle_mulberry_bsdb
Healthy_5.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_5.jpg,96071ba6cfcc4cb7792d8cdf22d79d308a7c3436b5beffe0f2b4288a366e4f7c,34b0f0c0e0a0f262,181c3e7efcfc7e3b,6000,4000,RGB,103.41,39.18,49.03,False,False,False,,GRP_0013,1,train,authentic_kaggle_mulberry_bsdb
Healthy_7.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_7.jpg,31444299b3bdf704d82d852df420a9254f29ea97ef667df17d422d3fbd7c5552,23717178f0c0e091,f8383c1c3cfe7c00,6000,4000,RGB,93.23,39.88,51.12,False,False,False,,GRP_0014,1,train,authentic_kaggle_mulberry_bsdb
Healthy_8.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_8.jpg,a955a460abbe977ccdd15cdc2cde729d88a3568d523416049a63facb9dce5031,1878e8a9c0f665cd,0c1c3cfc7c3b0707,6000,4000,RGB,100.51,34.63,48.38,False,False,False,,GRP_0015,1,train,authentic_kaggle_mulberry_bsdb
Healthy_9.jpg,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_9.jpg,48fb9dc07ed6b13c8931c5b8a6e2792b3c7d3af8c652c818cafa7a14f357d86e,7b9acb23c9e0e0ec,01400119fd7cff3e,6000,4000,RGB,114.8,37.51,42.81,False,False,False,,GRP_0016,1,train,authentic_kaggle_mulberry_bsdb
IMG_0776.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_0776.JPG,c6cf47245de98e4e93a4cdc889f19cb24565a4d4f22320c14049b6bb80207e2c,317272e1f9d0d0db,1f1f3f3d3c3c2c20,6000,4000,RGB,101.74,35.78,71.15,False,False,False,,GRP_0017,1,train,authentic_kaggle_mulberry_bsdb
IMG_0804.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_0804.JPG,c297611c79bcc78fde7eab008b09874a063ac9bbac379ed6c0b43ab85b70adc2,0c6fc998b0e0f03f,07032840187c7f8f,6000,4000,RGB,119.6,39.25,54.58,False,False,True,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/Healthy_18.jpg,EXACT_SHA256_DUP,0,excluded_duplicate,exact_duplicate_excluded
IMG_1646.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1646.JPG,73259f3d929c52219f71b9d3005d3f9e93dc87804248dec46a0377d3a0fc6676,183e7e5f3c7df8b4,cf870f0f070f0004,6000,4000,RGB,75.05,30.79,202.87,False,False,False,,GRP_0018,1,val,authentic_kaggle_mulberry_bsdb
IMG_1647.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1647.JPG,5a359244496ee6cda1c312104b12f359e44d48ddb8d781a90db572a38a101780,383e7e397d7a74f5,df870f0f0f0f0410,6000,4000,RGB,101.24,38.08,131.52,False,False,False,,GRP_0019,1,test,authentic_kaggle_mulberry_bsdb
IMG_1648.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1648.JPG,2eb68db2e4ff3f06e5f4dc48e855a1c7e675000b536db5c36f966c0956aabe93,6bcc86970f1c0d89,010040d7ffcffded,6000,4000,RGB,100.89,43.68,40.07,False,False,False,,GRP_0020,1,train,authentic_kaggle_mulberry_bsdb
IMG_1649.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1649.JPG,df0dd119ee80a3483b2575ab4774a5eaff544bf3edc10492edf5e9691440c800,a26a1c0243d626ce,183efcf881038767,6000,4000,RGB,113.19,50.08,81.82,False,False,False,,GRP_0021,1,train,authentic_kaggle_mulberry_bsdb
IMG_1650.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1650.JPG,0c01e5326929bd9ed013bbaf44560c6d354cd71bf47b44a48a0c6cf29e80b6a6,d9d8dcf0813ede6d,0c3c3e7f7d030f14,6000,4000,RGB,89.19,50.5,30.46,False,False,False,,GRP_0022,1,train,authentic_kaggle_mulberry_bsdb
IMG_1651.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1651.JPG,16dddeb546e8c27f973d24ed910198d1eaa85db98a9177cbcc8e2c9ea99509c8,24e6c3d2cdeedae2,10323fff7f000039,6000,4000,RGB,97.43,41.29,64.38,False,False,False,,GRP_0023,1,train,authentic_kaggle_mulberry_bsdb
IMG_1652.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1652.JPG,6a5ca02d6e58dea8ec90006c24e5ca5c07d07b8c59f816fb743ed23867641a46,3b7f7581c1e9f539,0d1f3ffd7d3f1f0c,6000,4000,RGB,95.57,36.21,153.27,False,False,False,,GRP_0024,1,val,authentic_kaggle_mulberry_bsdb
IMG_1653.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1653.JPG,3ff5a713e397694d9f5ee7f3dc23ae237dbd1067f35968c70413e024601c7717,5b283470889a50d8,38fcfefce0683c08,6000,4000,RGB,114.46,36.89,155.78,False,False,False,,GRP_0025,1,test,authentic_kaggle_mulberry_bsdb
IMG_1654.JPG,Disease Free leaves,Healthy,SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/Disease Free leaves/IMG_1654.JPG,ec04d56a10ec1bd4cc5bf6061d5daf6a9e498796152af82bedf1c99a116d69a1,3c67cbd8ab988cc6,ffff3f3f01444600,6000,4000,RGB,115.75,36.8,97.84,False,False,False,,GRP_0026,1,train,authentic_kaggle_mulberry_bsdb
... (1062 more lines omitted)
```

### Directory Listing: `data/templates/`

- `data/templates/real_farm_yield_collection_template.csv` (634 bytes)

#### `data/templates/real_farm_yield_collection_template.csv` (First 30 Lines)

```csv
farm_id,batch_id,farmer_name_anonymized,district,state,season,dfls_reared,silkworm_breed,breed_bivoltine,mulberry_variety,mulberry_leaf_quantity_kg,rearing_space_sqft,leaf_freshness_index,temperature_c,humidity_pct,rearing_duration_days,good_silkworms_count,cocoon_yield_kg,defective_cocoon_kg,measurement_method,data_source,recorded_by_seo,verification_date,notes
FARM_001,BATCH_2026_01,ANON_01,Mandya,Karnataka,Summer,100,Crossbreed (PM x CSR2),0,V1,420.0,450.0,0.88,26.5,74.0,26,38500,48.5,1.2,Digital platform scale,verified_farmer_record,SEO_MANDYA_01,2026-12-10,Example schema row - replace with genuine measured farm records
```

## Part G — Model Artifacts Inventory (`.joblib` and `.pt`)

| Model File | Size | Provenance Status | Training Script | Dataset Used | Metrics File(s) |
|---|---:|---|---|---|---|
| `backend/app/ml/disease_svm_model.joblib` | 167,621 bytes (0.16 MB) | Tracked & Active in Production Inference (`/api/v1/leaf-analysis`, `/api/v1/disease-detection`) | `backend/app/ml/train_svm_disease_model.py (re-evaluated leak-free by backend/app/ml/experiments_svm.py)` | `Kaggle Mulberry Leaf Dataset (SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data, 1,074 unique CC0 images) + SILKMITRA_DATA/04_duplicate_analysis/exact_duplicates.json + data/metadata/mulberry_scientific_splits.csv` | `backend/app/ml/disease_svm_meta.json and backend/app/ml/svm_experiment_results.json` |
| `backend/app/ml/yolo_foliar_disease.pt` | 6,468,842 bytes (6.17 MB) | Tracked & Active as Stage-1 ROI Spatial Proposer Only (general-crop labels sanitized) | `backend/app/ml/train_yolo_disease_model.py (evaluated on PlantDoc & Mulberry by backend/app/ml/experiments_yolo.py)` | `SILKMITRA_DATA/02_extracted_datasets/yolo_plant_disease/dataset/data.yaml (1,896 images across 17 general crop classes; 0 mulberry classes)` | `backend/app/ml/yolo_foliar_disease_meta.json and backend/app/ml/yolo_experiment_results.json` |
| `backend/app/ml/yield_model.joblib` | 514,561 bytes (0.49 MB) | Tracked but Archived / Inactive in Farmer Capacity Calculations | `backend/app/ml/train_yield_model.py (benchmarked by backend/app/ml/experiments_yield.py)` | `backend/app/data/sample_yield_data.csv (80 synthetic benchmark rows; 0 verified real-farm records)` | `backend/app/ml/yield_model_meta.json and backend/app/ml/yield_experiment_results.json` |
| `backend/app/ml/disease_svm_calibrated_candidate.joblib` | 162,165 bytes (0.15 MB) | Untracked Local Experimental Candidate (excluded via .gitignore) | `backend/app/ml/experiments_svm.py` | `data/metadata/mulberry_scientific_splits.csv (911 train+val images, 163 test)` | `backend/app/ml/svm_experiment_results.json` |
| `yolov8n.pt` | 6,549,796 bytes (6.25 MB) | Untracked Base Ultralytics Pretrained Backbone (excluded via .gitignore) | `Upstream Ultralytics YOLOv8n COCO pretrained checkpoint (used as initialization in train_yolo_disease_model.py)` | `COCO 2017 (upstream Ultralytics initialization)` | `NO METRICS FILE FOUND` |
## Part H — Backend Tests (`backend/tests/`) & Last `pytest` Output

### Live `pytest backend/tests -v` Output (Exit Code `0`)

```text
============================= test session starts =============================
platform win32 -- Python 3.14.6, pytest-9.1.1, pluggy-1.7.0 -- C:\Program Files\Python314\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi
plugins: anyio-4.14.2, platformdirs-4.14.8
collecting ... collected 51 items

backend/tests/test_assistant_and_decision.py::test_assistant_sample_questions PASSED [  1%]
backend/tests/test_assistant_and_decision.py::test_assistant_multilingual_responses PASSED [  3%]
backend/tests/test_assistant_and_decision.py::test_assistant_unknown_query PASSED [  5%]
backend/tests/test_assistant_and_decision.py::test_decision_engine_optimal_state PASSED [  7%]
backend/tests/test_assistant_and_decision.py::test_decision_engine_disease_arbitration PASSED [  9%]
backend/tests/test_assistant_and_decision.py::test_decision_engine_thermal_and_humidity_stress PASSED [ 11%]
backend/tests/test_assistant_and_decision.py::test_farmer_history_session_comparison PASSED [ 13%]
backend/tests/test_climate.py::test_climate_suitability_optimal PASSED   [ 15%]
backend/tests/test_climate.py::test_climate_suitability_challenging PASSED [ 17%]
backend/tests/test_climate.py::test_climate_endpoint PASSED              [ 19%]
backend/tests/test_climate.py::test_climate_caching PASSED               [ 21%]
backend/tests/test_climate.py::test_climate_district_fallbacks_and_anantapur PASSED [ 23%]
backend/tests/test_data_collection.py::test_farmer_collect_sample PASSED [ 25%]
backend/tests/test_data_collection.py::test_expert_verification_workflow PASSED [ 27%]
backend/tests/test_data_collection.py::test_list_samples_filter PASSED   [ 29%]
backend/tests/test_health.py::test_health_endpoint PASSED                [ 31%]
backend/tests/test_image_upload.py::test_valid_leaf_image_upload PASSED  [ 33%]
backend/tests/test_image_upload.py::test_disease_detection_endpoint PASSED [ 35%]
backend/tests/test_image_upload.py::test_yolo_detection_in_leaf_analysis PASSED [ 37%]
backend/tests/test_image_upload.py::test_png_image_upload PASSED         [ 39%]
backend/tests/test_image_upload.py::test_unsupported_file_format PASSED  [ 41%]
backend/tests/test_image_upload.py::test_corrupt_image_bytes PASSED      [ 43%]
backend/tests/test_image_upload.py::test_oversized_image PASSED          [ 45%]
backend/tests/test_image_upload.py::test_yolo_no_general_crop_label_leakage PASSED [ 47%]
backend/tests/test_image_upload.py::test_disease_advisories_separate_fungicide_waiting_periods PASSED [ 49%]
backend/tests/test_knowledge_and_history.py::test_get_all_knowledge_topics PASSED [ 50%]
backend/tests/test_knowledge_and_history.py::test_query_knowledge_by_category PASSED [ 52%]
backend/tests/test_knowledge_and_history.py::test_query_knowledge_by_search PASSED [ 54%]
backend/tests/test_knowledge_and_history.py::test_get_single_topic PASSED [ 56%]
backend/tests/test_knowledge_and_history.py::test_get_nonexistent_topic PASSED [ 58%]
backend/tests/test_knowledge_and_history.py::test_anonymous_farmer_history PASSED [ 60%]
backend/tests/test_rate_limiting.py::test_scope_resolution PASSED        [ 62%]
backend/tests/test_rate_limiting.py::test_isolated_buckets_do_not_starve_other_endpoints PASSED [ 64%]
backend/tests/test_rate_limiting.py::test_middleware_returns_rate_headers_and_429_retry_after PASSED [ 66%]
backend/tests/test_rearing_capacity.py::test_user_defined_formula_cases_a_through_f[Test A-1100.0-400.0-50000-50000-50000] PASSED [ 68%]
backend/tests/test_rearing_capacity.py::test_user_defined_formula_cases_a_through_f[Test B-2200.0-400.0-50000-100000-50000] PASSED [ 70%]
backend/tests/test_rearing_capacity.py::test_user_defined_formula_cases_a_through_f[Test C-1100.0-800.0-50000-50000-100000] PASSED [ 72%]
backend/tests/test_rearing_capacity.py::test_user_defined_formula_cases_a_through_f[Test D-550.0-400.0-25000-25000-50000] PASSED [ 74%]
backend/tests/test_rearing_capacity.py::test_user_defined_formula_cases_a_through_f[Test E-1150.0-450.0-52272-52272-56250] PASSED [ 76%]
backend/tests/test_rearing_capacity.py::test_user_defined_formula_cases_a_through_f[Test F-20000.0-400.0-50000-909090-50000] PASSED [ 78%]
backend/tests/test_rearing_capacity.py::test_http_endpoints_parity_for_test_a_e_f PASSED [ 80%]
backend/tests/test_rearing_capacity.py::test_breed_context_does_not_modify_formula PASSED [ 82%]
backend/tests/test_rearing_capacity.py::test_invalid_inputs_http_and_schema_validation PASSED [ 84%]
backend/tests/test_rearing_capacity.py::test_history_preserves_legacy_yield_separately PASSED [ 86%]
backend/tests/test_recommendations.py::test_recommendation_missing_leaf_quantity PASSED [ 88%]
backend/tests/test_recommendations.py::test_recommendation_leaf_limited PASSED [ 90%]
backend/tests/test_recommendations.py::test_recommendation_space_limited PASSED [ 92%]
backend/tests/test_recommendations.py::test_recommendation_high_temperature_advisory_preserves_formula PASSED [ 94%]
backend/tests/test_yield_prediction.py::test_valid_rearing_capacity_via_legacy_route PASSED [ 96%]
backend/tests/test_yield_prediction.py::test_missing_space_rejected_no_silent_inference PASSED [ 98%]
backend/tests/test_yield_prediction.py::test_invalid_negative_leaf_quantity PASSED [100%]

============================== warnings summary ===============================
..\..\..\AppData\Roaming\Python\Python314\site-packages\fastapi\testclient.py:1
  C:\Users\Sanskruti kore\AppData\Roaming\Python\Python314\site-packages\fastapi\testclient.py:1: StarletteDeprecationWarning: Using `httpx` with `starlette.testclient` is deprecated; install `httpx2` instead.
    from starlette.testclient import TestClient as TestClient  # noqa

backend\app\main.py:231
  C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\backend\app\main.py:231: DeprecationWarning: 
          on_event is deprecated, use lifespan event handlers instead.
  
          Read more about it in the
          [FastAPI docs for Lifespan Events](https://fastapi.tiangolo.com/advanced/events/).
          
    @app.on_event("startup")

..\..\..\AppData\Roaming\Python\Python314\site-packages\fastapi\applications.py:4681
  C:\Users\Sanskruti kore\AppData\Roaming\Python\Python314\site-packages\fastapi\applications.py:4681: DeprecationWarning: 
          on_event is deprecated, use lifespan event handlers instead.
  
          Read more about it in the
          [FastAPI docs for Lifespan Events](https://fastapi.tiangolo.com/advanced/events/).
          
    return self.router.on_event(event_type)  # ty: ignore[deprecated]

backend/tests/test_health.py: 316 warnings
  C:\Users\Sanskruti kore\AppData\Roaming\Python\Python314\site-packages\joblib\numpy_pickle.py:207: DeprecationWarning: Setting the shape on a NumPy array has been deprecated in NumPy 2.5.
  As an alternative, you can create a new view using np.reshape (with copy=False if needed).
    array.shape = self.shape

-- Docs: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
====================== 51 passed, 319 warnings in 24.97s ======================
```

### `backend/tests/__init__.py`

```python
"""
Automated Test Suite for SILKMITRA AI Backend
"""
```

### `backend/tests/test_assistant_and_decision.py`

```python
"""
Tests for Sericulture AI Assistant and Integrated Decision Support Engine
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_assistant_sample_questions():
    """Verifies that all 8 sample farmer questions are correctly answered with CSB citations."""
    sample_queries = [
        ("Why are my mulberry leaves turning yellow?", "Mulberry Leaf Yellowing (Chlorosis)"),
        ("How many DFLs can I rear with 100 kg of leaves?", "Silkworm Rearing Capacity (DFL Calculation)"),
        ("What temperature is suitable for chawki rearing?", "Chawki (Young Age) Temperature and Humidity"),
        ("Why are silkworms not feeding properly?", "Why Silkworms Stop Feeding"),
        ("When should I harvest cocoons?", "Cocoon Harvesting & Mountage Management"),
        ("What is Tukra disease?", "Tukra Disease (Mulberry Mealybug Infestation)"),
        ("How can I prevent leaf rust?", "Mulberry Leaf Rust (Cerotelium fici) Prevention & Management"),
        ("What should I do if humidity is low?", "Managing Low Humidity in the Silkworm Rearing Room")
    ]

    for question, expected_topic in sample_queries:
        response = client.post("/api/v1/assistant/chat", json={"message": question, "language": "en"})
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert expected_topic in data["topic"]
        assert len(data["practical_steps"]) >= 2
        assert len(data["official_sources"]) >= 1
        assert "CSB" in data["disclaimer"] or "Central Silk Board" in data["disclaimer"]

def test_assistant_multilingual_responses():
    """Verifies assistant supports Hindi, Kannada, and Marathi."""
    langs = ["hi", "kn", "mr"]
    for l in langs:
        response = client.post("/api/v1/assistant/chat", json={
            "message": "What temperature is suitable for chawki rearing?",
            "language": l
        })
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert len(data["answer"]) > 20
        assert len(data["practical_steps"]) >= 2

def test_assistant_unknown_query():
    """Verifies unverified topics are safely rejected with honest boundary disclosure."""
    response = client.post("/api/v1/assistant/chat", json={
        "message": "How do I build a rocket engine for aerospace?",
        "language": "en"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is False
    assert data["requires_expert_consultation"] is True
    assert "Central Silk Board" in data["answer"]

def test_decision_engine_optimal_state():
    """Verifies healthy leaf + optimal climate produces Optimal status."""
    payload = {
        "leaf_analysis": {
            "disease_diagnosis": {"is_healthy": True, "predicted_class": "Healthy", "confidence_score": 0.98}
        },
        "climate_data": {
            "temperature_c": 25.5,
            "relative_humidity_pct": 76.0
        },
        "rearing_capacity": {
            "recommended_capacity_dfls": 100,
            "primary_bottleneck": "Balanced",
            "breed_used": "Crossbreed (PM x CSR2)",
            "rearing_method_used": "Shoot Rearing"
        }
    }
    response = client.post("/api/v1/decision-support", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["overall_status"] == "Optimal"
    assert data["status_color"] == "#8BC34A"
    assert len(data["immediate_actions"]) >= 1
    assert len(data["farmer_checklist"]) >= 2

def test_decision_engine_disease_arbitration():
    """Verifies leaf rust causes usable biomass reduction and downward DFL adjustment."""
    payload = {
        "leaf_analysis": {
            "disease_diagnosis": {"is_healthy": False, "predicted_class": "Leaf Rust", "confidence_score": 0.95}
        },
        "climate_data": {
            "temperature_c": 26.0,
            "relative_humidity_pct": 74.0
        },
        "rearing_capacity": {
            "recommended_capacity_dfls": 100,
            "primary_bottleneck": "Leaf Limited"
        }
    }
    response = client.post("/api/v1/decision-support", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["overall_status"] == "Action Required"
    assert data["status_color"] == "#E74C3C"
    # Verify cross-module insight exists connecting pathology to DFL capacity
    cross_insights = [c["source_modules"] for c in data["cross_module_insights"]]
    assert any("Pathology" in s for s in cross_insights)

def test_decision_engine_thermal_and_humidity_stress():
    """Verifies high temperature and low humidity trigger density reduction and hydration warnings."""
    payload = {
        "climate_data": {
            "temperature_c": 31.5,
            "relative_humidity_pct": 52.0
        },
        "rearing_capacity": {
            "recommended_capacity_dfls": 100
        }
    }
    response = client.post("/api/v1/decision-support", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["overall_status"] == "Caution"
    assert data["status_color"] == "#F5A623"
    assert any("wet gunny" in c.lower() or "humidity" in c.lower() for c in data["farmer_checklist"])

def test_farmer_history_session_comparison():
    """Verifies comparison between two historical sessions."""
    s1 = client.post("/api/v1/farmer/history", data={
        "session_type": "leaf_diagnosis",
        "inputs_summary_json": '{"leaf_quantity_kg": 1000}',
        "outcome_summary_json": '{"leaf_condition": "Leaf Rust", "recommended_dfls": 75}',
        "notes": "Session 1"
    }).json()
    
    s2 = client.post("/api/v1/farmer/history", data={
        "session_type": "leaf_diagnosis",
        "inputs_summary_json": '{"leaf_quantity_kg": 1200}',
        "outcome_summary_json": '{"leaf_condition": "Healthy", "recommended_dfls": 100}',
        "notes": "Session 2"
    }).json()

    resp = client.get(f"/api/v1/farmer/history/compare?session_1={s1['session_id']}&session_2={s2['session_id']}")
    assert resp.status_code == 200
    data = resp.json()
    assert data["success"] is True
    assert "Leaf Rust" in data["summary_trajectory"] or "Healthy" in data["summary_trajectory"]
    assert "inputs" in data["provenance_labels"]
```

### `backend/tests/test_climate.py`

```python
"""
Test climate integration, location resolution, and sericulture suitability.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app
from app.services.climate_service import evaluate_rearing_suitability

client = TestClient(app)

def test_climate_suitability_optimal():
    suitability = evaluate_rearing_suitability(temperature=25.0, humidity=75.0)
    assert suitability.status == "Optimal"
    assert "optimal rearing range" in suitability.temperature_evaluation

def test_climate_suitability_challenging():
    suitability = evaluate_rearing_suitability(temperature=33.0, humidity=50.0)
    assert suitability.status == "Challenging"
    assert "critical threshold" in suitability.temperature_evaluation
    assert "dry" in suitability.humidity_evaluation

def test_climate_endpoint():
    response = client.get("/api/v1/climate?location=ramanagara")
    assert response.status_code == 200
    data = response.json()
    assert "success" in data
    assert "provider_status" in data
    if data["success"]:
        assert data["data"] is not None
        assert "temperature_c" in data["data"]
        assert "rearing_suitability" in data["data"]

def test_climate_caching():
    # Calling the endpoint a second time within 15 minutes should hit cache
    res1 = client.get("/api/v1/climate?location=mysuru")
    assert res1.status_code == 200
    res2 = client.get("/api/v1/climate?location=mysuru")
    assert res2.status_code == 200
    d2 = res2.json()
    assert d2["success"] is True
    assert "Cached" in d2["provider_status"] or "Cached" in d2["data"]["source"]

def test_climate_district_fallbacks_and_anantapur():
    from app.services.climate_service import get_district_fallback_data, DISTRICT_HISTORICAL_NORMALS
    assert len(DISTRICT_HISTORICAL_NORMALS) == 13
    anantapur = get_district_fallback_data("anantapur")
    assert anantapur.relative_humidity_pct < 60.0
    assert anantapur.rearing_suitability.rapid_drying_risk is True
    assert "Fallback" in anantapur.source
```

### `backend/tests/test_data_collection.py`

```python
"""
Test agricultural data collection, privacy-preserving metadata handling, and expert verification.
"""
import io
import sys
from pathlib import Path
from PIL import Image
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)

def create_sample_leaf_bytes(color=(34, 139, 34), size=(100, 100)) -> bytes:
    buf = io.BytesIO()
    img = Image.new("RGB", size, color=color)
    img.save(buf, format="JPEG")
    return buf.getvalue()

def test_farmer_collect_sample():
    img_bytes = create_sample_leaf_bytes(color=(45, 150, 40))
    files = {"file": ("farmer_leaf.jpg", img_bytes, "image/jpeg")}
    data = {
        "farmer_reported_label": "Leaf Rust",
        "district": "Mandya",
        "mulberry_variety": "V1",
        "weather_condition": "Sunny, 26C",
        "image_source": "Farmer Mobile Camera",
        "consent_given": "true"
    }

    response = client.post("/api/v1/farmer/collect-sample", files=files, data=data)
    assert response.status_code == 200
    res = response.json()

    assert res["success"] is True
    assert res["sample_id"].startswith("SMPL_")
    rec = res["record"]
    assert rec["district"] == "Mandya"
    assert rec["mulberry_variety"] == "V1"
    assert rec["farmer_reported_label"] == "Leaf Rust"
    assert rec["expert_verification_status"] == "pending_review"

def test_expert_verification_workflow():
    # 1. Submit sample with Tukra-associated symptoms
    img_bytes = create_sample_leaf_bytes(color=(30, 120, 35))
    files = {"file": ("tukra_leaf.jpg", img_bytes, "image/jpeg")}
    data = {
        "farmer_reported_label": "Tukra-associated symptoms",
        "district": "Ramanagara",
        "mulberry_variety": "Kanva-2",
        "weather_condition": "Humid",
        "image_source": "Extension Survey",
        "consent_given": "true"
    }

    sub_res = client.post("/api/v1/farmer/collect-sample", files=files, data=data)
    assert sub_res.status_code == 200
    sample_id = sub_res.json()["sample_id"]

    # 2. Expert reviews sample
    verify_payload = {
        "sample_id": sample_id,
        "expert_id": "SEO_RAMANAGARA_04",
        "verified_label": "Tukra-associated symptoms",
        "expert_notes": "Confirmed curling of apical leaves and flattening of petiole characteristic of Maconellicoccus hirsutus mealybug infestation.",
        "status": "verified_by_expert"
    }

    ver_res = client.post("/api/v1/expert/verify-sample", json=verify_payload)
    assert ver_res.status_code == 200
    res_data = ver_res.json()

    assert res_data["success"] is True
    assert res_data["updated_record"]["expert_verification_status"] == "verified_by_expert"
    assert res_data["updated_record"]["verified_label"] == "Tukra-associated symptoms"
    assert res_data["updated_record"]["expert_id"] == "SEO_RAMANAGARA_04"

def test_list_samples_filter():
    response = client.get("/api/v1/expert/samples")
    assert response.status_code == 200
    samples = response.json()
    assert isinstance(samples, list)
    assert len(samples) >= 1
```

### `backend/tests/test_health.py`

```python
"""
Test health endpoint and service statuses.
"""
from fastapi.testclient import TestClient
import pytest
import sys
from pathlib import Path

# Add backend directory to sys.path
backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["application"] == "SILKMITRA AI"
    assert "leaf_image_analysis" in data["services"]
    assert "climate_service" in data["services"]
    assert "yield_ml_model" in data["services"]
    assert "rearing_recommendations" in data["services"]
```

### `backend/tests/test_image_upload.py`

```python
"""
Test image upload, validation, corrupt image handling, and feature extraction.
"""
import io
import sys
from pathlib import Path
from PIL import Image
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app
from app.config import settings

client = TestClient(app)

def create_test_image(color=(34, 139, 34), size=(120, 120), format="JPEG") -> bytes:
    """Helper to generate in-memory valid image bytes."""
    buf = io.BytesIO()
    img = Image.new("RGB", size, color=color)
    img.save(buf, format=format)
    return buf.getvalue()

def test_valid_leaf_image_upload():
    img_bytes = create_test_image(color=(40, 160, 50), size=(100, 100), format="JPEG")
    files = {"file": ("mulberry_leaf.jpg", img_bytes, "image/jpeg")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 200
    data = response.json()
    
    assert data["success"] is True
    assert data["validation"]["is_valid"] is True
    assert data["validation"]["width"] == 100
    assert data["validation"]["height"] == 100
    assert "mean_rgb" in data["color_statistics"]
    assert "excess_green_index" in data["vegetation_indices"]
    assert "MODE" in data["analysis_mode"]
    assert "disease_diagnosis" in data
    if data["disease_diagnosis"]:
        assert "predicted_class" in data["disease_diagnosis"]
        assert "confidence_score" in data["disease_diagnosis"]
    assert len(data["dominant_colors"]) > 0

def test_disease_detection_endpoint():
    img_bytes = create_test_image(color=(35, 175, 45), size=(120, 120), format="JPEG")
    files = {"file": ("leaf.jpg", img_bytes, "image/jpeg")}
    response = client.post("/api/v1/disease-detection", files=files)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "disease_diagnosis" in data
    assert data["disease_diagnosis"] is not None
    assert data["disease_diagnosis"]["predicted_class"] in ["Healthy", "Leaf Rust", "Leaf Spot", "Uncertain / Inconclusive"]
    assert "known_limitations" in data["disease_diagnosis"]
    assert len(data["disease_diagnosis"]["known_limitations"]) > 0

def test_yolo_detection_in_leaf_analysis():
    img_bytes = create_test_image(color=(35, 175, 45), size=(120, 120), format="JPEG")
    files = {"file": ("leaf.jpg", img_bytes, "image/jpeg")}
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 200
    data = response.json()
    assert "yolo_detection" in data
    if data.get("yolo_detection"):
        assert "model_available" in data["yolo_detection"]
        assert "box_count" in data["yolo_detection"]

def test_png_image_upload():
    img_bytes = create_test_image(color=(50, 180, 70), size=(80, 80), format="PNG")
    files = {"file": ("mulberry_leaf.png", img_bytes, "image/png")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 200
    data = response.json()
    assert data["validation"]["format"] == "PNG"

def test_unsupported_file_format():
    fake_txt = b"This is a text document, not a mulberry leaf photo."
    files = {"file": ("document.txt", fake_txt, "text/plain")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code in [400, 415]

def test_corrupt_image_bytes():
    corrupt_bytes = b"\xFF\xD8\xFF\xE0" + b"\x00" * 200  # Partial JPEG header followed by junk
    files = {"file": ("corrupt.jpg", corrupt_bytes, "image/jpeg")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 400
    assert "corrupted" in response.json().get("detail", "").lower() or "invalid" in response.json().get("detail", "").lower()

def test_oversized_image():
    # 5.2 MB payload
    large_payload = b"\x00" * (settings.max_upload_size_bytes + 2048)
    files = {"file": ("too_large.jpg", large_payload, "image/jpeg")}
    
    response = client.post("/api/v1/leaf-analysis", files=files)
    assert response.status_code == 413


def test_yolo_no_general_crop_label_leakage():
    """Verify YOLO Stage-1 proposals never expose non-mulberry crop disease names."""
    from PIL import ImageDraw
    img = Image.new("RGB", (320, 320), color=(45, 130, 50))
    draw = ImageDraw.Draw(img)
    for x in range(40, 260, 45):
        draw.ellipse((x, x, x + 28, x + 28), fill=(150, 95, 35))
    buf = io.BytesIO()
    img.save(buf, format="JPEG")
    response = client.post("/api/v1/leaf-analysis", files={"file": ("spotted.jpg", buf.getvalue(), "image/jpeg")})
    assert response.status_code == 200
    yolo = response.json().get("yolo_detection")
    if yolo and yolo.get("box_count", 0) > 0:
        forbidden = ("apple", "tomato", "corn", "squash", "potato", "grape", "bell_pepper")
        dom = (yolo.get("dominant_lesion") or "").lower()
        assert not any(tok in dom for tok in forbidden), f"Forbidden crop label leaked: {dom}"
        for b in yolo.get("detected_boxes", []):
            cname = (b.get("class_name") or "").lower()
            assert not any(tok in cname for tok in forbidden), f"Forbidden box label leaked: {cname}"


def test_disease_advisories_separate_fungicide_waiting_periods():
    """Verify Carbendazim (5-7d) and Mancozeb (10d) waiting periods are cleanly separated."""
    import json
    from app.services.assistant_service import answer_farmer_question
    meta_path = Path(__file__).resolve().parent.parent / "app" / "ml" / "disease_svm_meta.json"
    with open(meta_path, "r", encoding="utf-8") as f:
        meta = json.load(f)
    rust_action = meta["advisories"]["Leaf Rust"]["action"].lower()
    assert "5-7 days" in rust_action
    assert "10 days" in rust_action

    reply = answer_farmer_question("leaf rust treatment", language="en")
    joined_steps = " ".join(reply.practical_steps).lower()
    assert "5-7 days" in joined_steps
    assert "10 days" in joined_steps
```

### `backend/tests/test_knowledge_and_history.py`

```python
"""
Unit tests for Sericulture Knowledge Base and Anonymous Farmer History Services.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)

def test_get_all_knowledge_topics():
    response = client.get("/api/v1/knowledge")
    assert response.status_code == 200
    data = response.json()
    assert "total_topics" in data
    assert data["total_topics"] >= 6
    assert len(data["topics"]) >= 6
    
    first = data["topics"][0]
    assert "topic_id" in first
    assert "scientific_rationale" in first
    assert "official_sources" in first

def test_query_knowledge_by_category():
    response = client.get("/api/v1/knowledge?category=Pathology")
    assert response.status_code == 200
    data = response.json()
    assert data["total_topics"] >= 2
    for item in data["topics"]:
        assert "Pathology" in item["category"]

def test_query_knowledge_by_search():
    response = client.get("/api/v1/knowledge?search=mealybug")
    assert response.status_code == 200
    data = response.json()
    assert data["total_topics"] >= 1
    assert any("Tukra" in t["title"] or "mealybug" in t["summary"].lower() for t in data["topics"])

def test_get_single_topic():
    response = client.get("/api/v1/knowledge/pathology_leaf_rust")
    assert response.status_code == 200
    data = response.json()
    assert data["topic_id"] == "pathology_leaf_rust"
    assert "Cerotelium fici" in data["title"]
    assert len(data["official_sources"]) > 0

def test_get_nonexistent_topic():
    response = client.get("/api/v1/knowledge/nonexistent_topic_999")
    assert response.status_code == 404

def test_anonymous_farmer_history():
    # Save a test session
    payload = {
        "session_type": "rearing_recommendation",
        "inputs_summary_json": '{"leaf_kg": 1150, "breed": "Crossbreed"}',
        "outcome_summary_json": '{"recommended_dfls": 100, "larvae": 45000}',
        "notes": "Automated pytest verification"
    }
    post_res = client.post("/api/v1/farmer/history", data=payload)
    assert post_res.status_code == 200
    record = post_res.json()
    assert "session_id" in record
    assert record["session_type"] == "rearing_recommendation"
    
    # Retrieve history
    get_res = client.get("/api/v1/farmer/history?limit=10")
    assert get_res.status_code == 200
    history_data = get_res.json()
    assert history_data["total_records"] > 0
    assert any(s["session_id"] == record["session_id"] for s in history_data["sessions"])
```

### `backend/tests/test_rate_limiting.py`

```python
"""
Tests for Endpoint-Scoped Rate Limiting Middleware & Anti-Starvation Behavior.
Verifies:
  - Separate buckets isolate predictions, recommendations, assistant, climate, and dashboard sync
  - Legitimate requests are not blocked when another category runs background sync
  - Genuine excessive requests return HTTP 429 with Retry-After and JSON metadata
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

import app.main as main_mod
from app.main import app, InMemoryRateLimiter, resolve_rate_limit_scope

client = TestClient(app)


def test_scope_resolution():
    assert resolve_rate_limit_scope("/api/v1/rearing-capacity") == "rearing_capacity"
    assert resolve_rate_limit_scope("/api/v1/yield-prediction") == "rearing_capacity"
    assert resolve_rate_limit_scope("/api/v1/recommendations") == "recommendations"
    assert resolve_rate_limit_scope("/api/v1/assistant/chat") == "assistant"
    assert resolve_rate_limit_scope("/api/v1/leaf-analysis") == "leaf_analysis"
    assert resolve_rate_limit_scope("/api/v1/climate") == "climate"
    assert resolve_rate_limit_scope("/api/v1/decision-support") == "dashboard_sync"
    assert resolve_rate_limit_scope("/api/v1/farmer/history") == "dashboard_sync"


def test_isolated_buckets_do_not_starve_other_endpoints():
    limiter = InMemoryRateLimiter(
        scope_limits={"dashboard_sync": 3, "recommendations": 3},
        default_rpm=3,
    )
    ip = "192.0.2.10"
    for _ in range(3):
        allowed, _, _, _ = limiter.check(ip, "dashboard_sync")
        assert allowed is True

    # 4th call to dashboard_sync is blocked
    allowed, limit, remaining, retry_after = limiter.check(ip, "dashboard_sync")
    assert allowed is False
    assert limit == 3
    assert remaining == 0
    assert 1 <= retry_after <= 60

    # recommendations bucket for the same IP remains unaffected
    allowed_rec, _, rem_rec, _ = limiter.check(ip, "recommendations")
    assert allowed_rec is True
    assert rem_rec == 2


def test_middleware_returns_rate_headers_and_429_retry_after(monkeypatch):
    tight_limiter = InMemoryRateLimiter(
        scope_limits={"recommendations": 2, "rearing_capacity": 5},
        default_rpm=5,
    )
    monkeypatch.setattr(main_mod, "rate_limiter", tight_limiter)

    payload = {
        "mulberry_leaf_quantity_kg": 1150.0,
        "rearing_space_sqft": 450.0,
        "target_breed": "Crossbreed (PM x CSR2)",
    }

    r1 = client.post("/api/v1/recommendations", json=payload)
    assert r1.status_code == 200
    assert r1.headers.get("X-RateLimit-Scope") == "recommendations"
    assert r1.headers.get("X-RateLimit-Limit") == "2"
    assert r1.headers.get("X-RateLimit-Remaining") == "1"

    r2 = client.post("/api/v1/recommendations", json=payload)
    assert r2.status_code == 200
    assert r2.headers.get("X-RateLimit-Remaining") == "0"

    # 3rd excessive request hits 429 cleanly with Retry-After metadata
    r3 = client.post("/api/v1/recommendations", json=payload)
    assert r3.status_code == 429
    body = r3.json()
    assert body["error"] is True
    assert body["limit_scope"] == "recommendations"
    assert body["retry_after_seconds"] >= 1
    assert "Retry-After" in r3.headers

    # Independent scope still works normally
    r_cap = client.post(
        "/api/v1/rearing-capacity",
        json={"mulberry_leaf_quantity_kg": 1150.0, "rearing_space_sqft": 450.0},
    )
    assert r_cap.status_code == 200
    assert r_cap.headers.get("X-RateLimit-Scope") == "rearing_capacity"
```

### `backend/tests/test_rearing_capacity.py`

```python
"""
Tests for Centralized User-Defined Silkworm Rearing Capacity Formula:
  Maximum Worms (1 Cycle) = floor(min((Leaf_kg / 1100) * 50000, (Area_sqft / 400) * 50000))

Covers mandatory Test Cases A–F, endpoint parity (/rearing-capacity, /yield-prediction, /recommendations),
breed-independence behavior, input validation bounds, and farmer history preservation.
"""
import sys
from pathlib import Path
import pytest
from pydantic import ValidationError
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app
from app.schemas import RearingCapacityRequest
from app.services.rearing_capacity import compute_user_defined_capacity, predict_rearing_capacity
from app.services.farmer_history_service import save_session, compare_sessions

client = TestClient(app)


@pytest.mark.parametrize(
    "case_name,leaf_kg,shed_sqft,expected_count,expected_leaf_cap,expected_space_cap",
    [
        ("Test A", 1100.0, 400.0, 50000, 50000, 50000),
        ("Test B", 2200.0, 400.0, 50000, 100000, 50000),
        ("Test C", 1100.0, 800.0, 50000, 50000, 100000),
        ("Test D", 550.0, 400.0, 25000, 25000, 50000),
        ("Test E", 1150.0, 450.0, 52272, 52272, 56250),
        ("Test F", 20000.0, 400.0, 50000, 909090, 50000),
    ],
)
def test_user_defined_formula_cases_a_through_f(
    case_name, leaf_kg, shed_sqft, expected_count, expected_leaf_cap, expected_space_cap
):
    res = compute_user_defined_capacity(leaf_kg, shed_sqft, "Crossbreed (PM x CSR2)")
    assert res["recommended_silkworm_count"] == expected_count, f"{case_name} failed"
    assert res["leaf_limited_capacity"] == expected_leaf_cap
    assert res["space_limited_capacity"] == expected_space_cap
    assert res["recommended_silkworm_count"] <= res["leaf_limited_capacity"]
    assert res["recommended_silkworm_count"] <= res["space_limited_capacity"]


def test_http_endpoints_parity_for_test_a_e_f():
    for leaf_kg, shed_sqft, expected in [
        (1100.0, 400.0, 50000),
        (1150.0, 450.0, 52272),
        (20000.0, 400.0, 50000),
    ]:
        r_cap = client.post(
            "/api/v1/rearing-capacity",
            json={"mulberry_leaf_quantity_kg": leaf_kg, "rearing_space_sqft": shed_sqft, "silkworm_breed": "Crossbreed (PM x CSR2)"},
        )
        assert r_cap.status_code == 200
        d_cap = r_cap.json()
        assert isinstance(d_cap["recommended_silkworm_count"], int)
        assert d_cap["recommended_silkworm_count"] == expected
        assert d_cap["is_ml_trained"] is False
        assert d_cap["is_scientifically_validated"] is False
        assert d_cap["calculation_metadata"]["is_ml_trained"] is False
        assert d_cap["calculation_metadata"]["is_scientifically_validated"] is False

        r_rec = client.post(
            "/api/v1/recommendations",
            json={"mulberry_leaf_quantity_kg": leaf_kg, "rearing_space_sqft": shed_sqft, "target_breed": "Crossbreed (PM x CSR2)"},
        )
        assert r_rec.status_code == 200
        d_rec = r_rec.json()
        assert d_rec["recommended_silkworm_count"] == expected
        assert d_rec["is_ml_trained"] is False
        assert d_rec["is_scientifically_validated"] is False
        assert d_rec["leaf_limited_capacity"] == d_cap["leaf_limited_capacity"]
        assert d_rec["space_limited_capacity"] == d_cap["space_limited_capacity"]
        assert d_rec["leaf_norm_per_dfl_kg"] is None
        assert d_rec["space_norm_per_dfl_sqft"] is None


def test_breed_context_does_not_modify_formula():
    counts = []
    for breed in ["Crossbreed (PM x CSR2)", "Bivoltine (FC1 x FC2)", "Bivoltine Double Hybrid (CSR2 x CSR4)"]:
        req = RearingCapacityRequest(
            mulberry_leaf_quantity_kg=1150.0,
            rearing_space_sqft=450.0,
            silkworm_breed=breed,
        )
        res = predict_rearing_capacity(req)
        counts.append(res.recommended_silkworm_count)
        assert res.breed_used == breed
        assert any("does not change" in line.lower() for line in res.calculation_explanation)
    assert counts == [52272, 52272, 52272]


def test_invalid_inputs_http_and_schema_validation():
    assert client.post("/api/v1/rearing-capacity", json={"mulberry_leaf_quantity_kg": -10, "rearing_space_sqft": 400}).status_code == 422
    assert client.post("/api/v1/rearing-capacity", json={"mulberry_leaf_quantity_kg": 1100}).status_code == 422

    for bad in [
        {"mulberry_leaf_quantity_kg": 0, "rearing_space_sqft": 400},
        {"mulberry_leaf_quantity_kg": -50, "rearing_space_sqft": 400},
        {"mulberry_leaf_quantity_kg": 1100, "rearing_space_sqft": 0},
        {"mulberry_leaf_quantity_kg": 1100, "rearing_space_sqft": -10},
        {"mulberry_leaf_quantity_kg": 250000, "rearing_space_sqft": 400},
        {"mulberry_leaf_quantity_kg": 1100, "rearing_space_sqft": 250000},
        {"rearing_space_sqft": 400},
    ]:
        with pytest.raises(ValidationError):
            RearingCapacityRequest(**bad)


def test_history_preserves_legacy_yield_separately():
    legacy = save_session(
        session_type="yield_estimate",
        inputs_summary={"leaf_quantity_kg": 1100, "rearing_space_sqft": 400},
        outcome_summary={"cocoon_yield_kg": 72.5},
        notes="Legacy test record",
    )
    new_cap = save_session(
        session_type="rearing_capacity",
        inputs_summary={"leaf_quantity_kg": 1100, "rearing_space_sqft": 400, "silkworm_breed": "Crossbreed (PM x CSR2)"},
        outcome_summary={"recommended_silkworms_count": 50000, "limiting_resource": "Balanced (Leaf & Shed Area Aligned)"},
        notes="New formula record",
    )
    comp = compare_sessions(legacy.session_id, new_cap.session_id)
    assert comp is not None
    assert comp.differences["yield_comparison"]["estimated_cocoon_kg"]["s1"] == 72.5
    assert comp.differences["rearing_capacity_prediction_comparison"]["recommended_silkworms_count"]["s1"] is None
    assert comp.differences["rearing_capacity_prediction_comparison"]["recommended_silkworms_count"]["s2"] == 50000
```

### `backend/tests/test_recommendations.py`

```python
"""
Tests verifying /api/v1/recommendations delegates capacity calculation cleanly
to the centralized user-defined formula while preserving missing-input and climate advisories.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)


def test_recommendation_missing_leaf_quantity():
    response = client.post("/api/v1/recommendations", json={"rearing_space_sqft": 400.0})
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is False
    assert data["recommended_silkworm_count"] is None
    assert len(data["missing_information"]) > 0
    assert "leaf" in data["missing_information"][0].lower()


def test_recommendation_leaf_limited():
    payload = {
        "mulberry_leaf_quantity_kg": 550.0,   # (550 / 1100) * 50000 = 25,000
        "rearing_space_sqft": 400.0,          # (400 / 400) * 50000 = 50,000
        "temperature_c": 25.0,
        "humidity_pct": 75.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["recommended_silkworm_count"] == 25000
    assert data["leaf_limited_capacity"] == 25000
    assert data["space_limited_capacity"] == 50000
    assert "Leaf" in data["limiting_factor"]
    assert len(data["calculation_explanation"]) >= 3


def test_recommendation_space_limited():
    payload = {
        "mulberry_leaf_quantity_kg": 2200.0,  # 100,000
        "rearing_space_sqft": 400.0,          # 50,000
        "temperature_c": 25.0,
        "humidity_pct": 75.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["recommended_silkworm_count"] == 50000
    assert data["leaf_limited_capacity"] == 100000
    assert data["space_limited_capacity"] == 50000
    assert "Area" in data["limiting_factor"] or "Space" in data["limiting_factor"]


def test_recommendation_high_temperature_advisory_preserves_formula():
    payload = {
        "mulberry_leaf_quantity_kg": 1100.0,
        "rearing_space_sqft": 400.0,
        "temperature_c": 32.5,
        "humidity_pct": 70.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    # Formula must NOT be silently altered by temperature multipliers
    assert data["recommended_silkworm_count"] == 50000
    assert "Thermal stress" in data["climate_advisory"] or "temperature" in data["climate_advisory"].lower()
```

### `backend/tests/test_yield_prediction.py`

```python
"""
Tests verifying backward-compatible /api/v1/yield-prediction route delegates
cleanly to the centralized user-defined silkworm rearing capacity formula.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)


def test_valid_rearing_capacity_via_legacy_route():
    payload = {
        "mulberry_leaf_quantity_kg": 1000.0,
        "rearing_space_sqft": 450.0,
        "silkworm_breed": "Crossbreed (PM x CSR2)"
    }

    response = client.post("/api/v1/yield-prediction", json=payload)
    assert response.status_code == 200
    data = response.json()

    assert data["success"] is True
    # floor(min((1000 / 1100) * 50000, (450 / 400) * 50000)) = floor(45454.545...) = 45454
    assert data["recommended_silkworm_count"] == 45454
    assert data["leaf_limited_capacity"] == 45454
    assert data["space_limited_capacity"] == 56250
    assert data["limiting_factor"] == "Mulberry Leaf Harvest"
    assert data["calculation_metadata"]["is_ml_trained"] is False


def test_missing_space_rejected_no_silent_inference():
    response = client.post("/api/v1/yield-prediction", json={"mulberry_leaf_quantity_kg": 1100.0})
    assert response.status_code == 422


def test_invalid_negative_leaf_quantity():
    response = client.post("/api/v1/yield-prediction", json={"mulberry_leaf_quantity_kg": -50.0, "rearing_space_sqft": 400.0})
    assert response.status_code == 422
```

