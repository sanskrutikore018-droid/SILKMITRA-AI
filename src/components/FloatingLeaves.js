'use client';

/**
 * OrchardAtmosphere (FloatingParticles) Component
 * Renders luminous golden sun-dust motes and shimmering morning dewdrops
 * drifting gracefully through the sunbeams, exactly matching the cinematic reference.
 */
export default function FloatingLeaves() {
  const sunParticles = [
    { id: 1, x: 72, y: 20, size: 4.5, dur: 12, delay: 0, glow: 12 },
    { id: 2, x: 62, y: 35, size: 3.2, dur: 16, delay: 2, glow: 8 },
    { id: 3, x: 82, y: 14, size: 5.5, dur: 10, delay: 1, glow: 15 },
    { id: 4, x: 55, y: 52, size: 3.0, dur: 14, delay: 4, glow: 8 },
    { id: 5, x: 86, y: 28, size: 4.0, dur: 18, delay: 3, glow: 10 },
    { id: 6, x: 65, y: 64, size: 2.8, dur: 13, delay: 5, glow: 6 },
    { id: 7, x: 78, y: 44, size: 3.8, dur: 15, delay: 2.5, glow: 10 },
    { id: 8, x: 85, y: 72, size: 4.2, dur: 17, delay: 6, glow: 12 },
    { id: 9, x: 50, y: 28, size: 3.5, dur: 14, delay: 1.5, glow: 9 },
    { id: 10, x: 92, y: 48, size: 4.8, dur: 16, delay: 3.5, glow: 14 },
    { id: 11, x: 42, y: 45, size: 2.6, dur: 19, delay: 4.5, glow: 6 },
    { id: 12, x: 68, y: 82, size: 3.4, dur: 15, delay: 5.5, glow: 8 }
  ];

  return (
    <div
      className="floating-atmosphere-container"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 5
      }}
    >
      {/* Golden Sun Dust / Ambient Pollen Particles drifting through sunbeams */}
      {sunParticles.map((p) => (
        <div
          key={`sun-${p.id}`}
          className={`sun-mote sun-mote-${p.id}`}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            backgroundColor: '#FFF2B2',
            boxShadow: `0 0 ${p.glow}px rgba(247, 208, 112, 0.95), 0 0 ${p.glow * 2}px rgba(229, 184, 66, 0.6)`,
            opacity: 0.75,
            animation: `pollenFloat-${(p.id % 4) + 1} ${p.dur}s ease-in-out infinite alternate ${p.delay}s`,
            willChange: 'transform, opacity'
          }}
        />
      ))}

      <style jsx>{`
        @keyframes pollenFloat-1 {
          0% {
            transform: translate3d(0, 0, 0) scale(0.85);
            opacity: 0.35;
          }
          50% {
            opacity: 0.9;
            transform: translate3d(12px, -22px, 0) scale(1.15);
          }
          100% {
            transform: translate3d(24px, -45px, 0) scale(0.9);
            opacity: 0.3;
          }
        }
        @keyframes pollenFloat-2 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.4;
          }
          50% {
            opacity: 0.95;
            transform: translate3d(-14px, -28px, 0) scale(1.2);
          }
          100% {
            transform: translate3d(-25px, -55px, 0) scale(0.8);
            opacity: 0.25;
          }
        }
        @keyframes pollenFloat-3 {
          0% {
            transform: translate3d(0, 0, 0) scale(0.9);
            opacity: 0.5;
          }
          50% {
            opacity: 0.85;
            transform: translate3d(18px, -32px, 0) scale(1.1);
          }
          100% {
            transform: translate3d(32px, -60px, 0) scale(0.85);
            opacity: 0.2;
          }
        }
        @keyframes pollenFloat-4 {
          0% {
            transform: translate3d(0, 0, 0) scale(1.1);
            opacity: 0.3;
          }
          50% {
            opacity: 0.9;
            transform: translate3d(-10px, -20px, 0) scale(0.95);
          }
          100% {
            transform: translate3d(-20px, -40px, 0) scale(1.05);
            opacity: 0.35;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .sun-mote {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
