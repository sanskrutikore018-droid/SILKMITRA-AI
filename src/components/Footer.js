'use client';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ t: propT }) {
  const { t: contextT } = useLanguage();
  const t = propT || contextT;
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';

  return (
    <footer
      id="footer-contact"
      style={{
        backgroundColor: '#05120B',
        color: '#FAF8F0',
        padding: '80px 0 35px 0',
        borderTop: '2px solid rgba(164, 212, 154, 0.25)',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '40px',
            marginBottom: '50px'
          }}
        >
          {/* Col 1: Brand & Overview */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #2F7651 0%, #174D35 100%)',
                  border: '1.5px solid rgba(164, 212, 154, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#8BC34A'
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: '#FAF8F0'
                }}
              >
                SILKMITRA <span style={{ color: '#8BC34A' }}>AI</span>
              </span>
            </div>

            <p
              style={{
                fontSize: '0.92rem',
                color: '#C7D9CD',
                lineHeight: 1.65,
                marginBottom: '20px'
              }}
            >
              {t?.footer?.aboutDesc || "An AI-assisted sericulture decision support platform bridging computer vision, machine learning benchmarks, and Central Silk Board agronomic principles."}
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(23, 77, 53, 0.45)',
                border: '1px solid rgba(164, 212, 154, 0.3)',
                fontSize: '0.78rem',
                color: '#A4D49A'
              }}
            >
              <span>{t?.footer?.builtForFarmers || "Built for Silk Farmers"}</span>
              <span>•</span>
              <span>{t?.footer?.csbFramework || "Central Silk Board Framework"}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4
              style={{
                fontSize: '1.1rem',
                color: '#FAF8F0',
                marginBottom: '18px',
                letterSpacing: '0.02em'
              }}
            >
              {t?.footer?.quickLinks || "Quick Navigation"}
            </h4>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
              <li>
                <a href={isHome ? '#home' : '/'} style={{ color: '#C7D9CD', transition: 'var(--transition)' }} onMouseOver={(e) => (e.currentTarget.style.color = '#8BC34A')} onMouseOut={(e) => (e.currentTarget.style.color = '#C7D9CD')}>
                  {t?.nav?.home || "Home"}
                </a>
              </li>
              <li>
                <a href={isHome ? '#our-story' : '/#our-story'} style={{ color: '#C7D9CD', transition: 'var(--transition)' }} onMouseOver={(e) => (e.currentTarget.style.color = '#8BC34A')} onMouseOut={(e) => (e.currentTarget.style.color = '#C7D9CD')}>
                  {t?.nav?.ourStory || t?.nav?.about || "Our Story"}
                </a>
              </li>
              <li>
                <a href={isHome ? '#leaf-analysis' : '/leaf-analysis'} style={{ color: '#C7D9CD', transition: 'var(--transition)' }} onMouseOver={(e) => (e.currentTarget.style.color = '#8BC34A')} onMouseOut={(e) => (e.currentTarget.style.color = '#C7D9CD')}>
                  {t?.nav?.leafAnalysis || "Leaf Analysis"}
                </a>
              </li>
              <li>
                <a href={isHome ? '#climate-analysis' : '/climate-analysis'} style={{ color: '#C7D9CD', transition: 'var(--transition)' }} onMouseOver={(e) => (e.currentTarget.style.color = '#8BC34A')} onMouseOut={(e) => (e.currentTarget.style.color = '#C7D9CD')}>
                  {t?.nav?.climate || t?.nav?.climateAnalysis || "Climate"}
                </a>
              </li>
              <li>
                <a href={isHome ? '#yield-prediction' : '/yield-prediction'} style={{ color: '#C7D9CD', transition: 'var(--transition)' }} onMouseOver={(e) => (e.currentTarget.style.color = '#8BC34A')} onMouseOut={(e) => (e.currentTarget.style.color = '#C7D9CD')}>
                  {t?.nav?.rearingCapacity || t?.nav?.yield || "Rearing Capacity"}
                </a>
              </li>
              <li>
                <a href={isHome ? '#how-it-works' : '/how-it-works'} style={{ color: '#C7D9CD', transition: 'var(--transition)' }} onMouseOver={(e) => (e.currentTarget.style.color = '#8BC34A')} onMouseOut={(e) => (e.currentTarget.style.color = '#C7D9CD')}>
                  {t?.nav?.howItWorks || "How It Works"}
                </a>
              </li>
              <li>
                <a href="#footer-contact" style={{ color: '#8BC34A', fontWeight: 600 }}>
                  {t?.footer?.contactExtension || "Contact & Extension"}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Technology Architecture */}
          <div>
            <h4
              style={{
                fontSize: '1.1rem',
                color: '#FAF8F0',
                marginBottom: '18px',
                letterSpacing: '0.02em'
              }}
            >
              {t?.footer?.techTitle || "Technology Architecture"}
            </h4>

            <p
              style={{
                fontSize: '0.88rem',
                color: '#C7D9CD',
                lineHeight: 1.6,
                marginBottom: '16px'
              }}
            >
              {t?.footer?.techDesc || "Powered by FastAPI, Scikit-learn, Next.js, and Open-Meteo meteorological API."}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span style={{ fontSize: '0.74rem', padding: '5px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#D4EDDA' }}>FastAPI Python (Port 8001)</span>
              <span style={{ fontSize: '0.74rem', padding: '5px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#D4EDDA' }}>Next.js 16</span>
              <span style={{ fontSize: '0.74rem', padding: '5px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#D4EDDA' }}>Scikit-Learn SVM &amp; YOLOv8</span>
              <span style={{ fontSize: '0.74rem', padding: '5px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#D4EDDA' }}>Pillow & NumPy CV</span>
              <span style={{ fontSize: '0.74rem', padding: '5px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#D4EDDA' }}>Open-Meteo API</span>
            </div>
          </div>

          {/* Col 4: Contact & Extension Support */}
          <div>
            <h4
              style={{
                fontSize: '1.1rem',
                color: '#FAF8F0',
                marginBottom: '18px',
                letterSpacing: '0.02em'
              }}
            >
              {t?.footer?.farmerSupport || "Farmer Support & Extension"}
            </h4>
            <p style={{ fontSize: '0.88rem', color: '#C7D9CD', lineHeight: 1.6, marginBottom: '14px' }}>
              {t?.footer?.supportQuestion || "Have questions regarding mulberry leaf discoloration or silkworm rearing batches?"}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.84rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#D4EDDA' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{t?.footer?.regionalHubs || "Ramanagara & Regional Sericulture Hubs"}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#D4EDDA' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:support@silkmitra.ai" style={{ color: '#8BC34A', textDecoration: 'none' }}>
                  support@silkmitra.ai
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#D4EDDA' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <a href={`${process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8001"}/docs`} target="_blank" rel="noreferrer" style={{ color: '#FAF8F0', textDecoration: 'underline' }}>
                  {t?.footer?.fastApiDocs || "FastAPI Interactive Documentation ↗"}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Educational Disclaimer Banner */}
        <div
          style={{
            padding: '18px 24px',
            backgroundColor: 'rgba(10, 28, 18, 0.7)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(164, 212, 154, 0.25)',
            marginBottom: '30px',
            fontSize: '0.82rem',
            color: '#D4EDDA',
            lineHeight: 1.6
          }}
        >
          <strong style={{ color: '#F7D070' }}>{t?.footer?.educationalNoticeTitle || "Educational & Field Research Notice:"} </strong>
          {t?.footer?.educationalNotice || "Academic & Demonstration Disclaimer: This application provides data-driven decision support and benchmark approximations. Always consult your regional Sericulture Extension Officer (SEO) for certified field recommendations."}
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '0.82rem',
            color: '#8EA696'
          }}
        >
          <div>
            © {new Date().getFullYear()} {t?.footer?.rights || "All rights reserved. SILKMITRA AI."}
          </div>
          <div>
            {t?.footer?.handcraftedTag || "Handcrafted with botanical passion for sericulture rearers."}
          </div>
        </div>
      </div>
    </footer>
  );
}
