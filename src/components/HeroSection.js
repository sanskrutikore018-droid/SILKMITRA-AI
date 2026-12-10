'use client';
import { useState, useEffect, useRef } from 'react';
import FloatingLeaves from './FloatingLeaves';

export default function HeroSection({ t, backendStatus }) {
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Subtle natural 3D mouse parallax
  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="living-hero-container"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        color: '#FAF8F0',
        backgroundColor: '#07170E'
      }}
    >
      {/* 1. Cinematic Mulberry Garden Backdrop from Reference Image */}
      <div
        className="hero-cinematic-bg"
        style={{
          position: 'absolute',
          top: '-3%',
          left: '-3%',
          width: '106%',
          height: '106%',
          backgroundImage: 'url(/images/mulberry-garden-hero.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          backgroundRepeat: 'no-repeat',
          transform: `scale(1.03) translate(${mousePos.x * -0.4}px, ${mousePos.y * -0.4}px)`,
          transition: 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 1
        }}
      />

      {/* 2. Soft Velvet Left-Side Vignette — Keeps silkworm & leaf bright while text is ultra-crisp */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 16% 50%, rgba(7, 23, 14, 0.94) 0%, rgba(7, 23, 14, 0.82) 34%, rgba(7, 23, 14, 0.2) 64%, transparent 84%),
            linear-gradient(90deg, rgba(7, 23, 14, 0.92) 0%, rgba(7, 23, 14, 0.78) 32%, rgba(7, 23, 14, 0.05) 62%, rgba(7, 23, 14, 0.35) 100%),
            linear-gradient(180deg, rgba(7, 23, 14, 0.6) 0%, transparent 20%, transparent 80%, rgba(7, 23, 14, 0.88) 100%)
          `,
          zIndex: 2,
          pointerEvents: 'none'
        }}
      />

      {/* 3. Volumetric Sunbeams Streaming from Upper Right Canopy */}
      <div
        aria-hidden="true"
        className="sunbeams-cinematic-overlay"
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '85%',
          height: '110%',
          pointerEvents: 'none',
          zIndex: 3,
          background: 'radial-gradient(ellipse at 80% 12%, rgba(255, 245, 195, 0.28) 0%, rgba(255, 230, 150, 0.12) 35%, transparent 70%)',
          mixBlendMode: 'screen',
          animation: 'sunbeamBreathing 8s ease-in-out infinite alternate'
        }}
      />

      {/* 4. Ambient Golden Sun Motes and Dewdrops in Sunbeams */}
      <FloatingLeaves />

      {/* 5. Interactive Silkworm Hotspots on the realistic foreground leaf */}
      <div className="silkworm-hotspots-layer" style={{ position: 'absolute', inset: 0, zIndex: 12, pointerEvents: 'none' }}>
        {/* Hotspot 1: Upper caterpillar */}
        <div
          className="hotspot-anchor"
          onMouseEnter={() => setActiveHotspot(1)}
          onMouseLeave={() => setActiveHotspot(null)}
          style={{
            position: 'absolute',
            top: '58%',
            left: '55%',
            width: '42px',
            height: '42px',
            pointerEvents: 'auto',
            cursor: 'pointer'
          }}
        >
          <span className="hotspot-pulse-ring" />
          {activeHotspot === 1 && (
            <div className="hotspot-tooltip">
              <span className="tooltip-dot" />
              <strong>{t.hero?.bombyxInstar || "Bombyx mori (5th Instar)"}</strong> — {t.hero?.silkwormTooltip || "Feeding on Fresh Mulberry Leaf"}
            </div>
          )}
        </div>

        {/* Hotspot 2: Mid-lower caterpillar */}
        <div
          className="hotspot-anchor"
          onMouseEnter={() => setActiveHotspot(2)}
          onMouseLeave={() => setActiveHotspot(null)}
          style={{
            position: 'absolute',
            top: '73%',
            left: '67%',
            width: '38px',
            height: '38px',
            pointerEvents: 'auto',
            cursor: 'pointer'
          }}
        >
          <span className="hotspot-pulse-ring" />
          {activeHotspot === 2 && (
            <div className="hotspot-tooltip">
              <span className="tooltip-dot" />
              <strong>{t.hero?.habitat || "Silkworm Habitat"}</strong> — {t.leafSection?.chlorophyllSpectrum || "High Chlorophyll (ExG) Diet"}
            </div>
          )}
        </div>

        {/* Hotspot 3: Bottom caterpillar */}
        <div
          className="hotspot-anchor"
          onMouseEnter={() => setActiveHotspot(3)}
          onMouseLeave={() => setActiveHotspot(null)}
          style={{
            position: 'absolute',
            top: '86%',
            left: '65%',
            width: '38px',
            height: '38px',
            pointerEvents: 'auto',
            cursor: 'pointer'
          }}
        >
          <span className="hotspot-pulse-ring" />
          {activeHotspot === 3 && (
            <div className="hotspot-tooltip">
              <span className="tooltip-dot" />
              <strong>{t.hero?.foraging || "Active Foraging"}</strong> — {t.yieldSection?.heading || "Healthy Cocoon Preparation"}
            </div>
          )}
        </div>
      </div>

      {/* 6. Interactive Scanner Beam & HUD on the Smartphone (Right Side) */}
      <a
        href="#leaf-analysis"
        className="phone-scanner-interact-zone"
        title={t.hero?.tapToLaunch || "Tap to Launch Mulberry Leaf Analysis"}
        style={{
          position: 'absolute',
          top: '25%',
          right: '6%',
          width: '21%',
          height: '62%',
          zIndex: 15,
          cursor: 'pointer',
          borderRadius: '38px',
          overflow: 'hidden',
          textDecoration: 'none'
        }}
      >
        {/* Glowing Scanning Laser Line */}
        <div className="phone-scan-laser" />

        {/* Live Computer Vision HUD Telemetry Overlay on Phone Screen */}
        <div
          className="phone-cv-telemetry-hud"
          style={{
            position: 'absolute',
            top: '16%',
            left: '9%',
            right: '9%',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            pointerEvents: 'none'
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              padding: '3px 9px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(7, 27, 18, 0.88)',
              border: '1px solid rgba(139, 195, 74, 0.55)',
              color: '#8BC34A',
              fontSize: '0.62rem',
              fontWeight: 800,
              letterSpacing: '0.05em',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}
          >
            {t.hero?.liveCvScanner || "● LIVE CV SCANNER"}
          </div>

          <div
            style={{
              padding: '4px 8px',
              borderRadius: '6px',
              backgroundColor: 'rgba(7, 27, 18, 0.78)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#F4F4E9',
              fontSize: '0.66rem',
              fontFamily: 'monospace',
              backdropFilter: 'blur(8px)'
            }}
          >
            {t.hero?.exgIndex || "ExG Index:"} <span style={{ color: '#8BC34A', fontWeight: 700 }}>+1.014</span>
          </div>
        </div>

        {/* Scan label pill appearing on hover */}
        <div className="phone-scan-hover-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2.5">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
          <span>{t.hero?.tapToLaunch || "Tap to Launch Leaf Analysis Studio"}</span>
        </div>
      </a>

      {/* 7. Foreground Content Pane (Left Side) */}
      <div className="container hero-content-pane" style={{ position: 'relative', zIndex: 10, width: '100%', paddingTop: 'clamp(70px, 11vh, 90px)' }}>
        <div style={{ maxWidth: '580px' }}>
          {/* Delicate Botanical Motif: — • 🌿 with smooth entrance animation */}
          <div
            className="hero-motif-entrance"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '24px',
              color: '#96BA7E'
            }}
          >
            <span
              style={{
                width: '54px',
                height: '1.5px',
                backgroundColor: 'rgba(150, 186, 126, 0.7)'
              }}
            />
            {/* 2-leaf botanical icon matching reference */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="#96BA7E" stroke="none" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          </div>

          {/* Main Headline: Editorial Serif Typography with staggered reveal */}
          <h1
            className="hero-headline-entrance"
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: 'clamp(2.1rem, 5.8vw, 4.8rem)',
              lineHeight: 1.08,
              fontWeight: 600,
              color: '#F7F5EE',
              letterSpacing: '-0.02em',
              marginBottom: '22px',
              textShadow: '0 4px 30px rgba(0, 0, 0, 0.9)'
            }}
          >
            {t.hero?.titlePart1 || t.hero?.title || "Where Every Leaf"} <br />
            <span
              style={{
                color: '#96BA7E',
                fontStyle: 'normal',
                textShadow: '0 2px 24px rgba(150, 186, 126, 0.45)'
              }}
            >
              {t.hero?.titleHighlight || "Tells a Story"}
            </span>
          </h1>

          {/* Supporting Subtitle with exact requested copy and staggered reveal */}
          <p
            className="hero-subtitle-entrance"
            style={{
              fontSize: 'clamp(1rem, 1.55vw, 1.15rem)',
              color: '#D5E4D2',
              lineHeight: 1.65,
              marginBottom: '38px',
              maxWidth: '520px',
              textShadow: '0 2px 12px rgba(0,0,0,0.8)'
            }}
          >
            {t.hero?.supportingText || "Intelligent insights for healthier mulberry, smarter silkworm rearing, and better-informed sericulture decisions."}
          </p>

          {/* Two Balanced Action Buttons: Primary + Secondary */}
          <div
            className="hero-actions-entrance"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap'
            }}
          >
            {/* Primary Pill Button: Explore SILKMITRA */}
            <a
              href="#our-story"
              className="hero-primary-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 28px',
                borderRadius: '9999px',
                background: 'rgba(18, 48, 28, 0.88)',
                border: '1.5px solid rgba(139, 195, 74, 0.75)',
                color: '#FFFFFF',
                fontSize: '0.96rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
                textDecoration: 'none',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: '0 0 28px rgba(139, 195, 74, 0.35), 0 8px 25px rgba(0,0,0,0.5)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="#8BC34A" stroke="none" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
              <span>{t.hero?.primaryButton || "Explore SILKMITRA"}</span>
              <span className="btn-arrow" style={{ fontSize: '1.15rem', transition: 'transform 0.25s ease' }}>→</span>
            </a>

            {/* Secondary Pill Button: Analyze a Leaf */}
            <a
              href="#leaf-analysis"
              className="hero-secondary-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '9px',
                padding: '14px 26px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1.5px solid rgba(164, 212, 154, 0.38)',
                color: '#FAF8F0',
                fontSize: '0.96rem',
                fontWeight: 600,
                letterSpacing: '0.01em',
                textDecoration: 'none',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2.2">
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
              <span>{t.hero?.secondaryButton || "Analyze a Leaf"}</span>
              <span className="btn-arrow" style={{ fontSize: '1.15rem', transition: 'transform 0.25s ease' }}>→</span>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Staggered entrance animations */
        .hero-motif-entrance {
          animation: heroFadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.05s forwards;
        }

        .hero-headline-entrance {
          animation: heroFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;
        }

        .hero-subtitle-entrance {
          animation: heroFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
        }

        .hero-actions-entrance {
          animation: heroFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
        }

        @keyframes heroFadeUp {
          from {
            opacity: 0.15;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Primary Button Hover */
        .hero-primary-btn:hover {
          transform: translateY(-2px);
          background: rgba(23, 77, 53, 0.95) !important;
          border-color: rgba(164, 212, 154, 0.95) !important;
          box-shadow: 0 0 38px rgba(139, 195, 74, 0.65), 0 12px 30px rgba(0,0,0,0.6) !important;
        }

        .hero-primary-btn:hover .btn-arrow {
          transform: translateX(4px);
        }

        /* Secondary Button Hover */
        .hero-secondary-btn:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.14) !important;
          border-color: rgba(164, 212, 154, 0.75) !important;
          color: #FFFFFF !important;
          box-shadow: 0 8px 25px rgba(0,0,0,0.4) !important;
        }

        .hero-secondary-btn:hover .btn-arrow {
          transform: translateX(4px);
        }

        /* Sunbeam breathing */
        @keyframes sunbeamBreathing {
          0% {
            opacity: 0.55;
            transform: scale(1);
          }
          100% {
            opacity: 0.85;
            transform: scale(1.03);
          }
        }

        /* Hotspot Pulse Rings */
        .hotspot-pulse-ring {
          position: absolute;
          inset: 8px;
          border-radius: 50%;
          background: rgba(139, 195, 74, 0.4);
          border: 1.5px solid #8BC34A;
          animation: pulseHotspot 2.2s infinite ease-in-out;
        }

        @keyframes pulseHotspot {
          0% {
            transform: scale(0.8);
            opacity: 0.9;
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }

        .hotspot-tooltip {
          position: absolute;
          bottom: 120%;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(10, 28, 18, 0.95);
          color: #FAF8F0;
          padding: 8px 14px;
          border-radius: 8px;
          border: 1.5px solid rgba(164, 212, 154, 0.45);
          font-size: 0.78rem;
          white-space: nowrap;
          backdrop-filter: blur(14px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          gap: 8px;
          pointer-events: none;
          animation: fadeInTooltip 0.2s ease-out;
          z-index: 50;
        }

        .tooltip-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #8BC34A;
          box-shadow: 0 0 6px #8BC34A;
        }

        @keyframes fadeInTooltip {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }

        /* Phone Screen Interactive Scan Line */
        .phone-scan-laser {
          position: absolute;
          left: 5%;
          right: 5%;
          height: 3px;
          background: linear-gradient(90deg, transparent, #8BC34A, #FFFFFF, #8BC34A, transparent);
          box-shadow: 0 0 14px #8BC34A;
          animation: phoneLaserScan 3.5s ease-in-out infinite alternate;
          pointer-events: none;
        }

        @keyframes phoneLaserScan {
          0% {
            top: 15%;
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
          100% {
            top: 75%;
            opacity: 0.3;
          }
        }

        .phone-scan-hover-pill {
          position: absolute;
          bottom: 18%;
          left: 50%;
          transform: translateX(-50%);
          padding: 6px 14px;
          border-radius: 9999px;
          background: rgba(10, 28, 18, 0.92);
          border: 1px solid rgba(139, 195, 74, 0.65);
          color: #FAF8F0;
          font-size: 0.72rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
          backdrop-filter: blur(10px);
          opacity: 0;
          transition: opacity 0.25s ease, transform 0.25s ease;
          pointer-events: none;
          white-space: nowrap;
        }

        .phone-scanner-interact-zone:hover .phone-scan-hover-pill {
          opacity: 1;
          transform: translateX(-50%) translateY(-4px);
        }

        @media (max-width: 990px) {
          .phone-scanner-interact-zone {
            display: none !important;
          }
          .silkworm-hotspots-layer {
            display: none !important;
          }
        }

        @media (max-width: 640px) {
          .hero-content-pane {
            padding-top: 75px !important;
          }
          .hero-cinematic-bg {
            background-position: 18% center !important;
          }
          .hero-headline-entrance {
            font-size: 2.15rem !important;
            line-height: 1.15 !important;
            margin-bottom: 14px !important;
          }
          .hero-subtitle-entrance {
            font-size: 0.94rem !important;
            line-height: 1.55 !important;
            margin-bottom: 24px !important;
          }
          .hero-actions-entrance {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 12px !important;
          }
          .hero-primary-btn,
          .hero-secondary-btn {
            width: 100% !important;
            justify-content: center !important;
            padding: 13px 20px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-cinematic-bg {
            transform: none !important;
          }
          .hero-motif-entrance,
          .hero-headline-entrance,
          .hero-subtitle-entrance,
          .hero-actions-entrance,
          .sunbeams-cinematic-overlay,
          .phone-scan-laser,
          .hotspot-pulse-ring {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
