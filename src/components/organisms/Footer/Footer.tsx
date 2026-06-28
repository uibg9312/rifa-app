'use client';

import { useTranslations } from 'next-intl';
import './Footer.css';

interface FooterProps {
  locale: string;
}

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations('footer');

  return (
    <footer className="footer" id="footer">
      <div className="container footer__inner">
        <p className="footer__disclaimer">{t('disclaimer')}</p>
        <div className="footer__links">
          <a href={`/${locale}/rules`} className="footer__link">{t('rules')}</a>
          <span className="footer__sep" aria-hidden="true">·</span>
          <a href={`/${locale}/privacy`} className="footer__link">{t('privacy')}</a>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} RifaOnline</p>
      </div>
    </footer>
  );
}
