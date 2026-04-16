import { Lang, t } from '../lib/i18n';

interface Props { lang: Lang; }

export default function Footer({ lang }: Props) {
  return (
    <footer style={{ background: '#1A1A2E', color: 'white', padding: 'clamp(40px,6vw,64px) 24px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top row */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between',
          gap: 36, marginBottom: 48,
        }}>
          {/* Brand */}
          <div style={{ maxWidth: 340 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: 'linear-gradient(135deg, #FF6B2B, #FF8C55)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, fontWeight: 900, color: 'white',
                fontFamily: 'Nunito, sans-serif',
                boxShadow: '0 4px 12px rgba(255,107,43,0.35)',
              }}>M</div>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 24, color: 'white' }}>
                Mini<span style={{ color: '#FF6B2B' }}>Edu</span>
              </span>
            </div>
            <p style={{
              fontFamily: 'Nunito, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.7,
            }}>
              {t(lang, 'footer.tagline')}
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {['🇲🇩', '🇷🇴'].map((flag, i) => (
                <span key={i} style={{ fontSize: 24 }}>{flag}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
            <div>
              <div style={{
                fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
                color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1.5,
                marginBottom: 16,
              }}>
                {lang === 'ro' ? 'Platformă' : 'Платформа'}
              </div>
              {[
                { label: t(lang, 'nav.how'), href: '#how' },
                { label: t(lang, 'nav.benefits'), href: '#benefits' },
                { label: t(lang, 'nav.pricing'), href: '#pricing' },
                { label: t(lang, 'nav.faq'), href: '#faq' },
              ].map((link) => (
                <a key={link.href} href={link.href} style={{
                  display: 'block', marginBottom: 10,
                  fontFamily: 'Nunito, sans-serif', fontSize: 14,
                  color: 'rgba(255,255,255,0.65)', textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#FF6B2B')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div>
              <div style={{
                fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
                color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1.5,
                marginBottom: 16,
              }}>
                {t(lang, 'footer.contact')}
              </div>
              <a href="mailto:salut@miniedu.md" style={{
                display: 'block', marginBottom: 10,
                fontFamily: 'Nunito, sans-serif', fontSize: 14,
                color: 'rgba(255,255,255,0.65)', textDecoration: 'none',
              }}>
                📧 salut@miniedu.md
              </a>
              <a href="https://facebook.com/miniedu" target="_blank" rel="noreferrer" style={{
                display: 'block', marginBottom: 10,
                fontFamily: 'Nunito, sans-serif', fontSize: 14,
                color: 'rgba(255,255,255,0.65)', textDecoration: 'none',
              }}>
                📘 Facebook
              </a>
              <span style={{
                display: 'block',
                fontFamily: 'Nunito, sans-serif', fontSize: 14,
                color: 'rgba(255,255,255,0.65)',
              }}>
                🌐 miniedu.md
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginBottom: 24 }} />

        {/* Bottom row */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between',
          alignItems: 'center', gap: 12,
        }}>
          <span style={{ fontFamily: 'Nunito, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
            {t(lang, 'footer.rights')}
          </span>
          <div style={{ display: 'flex', gap: 20 }}>
            {[
              { label: t(lang, 'footer.privacy'), href: '#' },
              { label: t(lang, 'footer.terms'), href: '#' },
            ].map((link) => (
              <a key={link.label} href={link.href} style={{
                fontFamily: 'Nunito, sans-serif', fontSize: 13,
                color: 'rgba(255,255,255,0.35)', textDecoration: 'none',
              }}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
