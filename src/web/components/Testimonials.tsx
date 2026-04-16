import { Lang, t } from '../lib/i18n';

interface Props { lang: Lang; }

const testimonials = [
  { textKey: 't1.text', nameKey: 't1.name', roleKey: 't1.role', avatar: '👩', color: '#FF6B2B', bg: '#FFF0E8' },
  { textKey: 't2.text', nameKey: 't2.name', roleKey: 't2.role', avatar: '👩‍🏫', color: '#4A90D9', bg: '#EBF3FD' },
  { textKey: 't3.text', nameKey: 't3.name', roleKey: 't3.role', avatar: '👩‍💼', color: '#2ECC9A', bg: '#E8FAF4' },
];

export default function Testimonials({ lang }: Props) {
  return (
    <section style={{ background: 'white', padding: 'clamp(60px,8vw,100px) 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
            color: '#FF6B2B', textTransform: 'uppercase', letterSpacing: 2,
            display: 'block', marginBottom: 12,
          }}>
            {lang === 'ro' ? 'Vocea comunității' : 'Голос сообщества'}
          </span>
          <h2 style={{
            fontFamily: 'Nunito, sans-serif', fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 52px)', color: '#1A2E6E',
            marginBottom: 16, lineHeight: 1.15,
          }}>
            {t(lang, 'testimonials.title')}
          </h2>
          <p style={{
            fontFamily: 'Nunito, sans-serif', fontSize: 18, color: '#4B5563',
            maxWidth: 520, margin: '0 auto',
          }}>
            {t(lang, 'testimonials.subtitle')}
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 28,
        }}>
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="reveal card-hover"
              style={{
                background: 'white',
                borderRadius: 20,
                padding: '32px 28px',
                boxShadow: '0 4px 24px rgba(26,46,110,0.07)',
                border: '1.5px solid rgba(26,46,110,0.05)',
                position: 'relative',
              }}
            >
              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: 20, right: 24,
                fontSize: 60, color: item.bg, lineHeight: 1, fontFamily: 'Georgia, serif',
                userSelect: 'none',
              }}>❝</div>

              {/* Stars */}
              <div style={{ marginBottom: 16 }}>
                {'⭐'.repeat(5).split('').map((s, j) => (
                  <span key={j} style={{ fontSize: 16 }}>⭐</span>
                ))}
              </div>

              {/* Text */}
              <p style={{
                fontFamily: 'Nunito, sans-serif', fontSize: 16, color: '#374151',
                lineHeight: 1.7, marginBottom: 24, fontStyle: 'italic',
                fontWeight: 500,
              }}>
                {t(lang, item.textKey)}
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: item.bg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 24,
                  border: `2px solid ${item.color}30`,
                }}>
                  {item.avatar}
                </div>
                <div>
                  <div style={{
                    fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 15,
                    color: '#1A2E6E',
                  }}>
                    {t(lang, item.nameKey)}
                  </div>
                  <div style={{
                    fontFamily: 'Nunito, sans-serif', fontSize: 13, color: '#6B7280',
                  }}>
                    {t(lang, item.roleKey)}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                  <span style={{
                    background: item.bg, color: item.color,
                    borderRadius: 50, padding: '4px 12px',
                    fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 11,
                  }}>
                    {lang === 'ro' ? 'Utilizator pilot' : 'Пилотный пользователь'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="reveal" style={{
          marginTop: 52, textAlign: 'center',
          display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 32,
        }}>
          {[
            { icon: '🏫', label: lang === 'ro' ? '2–3 profesori pilot' : '2–3 пилотных учителя' },
            { icon: '👨‍👩‍👧', label: lang === 'ro' ? '50+ familii testate' : '50+ протестированных семей' },
            { icon: '🇲🇩', label: lang === 'ro' ? 'Construit în Moldova' : 'Создано в Молдове' },
            { icon: '🎓', label: lang === 'ro' ? 'Curriculă MD & RO' : 'Программа MD & RO' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 15, color: '#4B5563',
            }}>
              <span style={{ fontSize: 22 }}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
