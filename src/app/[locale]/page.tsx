import { getTranslations } from 'next-intl/server';
import Header from '@/components/organisms/Header';
import HeroSection from '@/components/organisms/HeroSection';
import NumberGrid from '@/components/organisms/NumberGrid';
import HowItWorks from '@/components/organisms/HowItWorks';
import Footer from '@/components/organisms/Footer';
import type { TicketPublic } from '@/types/database';

// Generate mock tickets for development (will be replaced with Supabase data)
function generateMockTickets(): TicketPublic[] {
  return Array.from({ length: 100 }, (_, i) => {
    const number = i + 1;
    // Simulate some sold/reserved tickets for visual testing
    let status: TicketPublic['status'] = 'available';
    if ([7, 13, 22, 35, 42, 56, 69, 77, 88, 91].includes(number)) {
      status = 'sold';
    } else if ([3, 18, 50].includes(number)) {
      status = 'reserved';
    }
    return {
      number,
      status,
      buyer_name: status === 'sold' ? 'J.' : null,
    };
  });
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      locale: locale,
      type: 'website',
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  // TODO: Replace with Supabase query when DB is configured
  // const supabase = await createServerSupabaseClient();
  // const { data: tickets } = await supabase
  //   .from('tickets')
  //   .select('number, status, buyer_name')
  //   .order('number');
  const tickets = generateMockTickets();

  return (
    <>
      <Header locale={locale} />
      <main>
        <HeroSection />
        <NumberGrid initialTickets={tickets} locale={locale} />
        <HowItWorks />
      </main>
      <Footer locale={locale} />
    </>
  );
}
