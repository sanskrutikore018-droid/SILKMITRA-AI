'use client';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AboutSection from '../../components/AboutSection';
import SericultureChronicle from '../../components/SericultureChronicle';
import { useLanguage } from '../../context/LanguageContext';
import { checkBackendHealth } from '../../lib/api';

export default function AboutPage() {
  const { lang, setLang, t } = useLanguage();
  const [backendOnline, setBackendOnline] = useState(false);

  useEffect(() => {
    checkBackendHealth().then((res) => {
      setBackendOnline(res.isOnline);
    });
  }, []);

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
              ABOUT SILKMITRA AI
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
              Your Intelligent Companion for Sericulture
            </h1>
            <p style={{ maxWidth: '680px', margin: '0 auto', color: '#BAC8B7', fontSize: '1.05rem', lineHeight: 1.65 }}>
              Bridging decades of Indian sericulture heritage with transparent computer vision, real meteorology, and agronomic machine learning.
            </p>
          </div>

          {/* Three Core Pillars Section */}
          <div style={{ marginBottom: '50px' }}>
            <AboutSection t={t} />
          </div>

          {/* Vantara-Inspired Sericulture Showcase */}
          <div style={{ marginBottom: '50px' }}>
            <SericultureChronicle t={t} />
          </div>

          {/* Comprehensive Narrative & Architecture Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '30px',
              marginBottom: '40px'
            }}
          >
            {/* The Challenge */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#6FBF62' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <h3 style={{ fontSize: '1.25rem', color: '#F4F4E9' }}>The Sericulture Challenge</h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: '#D4EDDA', lineHeight: 1.65, marginBottom: '14px' }}>
                Sericulture in Karnataka, Andhra Pradesh, Tamil Nadu, and Maharashtra supports millions of rural households. However, silkworm rearers often face:
              </p>
              <ul style={{ paddingLeft: '20px', fontSize: '0.88rem', color: '#BAC8B7', lineHeight: 1.7 }}>
                <li>Unpredictable crop failure due to contaminated or nutritionally deficient mulberry foliage.</li>
                <li>Underfeeding or leaf waste resulting from imprecise Disease-Free Layings (DFLs) calculations.</li>
                <li>Sudden heat stress or humidity spikes causing lethal flacherie or grasserie outbreaks.</li>
                <li>Limited real-time access to scientific sericulture extension officers during critical 5th-instar growth.</li>
              </ul>
            </div>

            {/* The Solution */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#F7D070' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <h3 style={{ fontSize: '1.25rem', color: '#F4F4E9' }}>The SILKMITRA Solution</h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: '#D4EDDA', lineHeight: 1.65, marginBottom: '14px' }}>
                SILKMITRA AI delivers honest, transparent, non-invasive digital decision support:
              </p>
              <ul style={{ paddingLeft: '20px', fontSize: '0.88rem', color: '#BAC8B7', lineHeight: 1.7 }}>
                <li><strong>Non-Invasive Vision:</strong> Analyzes chlorophyll health and surface discoloration from standard smartphone photos.</li>
                <li><strong>Real Meteorology:</strong> Pulls authentic weather feeds to compare ambient conditions against species-specific thermal safety zones.</li>
                <li><strong>Agronomic Rigor:</strong> Implements official Central Silk Board equations for accurate feed matching and bed expansion scheduling.</li>
              </ul>
            </div>

            {/* Implemented Tech Stack */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#6FBF62' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <h3 style={{ fontSize: '1.25rem', color: '#F4F4E9' }}>Implemented Technologies</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem', color: '#BAC8B7' }}>
                <div><strong style={{ color: '#F4F4E9' }}>Backend:</strong> FastAPI (Python 3.14) running RESTful microservices.</div>
                <div><strong style={{ color: '#F4F4E9' }}>Computer Vision:</strong> Pillow and NumPy computing Excess Green Index (ExG) and color spaces.</div>
                <div><strong style={{ color: '#F4F4E9' }}>Machine Learning:</strong> Scikit-Learn linear regression trained on sericulture benchmark datasets.</div>
                <div><strong style={{ color: '#F4F4E9' }}>Meteorology:</strong> Open-Meteo live API integration for district &amp; GPS weather.</div>
                <div><strong style={{ color: '#F4F4E9' }}>Frontend:</strong> Next.js 16 with Webpack, modern CSS, and multilingual support.</div>
              </div>
            </div>

            {/* Limitations & Future Roadmap */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#E5B842' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <h3 style={{ fontSize: '1.25rem', color: '#F4F4E9' }}>Limitations &amp; Future Scope</h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#BAC8B7', lineHeight: 1.65, marginBottom: '12px' }}>
                <strong style={{ color: '#F4F4E9' }}>Current Limitations:</strong> The current image analysis evaluates surface chlorophyll reflectance rather than cellular pathogens. The yield model uses a linear benchmark approximation. Field testing by regional Sericulture Extension Officers (SEO) remains recommended.
              </p>
              <p style={{ fontSize: '0.88rem', color: '#BAC8B7', lineHeight: 1.65 }}>
                <strong style={{ color: '#F4F4E9' }}>Future Roadmap:</strong> Edge AI inference for offline rural use, multispectral drone leaf surveying, and automated IoT chawki microclimate controllers.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer t={t} />
    </div>
  );
}

