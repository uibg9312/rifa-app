'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import NumberCell from '@/components/atoms/NumberCell';
import type { TicketPublic, TicketStatus } from '@/types/database';
import { createClient } from '@/lib/supabase/client';
import './NumberGrid.css';

interface NumberGridProps {
  initialTickets: TicketPublic[];
  locale: string;
}

export default function NumberGrid({ initialTickets, locale }: NumberGridProps) {
  const t = useTranslations('grid');
  const router = useRouter();
  const gridRef = useRef<HTMLDivElement>(null);
  const [tickets, setTickets] = useState<TicketPublic[]>(initialTickets);
  const hasAnimated = useRef(false);

  // Calculate stats
  const stats = {
    available: tickets.filter((t) => t.status === 'available').length,
    reserved: tickets.filter((t) => t.status === 'reserved').length,
    sold: tickets.filter((t) => t.status === 'sold').length,
    winner: tickets.filter((t) => t.status === 'winner').length,
  };

  // GSAP entry animation
  useEffect(() => {
    if (hasAnimated.current || !gridRef.current) return;
    hasAnimated.current = true;

    const cells = gridRef.current.querySelectorAll('.number-cell');
    gsap.from(cells, {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      stagger: 0.015,
      ease: 'back.out(1.7)',
    });
  }, []);

  // Supabase Realtime subscription
  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel('tickets-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tickets',
        },
        (payload) => {
          const updated = payload.new as TicketPublic;
          setTickets((prev) =>
            prev.map((ticket) =>
              ticket.number === updated.number
                ? { ...ticket, status: updated.status as TicketStatus, buyer_name: updated.buyer_name }
                : ticket
            )
          );

          // Flash animation on changed cell
          const cell = gridRef.current?.querySelector(`[data-number="${updated.number}"]`);
          if (cell) {
            cell.classList.add('number-cell--flash');
            setTimeout(() => cell.classList.remove('number-cell--flash'), 400);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleNumberClick = useCallback(
    (number: number) => {
      router.push(`/${locale}/checkout?number=${number}`);
    },
    [router, locale]
  );

  return (
    <section className="number-grid-section section" id="numbers">
      {/* Legend */}
      <div className="number-grid__legend">
        <span className="number-grid__legend-title">{t('legend')}</span>
        <div className="number-grid__legend-items">
          <span className="legend-item">
            <span className="legend-dot legend-dot--available" />
            {t('available')}
          </span>
          <span className="legend-item">
            <span className="legend-dot legend-dot--reserved" />
            {t('reserved')}
          </span>
          <span className="legend-item">
            <span className="legend-dot legend-dot--sold" />
            {t('sold')}
          </span>
        </div>
      </div>

      {/* Counter */}
      <p className="number-grid__counter">
        {t('counter', { count: stats.available })}
      </p>

      {/* Instruction */}
      <p className="number-grid__instruction">{t('instruction')}</p>

      {/* Grid */}
      <div className="number-grid" ref={gridRef} role="group" aria-label="Raffle numbers grid">
        {tickets.map((ticket) => (
          <NumberCell
            key={ticket.number}
            number={ticket.number}
            status={ticket.status}
            onClick={handleNumberClick}
          />
        ))}
      </div>
    </section>
  );
}
