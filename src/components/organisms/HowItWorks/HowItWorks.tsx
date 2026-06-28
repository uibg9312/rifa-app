'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HowItWorks.css';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: '🎯', key: 'step1' },
  { icon: '🔒', key: 'step2' },
  { icon: '🎰', key: 'step3' },
] as const;

export default function HowItWorks() {
  const t = useTranslations('howItWorks');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.step-card');

    gsap.from(cards, {
      y: 30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section className="how-it-works section" ref={sectionRef} id="how-it-works">
      <div className="container">
        <h2 className="how-it-works__title">{t('title')}</h2>
        <div className="how-it-works__grid">
          {steps.map((step, idx) => (
            <div className="step-card glass" key={step.key}>
              <span className="step-card__number">{idx + 1}</span>
              <span className="step-card__icon" aria-hidden="true">
                {step.icon}
              </span>
              <h3 className="step-card__title">{t(`${step.key}Title`)}</h3>
              <p className="step-card__desc">{t(`${step.key}Desc`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
