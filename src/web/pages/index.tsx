import { useState, useEffect } from 'react';
import { Lang } from '../lib/i18n';
import { useScrollReveal } from '../lib/useScrollReveal';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Benefits from '../components/Benefits';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import WaitlistForm from '../components/WaitlistForm';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Index() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('miniedu-lang') as Lang) || 'ro';
    }
    return 'ro';
  });

  useScrollReveal();

  const handleSetLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem('miniedu-lang', l);
  };

  // Re-trigger scroll reveal on lang change
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => el.classList.remove('visible'));
    setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
        { threshold: 0.1 }
      );
      elements.forEach(el => observer.observe(el));
      return () => observer.disconnect();
    }, 50);
  }, [lang]);

  return (
    <div style={{ fontFamily: 'Nunito, sans-serif' }}>
      <Navbar lang={lang} setLang={handleSetLang} />
      <Hero lang={lang} />
      <HowItWorks lang={lang} />
      <Benefits lang={lang} />
      <Pricing lang={lang} />
      <Testimonials lang={lang} />
      <WaitlistForm lang={lang} />
      <FAQ lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}
