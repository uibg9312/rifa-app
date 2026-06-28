import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import './rules.css';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'rules' });

  return {
    title: `${t('title')} — RifaOnline`,
  };
}

function RulesContent({ locale }: { locale: string }) {
  const t = useTranslations('rules');

  return (
    <>
      <Header locale={locale} />
      <main className="rules-page container section">
        <h1 className="rules-page__title">{t('title')}</h1>

        <div className="rules-page__content glass">
          <p className="rules-page__intro">{t('intro')}</p>

          <div className="rules-page__steps">
            <div className="rules-step">
              <span className="rules-step__num">1</span>
              <p>{t('step1')}</p>
            </div>
            <div className="rules-step">
              <span className="rules-step__num">2</span>
              <p>{t('step2')}</p>
            </div>
            <div className="rules-step">
              <span className="rules-step__num">3</span>
              <p>{t('step3')}</p>
            </div>
            <div className="rules-step">
              <span className="rules-step__num">4</span>
              <p>{t('step4')}</p>
            </div>
          </div>

          <div className="rules-page__formula glass">
            <code>{t('formula')}</code>
          </div>

          <div className="rules-page__examples">
            <p className="rules-example">{t('example1')}</p>
            <p className="rules-example">{t('example2')}</p>
          </div>

          <p className="rules-page__fallback">{t('fallback')}</p>
          <p className="rules-page__verification">{t('verification')}</p>

          <a
            href="https://www.sisal.it/superenalotto"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            🔗 Verificar en sisal.it
          </a>
        </div>

        {/* FAQ */}
        <div className="rules-faq">
          <h2 className="rules-faq__title">{t('faq.title')}</h2>

          <details className="rules-faq__item glass">
            <summary className="rules-faq__question">{t('faq.q1')}</summary>
            <p className="rules-faq__answer">{t('faq.a1')}</p>
          </details>

          <details className="rules-faq__item glass">
            <summary className="rules-faq__question">{t('faq.q2')}</summary>
            <p className="rules-faq__answer">{t('faq.a2')}</p>
          </details>

          <details className="rules-faq__item glass">
            <summary className="rules-faq__question">{t('faq.q3')}</summary>
            <p className="rules-faq__answer">{t('faq.a3')}</p>
          </details>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}

export default async function RulesPage({ params }: PageProps) {
  const { locale } = await params;
  return <RulesContent locale={locale} />;
}
