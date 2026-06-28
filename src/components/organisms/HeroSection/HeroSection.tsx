'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { gsap } from 'gsap';
import './HeroSection.css';

export default function HeroSection() {
  const t = useTranslations('hero');
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero__title', { y: 40, opacity: 0, duration: 0.6 })
      .from('.hero__subtitle', { y: 30, opacity: 0, duration: 0.5 }, '-=0.3')
      .from('.hero__cta', { scale: 0.8, opacity: 0, duration: 0.4 }, '-=0.2')
      .from('.hero__subtext', { y: 20, opacity: 0, duration: 0.4 }, '-=0.2');
  }, []);

  return (
    <section className="hero section" ref={heroRef} id="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">{t('title')}</h1>
        <p className="hero__subtitle">{t('subtitle')}</p>
        <a href="#numbers" className="btn btn--primary btn--lg hero__cta">
          {t('cta')}
          <span aria-hidden="true">↓</span>
        </a>
        <p className="hero__subtext">{t('subtext')}</p>
      </div>
    </section>
  );
}
