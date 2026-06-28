import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import CheckoutPageClient from './CheckoutClient';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'checkout' });

  return {
    title: `${t('title')} — RifaOnline`,
  };
}

export default async function CheckoutPage({ params }: PageProps) {
  const { locale } = await params;

  return (
    <Suspense fallback={<div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div>}>
      <CheckoutPageClient locale={locale} />
    </Suspense>
  );
}
