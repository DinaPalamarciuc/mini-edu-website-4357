import { useState, useEffect } from 'react';
import { Lang, t } from '../lib/i18n';

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { key: 'nav.how', href: '#how' },
    { key: 'nav.benefits', href: '#benefits' },
    { key: 'nav.pricing', href: '#pricing' },
    { key: 'nav.faq', href: '#faq' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255,248,240,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(26,46,110,0.08)' : 'none',
        padding: '0 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, #FF6B2B, #FF8C55)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 900, color: 'white',
            fontFamily: 'Nunito, sans-serif',
            boxShadow: '0 4px 12px rgba(255,107,43,0.35)',
          }}>M</div>
          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 22, color: scrolled ? '#1A2E6E' : 'white' }}>
            Mini<span style={{ color: '#FF6B2B' }}>Edu</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }} className="desktop-nav">
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              style={{
                fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 15,
                color: scrolled ? '#1A1A2E' : 'rgba(255,255,255,0.9)',
                textDecoration: 'none', transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#FF6B2B')}
              onMouseLeave={e => (e.currentTarget.style.color = scrolled ? '#1A1A2E' : 'rgba(255,255,255,0.9)')}
            >
              {t(lang, key)}
            </a>
          ))}

          {/* Language toggle */}
          <div style={{
            display: 'flex', borderRadius: 50,
            background: 'rgba(255,255,255,0.15)',
            border: '1.5px solid rgba(255,255,255,0.3)',
            overflow: 'hidden',
          }}>
            {(['ro', 'ru'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{
                  padding: '5px 14px',
                  fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                  background: lang === l ? '#FF6B2B' : 'transparent',
                  color: lang === l ? 'white' : (scrolled ? '#1A2E6E' : 'rgba(255,255,255,0.8)'),
                  borderRadius: 50,
                }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            href="#waitlist"
            style={{
              background: 'linear-gradient(135deg, #FF6B2B, #FF8C55)',
              color: 'white', padding: '9px 22px',
              borderRadius: 50, fontFamily: 'Nunito, sans-serif',
              fontWeight: 700, fontSize: 14, textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(255,107,43,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(255,107,43,0.5)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 14px rgba(255,107,43,0.4)'; }}
          >
            {t(lang, 'nav.cta')}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'none' }}
          className="mobile-menu-btn"
        >
          <div style={{ width: 24, height: 2, background: scrolled ? '#1A2E6E' : 'white', marginBottom: 5, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : '' }}></div>
          <div style={{ width: 24, height: 2, background: scrolled ? '#1A2E6E' : 'white', marginBottom: 5, opacity: menuOpen ? 0 : 1, transition: 'all 0.3s' }}></div>
          <div style={{ width: 24, height: 2, background: scrolled ? '#1A2E6E' : 'white', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : '' }}></div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(255,248,240,0.98)', backdropFilter: 'blur(12px)',
          padding: '20px 24px', borderTop: '1px solid #E8E8F0',
        }}>
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block', padding: '12px 0',
                fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 16,
                color: '#1A1A2E', textDecoration: 'none',
                borderBottom: '1px solid #E8E8F0',
              }}
            >
              {t(lang, key)}
            </a>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 16, alignItems: 'center' }}>
            {(['ro', 'ru'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setMenuOpen(false); }}
                style={{
                  padding: '6px 18px', borderRadius: 50,
                  fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
                  border: '1.5px solid #FF6B2B', cursor: 'pointer',
                  background: lang === l ? '#FF6B2B' : 'transparent',
                  color: lang === l ? 'white' : '#FF6B2B',
                }}
              >
                {l.toUpperCase()}
              </button>
            ))}
            <a
              href="#waitlist"
              onClick={() => setMenuOpen(false)}
              style={{
                background: '#FF6B2B', color: 'white', padding: '10px 24px',
                borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontWeight: 700,
                fontSize: 14, textDecoration: 'none',
              }}
            >
              {t(lang, 'nav.cta')}
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
