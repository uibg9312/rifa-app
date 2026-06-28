import type { Metadata } from 'next';
import '@/styles/design-system.css';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'RifaOnline',
  description: 'Sistema de rifa digital multiplataforma',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
