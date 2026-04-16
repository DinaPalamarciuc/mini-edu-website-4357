import { useState } from 'react';
import { Lang, t } from '../lib/i18n';

interface Props { lang: Lang; }

const faqs = [
  { q: 'faq.1.q', a: 'faq.1.a' },
  { q: 'faq.2.q', a: 'faq.2.a' },
  { q: 'faq.3.q', a: 'faq.3.a' },
  { q: 'faq.4.q', a: 'faq.4.a' },
  { q: 'faq.5.q', a: 'faq.5.a' },
  { q: 'faq.6.q', a: 'faq.6.a' },
];

export default function FAQ({ lang }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" style={{ background: '#FFF8F0', padding: 'clamp(60px,8vw,100px) 24px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
          <span style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13,
            color: '#FF6B2B', textTransform: 'uppercase', letterSpacing: 2,
            display: 'block', marginBottom: 12,
          }}>
            {lang === 'ro' ? 'Răspunsuri rapide' : 'Быстрые ответы'}
          </span>
          <h2 style={{
            fontFamily: 'Nunito, sans-serif', fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 48px)', color: '#1A2E6E',
            lineHeight: 1.15,
          }}>
            {t(lang, 'faq.title')}
          </h2>
        </div>

        {/* Accordion */}
        <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                borderRadius: 16,
                border: `1.5px solid ${open === i ? '#FF6B2B' : '#E8E8F0'}`,
                overflow: 'hidden',
                transition: 'border-color 0.2s',
                boxShadow: open === i ? '0 4px 20px rgba(255,107,43,0.1)' : '0 2px 8px rgba(26,46,110,0.04)',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', gap: 16,
                  padding: '20px 24px',
                  background: 'none', border: 'none', cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{
                  fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 16,
                  color: '#1A2E6E', lineHeight: 1.4,
                }}>
                  {t(lang, faq.q)}
                </span>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                  background: open === i ? '#FF6B2B' : '#F5F7FA',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s',
                  fontSize: 14, color: open === i ? 'white' : '#6B7280',
                  transform: open === i ? 'rotate(45deg)' : '',
                }}>
                  +
                </div>
              </button>

              <div style={{
                maxHeight: open === i ? '400px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.35s ease',
              }}>
                <div style={{
                  padding: '0 24px 22px',
                  fontFamily: 'Nunito, sans-serif', fontSize: 15, color: '#4B5563',
                  lineHeight: 1.7,
                }}>
                  {t(lang, faq.a)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact note */}
        <div className="reveal" style={{ textAlign: 'center', marginTop: 40 }}>
          <p style={{
            fontFamily: 'Nunito, sans-serif', fontSize: 15, color: '#6B7280',
          }}>
            {lang === 'ro' ? 'Ai alte întrebări? ' : 'Остались вопросы? '}
            <a href="mailto:salut@miniedu.md" style={{ color: '#FF6B2B', fontWeight: 700, textDecoration: 'none' }}>
              {lang === 'ro' ? 'Scrie-ne →' : 'Напишите нам →'}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
