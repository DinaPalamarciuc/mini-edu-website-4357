import { Lang, t } from '../lib/i18n';

interface Props { lang: Lang; }

const plans = [
  {
    key: 'free',
    popular: false,
    color: '#6B7280',
    bg: '#F9FAFB',
    border: '#E5E7EB',
    items: ['pricing.free.1', 'pricing.free.2', 'pricing.free.3'],
    ctaKey: 'pricing.free.cta',
    ctaHref: '#waitlist',
    ctaStyle: 'outline',
  },
  {
    key: 'mini',
    popular: false,
    color: '#4A90D9',
    bg: '#EBF3FD',
    border: '#BFDBFE',
    items: ['pricing.mini.1', 'pricing.mini.2', 'pricing.mini.3', 'pricing.mini.4'],
    ctaKey: 'pricing.mini.cta',
    ctaHref: '#waitlist',
    ctaStyle: 'blue',
  },
  {
    key: 'full',
    popular: true,
    color: '#FF6B2B',
    bg: '#FFF0E8',
    border: '#FF6B2B',
    items: ['pricing.full.1', 'pricing.full.2', 'pricing.full.3', 'pricing.full.4', 'pricing.full.5'],
    ctaKey: 'pricing.full.cta',
    ctaHref: '#waitlist',
    ctaStyle: 'orange',
  },
  {
    key: 'annual',
    popular: false,
    color: '#2ECC9A',
    bg: '#E8FAF4',
    border: '#A7F3D0',
    items: ['pricing.annual.1', 'pricing.annual.2', 'pricing.annual.3', 'pricing.annual.4'],
    ctaKey: 'pricing.annual.cta',
    ctaHref: '#waitlist',
    ctaStyle: 'mint',
  },
];

export default function Pricing({ lang }: Props) {
  return (
    <section id="pricing" style={{ background: '#F5F7FA', padding: 'clamp(60px,8vw,100px) 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
            color: '#FF6B2B', textTransform: 'uppercase', letterSpacing: 2,
            display: 'block', marginBottom: 12,
          }}>
            {lang === 'ro' ? 'Transparent și accesibil' : 'Прозрачно и доступно'}
          </span>
          <h2 style={{
            fontFamily: 'Nunito, sans-serif', fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 52px)', color: '#1A2E6E',
            marginBottom: 16, lineHeight: 1.15,
          }}>
            {t(lang, 'pricing.title')}
          </h2>
          <p style={{
            fontFamily: 'Nunito, sans-serif', fontSize: 18, color: '#4B5563',
            maxWidth: 480, margin: '0 auto',
          }}>
            {t(lang, 'pricing.subtitle')}
          </p>
        </div>

        {/* Plans grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 24,
          alignItems: 'start',
        }}>
          {plans.map((plan) => (
            <div
              key={plan.key}
              className="reveal card-hover"
              style={{
                background: 'white',
                borderRadius: 20,
                border: `2px solid ${plan.popular ? plan.color : plan.border}`,
                overflow: 'hidden',
                position: 'relative',
                boxShadow: plan.popular ? `0 8px 32px rgba(255,107,43,0.18)` : '0 4px 16px rgba(26,46,110,0.06)',
                transform: plan.popular ? 'scale(1.03)' : '',
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div style={{
                  background: 'linear-gradient(135deg, #FF6B2B, #FF8C55)',
                  color: 'white', textAlign: 'center',
                  fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13,
                  padding: '6px 0', letterSpacing: 0.5,
                }}>
                  ⭐ {t(lang, 'pricing.full.badge')}
                </div>
              )}

              {/* Plan header */}
              <div style={{ padding: '28px 24px 20px', background: plan.bg }}>
                <div style={{
                  fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                  fontSize: 18, color: plan.color, marginBottom: 8,
                }}>
                  {t(lang, `pricing.${plan.key}.name`)}
                </div>
                <div style={{
                  fontFamily: 'Nunito, sans-serif', fontWeight: 900,
                  fontSize: 36, color: '#1A2E6E', lineHeight: 1,
                }}>
                  {t(lang, `pricing.${plan.key}.price`)}
                </div>
                <div style={{
                  fontFamily: 'Nunito, sans-serif', fontSize: 13, color: '#6B7280', marginTop: 4,
                }}>
                  {t(lang, `pricing.${plan.key}.period`)}
                </div>
              </div>

              {/* Features */}
              <div style={{ padding: '20px 24px' }}>
                {plan.items.map((item, j) => (
                  <div key={j} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12,
                  }}>
                    <span style={{ color: plan.color, fontSize: 16, marginTop: 1, flexShrink: 0 }}>✓</span>
                    <span style={{
                      fontFamily: 'Nunito, sans-serif', fontSize: 14, color: '#374151',
                      fontWeight: 500, lineHeight: 1.5,
                    }}>
                      {t(lang, item)}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div style={{ padding: '0 24px 24px' }}>
                <a
                  href={plan.ctaHref}
                  style={{
                    display: 'block', textAlign: 'center',
                    padding: '13px 24px', borderRadius: 50,
                    fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 15,
                    textDecoration: 'none', transition: 'all 0.2s',
                    background: plan.popular
                      ? 'linear-gradient(135deg, #FF6B2B, #FF8C55)'
                      : plan.ctaStyle === 'blue' ? '#4A90D9'
                      : plan.ctaStyle === 'mint' ? '#2ECC9A'
                      : 'transparent',
                    color: plan.ctaStyle === 'outline' ? '#6B7280' : 'white',
                    border: plan.ctaStyle === 'outline' ? '2px solid #E5E7EB' : 'none',
                    boxShadow: plan.popular ? '0 4px 16px rgba(255,107,43,0.35)' : 'none',
                  }}
                >
                  {t(lang, plan.ctaKey)}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Schools note */}
        <div className="reveal" style={{ textAlign: 'center', marginTop: 40 }}>
          <a
            href="#waitlist"
            style={{
              fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 15,
              color: '#4A90D9', textDecoration: 'none',
            }}
          >
            🏫 {t(lang, 'pricing.schools')}
          </a>
        </div>
      </div>
    </section>
  );
}
