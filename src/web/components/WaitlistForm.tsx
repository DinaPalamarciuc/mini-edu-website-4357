import { useState } from 'react';
import { Lang, t } from '../lib/i18n';

interface Props { lang: Lang; }

export default function WaitlistForm({ lang }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('parent');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'exists' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setLoading(true);
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role, language: lang }),
      });
      const data = await res.json();
      if (data.alreadyExists) setStatus('exists');
      else if (data.success) setStatus('success');
      else setStatus('error');
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" style={{
      background: 'linear-gradient(135deg, #1A2E6E 0%, #2A4A9E 50%, #FF6B2B 100%)',
      padding: 'clamp(60px,8vw,100px) 24px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative */}
      <div className="float" style={{ position: 'absolute', top: '15%', left: '5%', width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
      <div className="float-reverse" style={{ position: 'absolute', bottom: '20%', right: '8%', width: 70, height: 70, borderRadius: '50%', background: 'rgba(255,107,43,0.15)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 640, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 44 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
          <h2 style={{
            fontFamily: 'Nunito, sans-serif', fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 52px)', color: 'white',
            marginBottom: 16, lineHeight: 1.15,
          }}>
            {t(lang, 'waitlist.title')}
          </h2>
          <p style={{
            fontFamily: 'Nunito, sans-serif', fontSize: 18,
            color: 'rgba(255,255,255,0.8)', lineHeight: 1.6,
          }}>
            {t(lang, 'waitlist.subtitle')}
          </p>
        </div>

        {status === 'success' ? (
          <div className="reveal" style={{
            background: 'rgba(46,204,154,0.15)', border: '2px solid rgba(46,204,154,0.4)',
            borderRadius: 20, padding: '36px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
            <p style={{
              fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 22,
              color: 'white', marginBottom: 8,
            }}>
              {t(lang, 'waitlist.success')}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Nunito, sans-serif', fontSize: 15 }}>
              {lang === 'ro' ? 'Îți trimitem un email la lansare cu prețul beta special.' : 'Пришлём email при запуске со специальной бета-ценой.'}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="reveal"
            style={{
              background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)',
              border: '1.5px solid rgba(255,255,255,0.2)',
              borderRadius: 24, padding: 'clamp(24px, 5vw, 40px)',
              display: 'flex', flexDirection: 'column', gap: 16,
            }}
          >
            {/* Name */}
            <div>
              <label style={{ display: 'block', fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 8 }}>
                {t(lang, 'waitlist.name')}
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={lang === 'ro' ? 'Ex: Maria' : 'Пр: Мария'}
                style={{
                  width: '100%', padding: '13px 18px',
                  borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.12)', color: 'white',
                  fontFamily: 'Nunito, sans-serif', fontSize: 15, outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = 'rgba(255,107,43,0.8)')}
                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 8 }}>
                {t(lang, 'waitlist.email')} *
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="email@exemplu.com"
                style={{
                  width: '100%', padding: '13px 18px',
                  borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.12)', color: 'white',
                  fontFamily: 'Nunito, sans-serif', fontSize: 15, outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = 'rgba(255,107,43,0.8)')}
                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
              />
            </div>

            {/* Role */}
            <div>
              <label style={{ display: 'block', fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 8 }}>
                {t(lang, 'waitlist.role')}
              </label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {[
                  { val: 'parent', key: 'waitlist.role.parent', icon: '👨‍👩‍👧' },
                  { val: 'teacher', key: 'waitlist.role.teacher', icon: '👩‍🏫' },
                  { val: 'other', key: 'waitlist.role.other', icon: '👤' },
                ].map(({ val, key, icon }) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRole(val)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 50, border: '1.5px solid',
                      borderColor: role === val ? '#FF6B2B' : 'rgba(255,255,255,0.25)',
                      background: role === val ? '#FF6B2B' : 'rgba(255,255,255,0.08)',
                      color: 'white', cursor: 'pointer',
                      fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14,
                      transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
                    }}
                  >
                    <span>{icon}</span> {t(lang, key)}
                  </button>
                ))}
              </div>
            </div>

            {/* Error / exists */}
            {status === 'exists' && (
              <div style={{
                background: 'rgba(74,144,217,0.2)', border: '1px solid rgba(74,144,217,0.4)',
                borderRadius: 12, padding: '12px 16px',
                fontFamily: 'Nunito, sans-serif', fontSize: 14, color: 'white',
              }}>
                👋 {t(lang, 'waitlist.exists')}
              </div>
            )}
            {status === 'error' && (
              <div style={{
                background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)',
                borderRadius: 12, padding: '12px 16px',
                fontFamily: 'Nunito, sans-serif', fontSize: 14, color: 'white',
              }}>
                ⚠️ {t(lang, 'waitlist.error')}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="pulse-glow"
              style={{
                background: 'linear-gradient(135deg, #FF6B2B, #FF8C55)',
                color: 'white', padding: '16px 32px',
                borderRadius: 50, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 17,
                boxShadow: '0 6px 24px rgba(255,107,43,0.4)',
                transition: 'transform 0.2s',
                opacity: loading ? 0.7 : 1,
                marginTop: 8,
              }}
              onMouseEnter={e => !loading && ((e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = '')}
            >
              {loading ? '...' : t(lang, 'waitlist.submit')}
            </button>

            <p style={{
              textAlign: 'center', color: 'rgba(255,255,255,0.5)',
              fontFamily: 'Nunito, sans-serif', fontSize: 12, margin: 0,
            }}>
              🔒 {lang === 'ro' ? 'Nu trimitem spam. Datele tale sunt în siguranță.' : 'Никакого спама. Ваши данные в безопасности.'}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
