'use client';

import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import './result.css';

function SuccessContent({ locale }: { locale: string }) {
  const t = useTranslations('success');
  const searchParams = useSearchParams();
  const number = searchParams.get('number') || '?';

  return (
    <>
      <Header locale={locale} />
      <main className="result-page container">
        <div className="result-card glass result-card--success">
          <div className="result-card__icon" aria-hidden="true">✅</div>
          <h1 className="result-card__title">
            {t('title', { number })}
          </h1>
          <p className="result-card__subtitle">{t('subtitle')}</p>
          <a href={`/${locale}`} className="btn btn--primary btn--lg">
            {t('backToGrid')}
          </a>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function SuccessPage({ params }: PageProps) {
  const { locale } = await params;

  return (
    <Suspense fallback={<div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div>}>
      <SuccessContent locale={locale} />
    </Suspense>
  );
}
