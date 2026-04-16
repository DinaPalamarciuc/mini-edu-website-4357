import { Lang, t } from '../lib/i18n';

interface Props { lang: Lang; }

const tabs = [
  {
    key: 'kids',
    emoji: '👧',
    color: '#FF6B2B',
    bg: 'linear-gradient(135deg, #FF6B2B, #FF8C55)',
    bgLight: '#FFF0E8',
    titleKey: 'benefits.kids.title',
    items: ['benefits.kids.1', 'benefits.kids.2', 'benefits.kids.3', 'benefits.kids.4'],
    visual: ['🎮', '⭐', '🏅', '📵'],
  },
  {
    key: 'parents',
    emoji: '👩',
    color: '#4A90D9',
    bg: 'linear-gradient(135deg, #4A90D9, #6BA8E8)',
    bgLight: '#EBF3FD',
    titleKey: 'benefits.parents.title',
    items: ['benefits.parents.1', 'benefits.parents.2', 'benefits.parents.3', 'benefits.parents.4'],
    visual: ['📧', '📊', '🖨️', '🏖️'],
  },
  {
    key: 'teachers',
    emoji: '👨‍🏫',
    color: '#2ECC9A',
    bg: 'linear-gradient(135deg, #2ECC9A, #4EDCB0)',
    bgLight: '#E8FAF4',
    titleKey: 'benefits.teachers.title',
    items: ['benefits.teachers.1', 'benefits.teachers.2', 'benefits.teachers.3', 'benefits.teachers.4'],
    visual: ['🎁', '📝', '👁️', '🔑'],
  },
];

export default function Benefits({ lang }: Props) {
  return (
    <section id="benefits" style={{ background: 'white', padding: 'clamp(60px,8vw,100px) 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
            color: '#FF6B2B', textTransform: 'uppercase', letterSpacing: 2,
            display: 'block', marginBottom: 12,
          }}>
            {lang === 'ro' ? 'Pentru fiecare' : 'Для каждого'}
          </span>
          <h2 style={{
            fontFamily: 'Nunito, sans-serif', fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 52px)', color: '#1A2E6E',
            marginBottom: 16, lineHeight: 1.15,
          }}>
            {t(lang, 'benefits.title')}
          </h2>
          <p style={{
            fontFamily: 'Nunito, sans-serif', fontSize: 18, color: '#4B5563',
            maxWidth: 520, margin: '0 auto',
          }}>
            {t(lang, 'benefits.subtitle')}
          </p>
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 28,
        }}>
          {tabs.map((tab, i) => (
            <div
              key={tab.key}
              className="reveal card-hover"
              style={{
                borderRadius: 24, overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(26,46,110,0.08)',
                border: '1.5px solid rgba(26,46,110,0.05)',
              }}
            >
              {/* Card header */}
              <div style={{
                background: tab.bg, padding: '32px 28px 28px',
                display: 'flex', alignItems: 'center', gap: 16,
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14,
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28,
                }}>
                  {tab.emoji}
                </div>
                <h3 style={{
                  fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 24,
                  color: 'white', margin: 0,
                }}>
                  {t(lang, tab.titleKey)}
                </h3>
              </div>

              {/* Card body */}
              <div style={{ background: 'white', padding: '28px' }}>
                {tab.items.map((item, j) => (
                  <div key={j} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 14,
                    marginBottom: j < tab.items.length - 1 ? 18 : 0,
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: tab.bgLight, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 18,
                    }}>
                      {tab.visual[j]}
                    </div>
                    <span style={{
                      fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 15,
                      color: '#374151', lineHeight: 1.55, paddingTop: 6,
                    }}>
                      {t(lang, item)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
