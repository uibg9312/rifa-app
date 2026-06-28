import { useTranslations } from 'next-intl';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import '../success/result.css';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function CancelPage({ params }: PageProps) {
  const { locale } = await params;

  return <CancelContent locale={locale} />;
}

function CancelContent({ locale }: { locale: string }) {
  const t = useTranslations('cancel');

  return (
    <>
      <Header locale={locale} />
      <main className="result-page container">
        <div className="result-card glass result-card--cancel">
          <div className="result-card__icon" aria-hidden="true">❌</div>
          <h1 className="result-card__title">{t('title')}</h1>
          <p className="result-card__subtitle">{t('subtitle')}</p>
          <a href={`/${locale}`} className="btn btn--primary btn--lg">
            {t('retry')}
          </a>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
