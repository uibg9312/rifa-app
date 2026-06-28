import type { TicketPublic } from '@/types/database';
import AdminPageClient from './AdminPageClient';

// Reuse mock data for development
function generateMockTickets(total: number = 100): TicketPublic[] {
  return Array.from({ length: total }, (_, i) => {
    const number = i + 1;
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

export async function generateMetadata() {
  return {
    title: 'Admin — RifaOnline',
    robots: { index: false, follow: false },
  };
}

export default async function AdminPage({ params }: PageProps) {
  const { locale } = await params;

  // TODO: Replace with Supabase query
  const tickets = generateMockTickets();

  return <AdminPageClient locale={locale} tickets={tickets} />;
}
