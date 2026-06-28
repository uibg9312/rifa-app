'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { locales } from '@/i18n';
import type { Locale } from '@/i18n';
import './Header.css';

interface HeaderProps {
  locale: string;
}

export default function Header({ locale }: HeaderProps) {
  const t = useTranslations('header');
  const pathname = usePathname();
  const router = useRouter();

  const handleLocaleChange = (newLocale: Locale) => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  };

  return (
    <header className="header glass" id="header">
      <div className="header__inner container">
        <a href={`/${locale}`} className="header__logo" aria-label="RifaOnline Home">
          <span className="header__logo-icon" aria-hidden="true">🎰</span>
          <span className="header__logo-text">RifaOnline</span>
        </a>

        <nav className="header__nav" aria-label="Main navigation">
          <a href={`/${locale}/rules`} className="header__link">
            {t('rules')}
          </a>
          <a href={`/${locale}#numbers`} className="header__link header__link--cta">
            {t('buy')}
          </a>
        </nav>

        <div className="header__locale" role="group" aria-label="Language selector">
          {locales.map((loc) => (
            <button
              key={loc}
              className={`header__locale-btn ${loc === locale ? 'header__locale-btn--active' : ''}`}
              onClick={() => handleLocaleChange(loc)}
              aria-current={loc === locale ? 'true' : undefined}
              aria-label={`Switch to ${loc.toUpperCase()}`}
            >
              {loc.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
