import { Lang, t } from '../lib/i18n';

interface Props { lang: Lang; }

const steps = [
  {
    num: '01',
    icon: '🎮',
    color: '#FF6B2B',
    bgColor: '#FFF0E8',
    titleKey: 'how.step1.title',
    descKey: 'how.step1.desc',
  },
  {
    num: '02',
    icon: '⭐',
    color: '#4A90D9',
    bgColor: '#EBF3FD',
    titleKey: 'how.step2.title',
    descKey: 'how.step2.desc',
  },
  {
    num: '03',
    icon: '📊',
    color: '#2ECC9A',
    bgColor: '#E8FAF4',
    titleKey: 'how.step3.title',
    descKey: 'how.step3.desc',
  },
];

export default function HowItWorks({ lang }: Props) {
  return (
    <section id="how" style={{ background: '#FFF8F0', padding: 'clamp(60px,8vw,100px) 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
            color: '#FF6B2B', textTransform: 'uppercase', letterSpacing: 2,
            display: 'block', marginBottom: 12,
          }}>
            {lang === 'ro' ? 'Simplu și eficient' : 'Просто и эффективно'}
          </span>
          <h2 style={{
            fontFamily: 'Nunito, sans-serif', fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 52px)', color: '#1A2E6E',
            marginBottom: 16, lineHeight: 1.15,
          }}>
            {t(lang, 'how.title')}
          </h2>
          <p style={{
            fontFamily: 'Nunito, sans-serif', fontSize: 18, color: '#4B5563',
            maxWidth: 560, margin: '0 auto',
          }}>
            {t(lang, 'how.subtitle')}
          </p>
        </div>

        {/* Steps */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 28,
          position: 'relative',
        }}>
          {steps.map((step, i) => (
            <div
              key={i}
              className="reveal card-hover"
              style={{
                background: 'white',
                borderRadius: 20,
                padding: '36px 32px',
                boxShadow: '0 4px 24px rgba(26,46,110,0.07)',
                position: 'relative',
                overflow: 'hidden',
                border: '1.5px solid rgba(26,46,110,0.05)',
              }}
            >
              {/* Step number bg */}
              <div style={{
                position: 'absolute', top: -20, right: -16,
                fontFamily: 'Nunito, sans-serif', fontWeight: 900,
                fontSize: 88, color: step.bgColor, lineHeight: 1,
                pointerEvents: 'none', userSelect: 'none',
              }}>
                {step.num}
              </div>

              {/* Icon */}
              <div style={{
                width: 64, height: 64, borderRadius: 16,
                background: step.bgColor,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 32, marginBottom: 20,
              }}>
                {step.icon}
              </div>

              {/* Step label */}
              <div style={{
                fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 12,
                color: step.color, textTransform: 'uppercase', letterSpacing: 1.5,
                marginBottom: 8,
              }}>
                {lang === 'ro' ? `Pasul ${step.num}` : `Шаг ${step.num}`}
              </div>

              <h3 style={{
                fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 22,
                color: '#1A2E6E', marginBottom: 12, lineHeight: 1.2,
              }}>
                {t(lang, step.titleKey)}
              </h3>
              <p style={{
                fontFamily: 'Nunito, sans-serif', fontSize: 15, color: '#6B7280',
                lineHeight: 1.65,
              }}>
                {t(lang, step.descKey)}
              </p>

              {/* Bottom accent */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0,
                width: '100%', height: 4,
                background: `linear-gradient(90deg, ${step.color}, transparent)`,
                borderRadius: '0 0 20px 20px',
              }} />
            </div>
          ))}
        </div>

        {/* Connector arrow on desktop */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            background: 'white', borderRadius: 50, padding: '12px 28px',
            boxShadow: '0 4px 16px rgba(26,46,110,0.08)',
            fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 15, color: '#6B7280',
          }}>
            <span style={{ fontSize: 20 }}>🎓</span>
            {lang === 'ro' ? 'Construit pe curricula reală MD & RO · Cl. 1–4' : 'Построено на реальной программе MD & RO · 1–4 класс'}
          </div>
        </div>
      </div>
    </section>
  );
}
