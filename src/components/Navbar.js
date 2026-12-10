'use client';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ lang: propLang, setLang: propSetLang, t: propT, backendStatus }) {
  const ctx = useLanguage();
  const lang = propLang || ctx.lang;
  const setLang = (code) => {
    if (propSetLang) propSetLang(code);
    ctx.setLang(code);
  };
  const t = propT || ctx.t;
  const languages = ctx.languages;

  const pathname = usePathname() || '/';
  const isHome = pathname === '/';

  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langDropdownRef = useRef(null);

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  // Editorial navigation structure matching Vantara-inspired layout
  const navItems = [
    { id: 'home', label: t.nav?.home || 'Home', href: isHome ? '#home' : '/' },
    { id: 'dashboard', label: t.nav?.dashboard || 'Dashboard', href: isHome ? '#dashboard' : '/#dashboard' },
    { id: 'our-story', label: t.nav?.ourStory || 'Our Story', href: isHome ? '#our-story' : '/#our-story' },
    { id: 'leaf-analysis', label: t.nav?.leafAnalysis || 'Leaf Analysis', href: isHome ? '#leaf-analysis' : '/leaf-analysis' },
    { id: 'climate-analysis', label: t.nav?.climate || t.nav?.climateAnalysis || 'Climate', href: isHome ? '#climate-analysis' : '/climate-analysis' },
    { id: 'yield-prediction', label: t.nav?.rearingCapacity || t.nav?.yield || 'Rearing Capacity', href: isHome ? '#yield-prediction' : '/yield-prediction' }
  ];

  // Sync active section based on route when not on homepage
  useEffect(() => {
    if (!isHome) {
      if (pathname.includes('leaf-analysis')) setActiveSection('leaf-analysis');
      else if (pathname.includes('climate-analysis')) setActiveSection('climate-analysis');
      else if (pathname.includes('yield-prediction')) setActiveSection('yield-prediction');
      else if (pathname.includes('about')) setActiveSection('our-story');
      else setActiveSection('');
    }
  }, [pathname, isHome]);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Track active section on scroll on homepage
  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = ['home', 'our-story', 'leaf-analysis', 'climate-analysis', 'yield-prediction'];
      const scrollPos = window.scrollY + 240;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`floating-nav-header ${scrolled ? 'nav-scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 32px)',
        maxWidth: '960px',
        zIndex: 1000,
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div
        className="nav-island"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          padding: '8px 22px',
          borderRadius: '9999px',
          background: scrolled ? 'rgba(12, 34, 21, 0.88)' : 'rgba(16, 42, 26, 0.78)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(164, 212, 154, 0.28)',
          boxShadow: scrolled
            ? '0 20px 45px rgba(0, 0, 0, 0.65), 0 0 20px rgba(47, 118, 81, 0.25)'
            : '0 12px 36px rgba(0, 0, 0, 0.45)',
          boxSizing: 'border-box',
          width: '100%',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Brand Logo with Botanical Emblem */}
        <a
          href="/"
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
            flexShrink: 0
          }}
        >
          <div
            style={{
              width: '24px',
              height: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8BC34A'
            }}
          >
            {/* Elegant 2-leaf branch icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="#8BC34A" stroke="none" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            </svg>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              fontWeight: 800,
              color: '#FAF8F0',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}
          >
            SILKMITRA <span style={{ color: '#8BC34A' }}>AI</span>
          </span>
        </a>

        {/* Navigation Items (Home, Our Story, Leaf Analysis, Climate, Yield Prediction) */}
        <nav
          className="desktop-nav-menu"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`nav-link-item ${isActive ? 'active' : ''}`}
                style={{
                  position: 'relative',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#FFFFFF' : '#D4EDDA',
                  textDecoration: 'none',
                  padding: '6px 2px',
                  transition: 'all 0.25s ease',
                  letterSpacing: '0.01em',
                  whiteSpace: 'nowrap'
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '0px',
                      left: 0,
                      right: 0,
                      height: '2px',
                      backgroundColor: '#8BC34A',
                      boxShadow: '0 0 8px #8BC34A',
                      borderRadius: '9999px'
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Section: Compact Language Pill + Live Backend Status Dot */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexShrink: 0
          }}
        >
          {/* Custom Compact Language Selector Pill — strictly stays within navbar */}
          <div ref={langDropdownRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="lang-pill-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 10px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(164, 212, 154, 0.35)',
                color: '#FAF8F0',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
                minWidth: '54px',
                justifyContent: 'center'
              }}
              title={t.nav?.selectLanguage || "Change Language"}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#8BC34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>{currentLangObj.short}</span>
              <svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                style={{
                  transform: langDropdownOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease'
                }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {/* Floating Language Dropdown Menu (Floats below, cannot stretch navbar) */}
            {langDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  width: '150px',
                  background: 'rgba(12, 34, 21, 0.96)',
                  backdropFilter: 'blur(22px)',
                  WebkitBackdropFilter: 'blur(22px)',
                  border: '1.5px solid rgba(164, 212, 154, 0.4)',
                  borderRadius: '12px',
                  padding: '6px',
                  boxShadow: '0 16px 35px rgba(0,0,0,0.7)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '3px',
                  zIndex: 99999
                }}
              >
                {languages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      setLang(l.code);
                      setLangDropdownOpen(false);
                    }}
                    style={{
                      padding: '7px 10px',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: lang === l.code ? 700 : 500,
                      color: lang === l.code ? '#8BC34A' : '#FAF8F0',
                      background: lang === l.code ? 'rgba(47, 118, 81, 0.4)' : 'transparent',
                      textAlign: 'left',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>{l.label}</span>
                    {lang === l.code && (
                      <span style={{ color: '#8BC34A', fontSize: '0.75rem' }}>✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Backend 8001 Connection Pill */}
          <div
            className="backend-status-pill"
            title={backendStatus ? (t.nav?.backendConnected || "FastAPI Sericulture Backend Connected (Port 8001)") : (t.nav?.backendDisconnected || "Backend Disconnected")}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 9px',
              borderRadius: '9999px',
              background: backendStatus ? 'rgba(47, 118, 81, 0.35)' : 'rgba(217, 83, 79, 0.25)',
              border: `1px solid ${backendStatus ? 'rgba(139, 195, 74, 0.5)' : 'rgba(217, 83, 79, 0.5)'}`,
              fontSize: '0.74rem',
              fontWeight: 700,
              color: backendStatus ? '#D4EDDA' : '#FFBABA',
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: backendStatus ? '#8BC34A' : '#E67E22',
                boxShadow: backendStatus ? '0 0 6px #8BC34A' : 'none'
              }}
            />
            <span className="status-num-label">{backendStatus ? '8001' : (t.nav?.offlineShort || 'Off')}</span>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t.nav?.toggleMenu || "Toggle Navigation Menu"}
            className="mobile-nav-toggle"
            style={{
              padding: '6px',
              color: '#FAF8F0',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            marginTop: '10px',
            borderRadius: '20px',
            background: 'rgba(12, 34, 21, 0.95)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(164, 212, 154, 0.3)',
            padding: '16px 20px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  fontSize: '0.94rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#8BC34A' : '#FAF8F0',
                  background: isActive ? 'rgba(47, 118, 81, 0.3)' : 'transparent',
                  textDecoration: 'none',
                  transition: 'background 0.2s ease'
                }}
              >
                <span>{item.label}</span>
                {isActive && <span style={{ color: '#8BC34A' }}>•</span>}
              </a>
            );
          })}
        </div>
      )}

      <style jsx>{`
        .nav-link-item:hover {
          color: #FFFFFF !important;
        }

        .lang-pill-btn:hover {
          background: rgba(255, 255, 255, 0.15) !important;
          border-color: rgba(164, 212, 154, 0.6) !important;
        }

        @media (max-width: 860px) {
          .desktop-nav-menu {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: block !important;
          }
          .status-num-label {
            display: none !important;
          }
        }

        @media (max-width: 480px) {
          :global(.floating-nav-header) {
            width: calc(100% - 16px) !important;
            top: 10px !important;
          }
          :global(.nav-island) {
            padding: 6px 12px !important;
            gap: 6px !important;
          }
          .backend-status-pill {
            padding: 4px 6px !important;
          }
        }
      `}</style>
    </header>
  );
}
