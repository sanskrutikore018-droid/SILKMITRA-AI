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

