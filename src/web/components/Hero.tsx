import { useEffect, useState } from 'react';
import { Lang, t } from '../lib/i18n';

interface HeroProps { lang: Lang; }

export default function Hero({ lang }: HeroProps) {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    fetch('/api/waitlist/count')
      .then(r => r.json())
      .then(d => setCount(d.count))
      .catch(() => setCount(0));
  }, []);

  const stats = [
    { icon: '👦', text: t(lang, 'hero.stat1') },
    { icon: '📚', text: t(lang, 'hero.stat2') },
    { icon: '📵', text: t(lang, 'hero.stat3') },
  ];

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1A2E6E 0%, #2A4A9E 40%, #4A6FC9 70%, #FF6B2B 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden', padding: '100px 24px 60px',
    }}>
      {/* Floating decorative shapes */}
      <div className="float" style={{ position: 'absolute', top: '12%', left: '6%', width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
      <div className="float-reverse" style={{ position: 'absolute', top: '20%', right: '8%', width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,107,43,0.15)', pointerEvents: 'none' }} />
      <div className="float-slow" style={{ position: 'absolute', bottom: '18%', left: '12%', width: 60, height: 60, borderRadius: 12, background: 'rgba(46,204,154,0.12)', transform: 'rotate(20deg)', pointerEvents: 'none' }} />
      <div className="float" style={{ position: 'absolute', bottom: '25%', right: '5%', width: 50, height: 50, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
      <div className="float-reverse" style={{ position: 'absolute', top: '55%', left: '3%', fontSize: 36, pointerEvents: 'none', opacity: 0.4 }}>⭐</div>
      <div className="float-slow" style={{ position: 'absolute', top: '35%', right: '3%', fontSize: 30, pointerEvents: 'none', opacity: 0.35 }}>🎯</div>
      <div className="float" style={{ position: 'absolute', bottom: '10%', right: '18%', fontSize: 28, pointerEvents: 'none', opacity: 0.3 }}>🏆</div>

      {/* Grid pattern overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 900, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div style={{
          display: 'inline-block',
          background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.25)',
          borderRadius: 50, padding: '8px 20px',
          fontFamily: 'Poppins, sans-serif', fontWeight: 500, fontSize: 14,
          color: 'rgba(255,255,255,0.95)', marginBottom: 28,
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.6s ease 0.1s',
        }}>
          {t(lang, 'hero.badge')}
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'Nunito, sans-serif', fontWeight: 900,
          fontSize: 'clamp(42px, 7vw, 80px)',
          lineHeight: 1.1, color: 'white', marginBottom: 8,
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease 0.2s',
        }}>
          {t(lang, 'hero.title1')}{' '}
          <span style={{
            background: 'linear-gradient(90deg, #FF6B2B, #FFD166)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            {t(lang, 'hero.title2')}
          </span>
        </h1>
        <h2 style={{
          fontFamily: 'Nunito, sans-serif', fontWeight: 800,
          fontSize: 'clamp(28px, 4.5vw, 52px)',
          color: 'rgba(255,255,255,0.9)', marginBottom: 28, marginTop: 0,
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease 0.3s',
        }}>
          {t(lang, 'hero.title3')}
        </h2>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'Nunito, sans-serif', fontWeight: 400, fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: 'rgba(255,255,255,0.8)', maxWidth: 680, margin: '0 auto 40px',
          lineHeight: 1.65,
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease 0.4s',
        }}>
          {t(lang, 'hero.subtitle')}
        </p>

        {/* CTA */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease 0.5s',
        }}>
          <a
            href="#waitlist"
            className="pulse-glow"
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #FF6B2B, #FF8C55)',
              color: 'white', padding: '18px 44px',
              borderRadius: 50, fontFamily: 'Nunito, sans-serif',
              fontWeight: 800, fontSize: 18, textDecoration: 'none',
              boxShadow: '0 8px 30px rgba(255,107,43,0.5)',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'scale(1.04)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = ''}
          >
            {t(lang, 'hero.cta')} →
          </a>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, fontFamily: 'Nunito, sans-serif' }}>
            {t(lang, 'hero.cta.sub')}
          </span>
        </div>

        {/* Count badge */}
        {count !== null && count > 0 && (
          <div style={{
            marginTop: 32,
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 50, padding: '10px 24px',
            fontFamily: 'Nunito, sans-serif', color: 'rgba(255,255,255,0.9)',
            opacity: visible ? 1 : 0, transition: 'all 0.7s ease 0.7s',
          }}>
            <div style={{ display: 'flex', gap: -4 }}>
              {['👧', '👦', '👩'].map((e, i) => (
                <span key={i} style={{ fontSize: 20, marginLeft: i > 0 ? -4 : 0 }}>{e}</span>
              ))}
            </div>
            <strong style={{ fontSize: 16 }}>{count}+</strong>
            <span style={{ fontSize: 14 }}>{t(lang, 'hero.waitlist.count')}</span>
          </div>
        )}

        {/* Stats row */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 'clamp(16px, 3vw, 40px)',
          marginTop: 52, flexWrap: 'wrap',
          opacity: visible ? 1 : 0, transition: 'all 0.7s ease 0.8s',
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '10px 18px',
              backdropFilter: 'blur(6px)',
            }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, color: 'rgba(255,255,255,0.9)' }}>{s.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 60 }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#FFF8F0" />
        </svg>
      </div>
    </section>
  );
}
