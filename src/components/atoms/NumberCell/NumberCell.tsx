'use client';

import { useRef, useCallback } from 'react';
import type { TicketStatus } from '@/types/database';
import './NumberCell.css';

interface NumberCellProps {
  number: number;
  status: TicketStatus;
  onClick?: (number: number) => void;
}

export default function NumberCell({ number, status, onClick }: NumberCellProps) {
  const cellRef = useRef<HTMLButtonElement>(null);

  const handleClick = useCallback(() => {
    if (status === 'available' && onClick) {
      onClick(number);
    }
  }, [number, status, onClick]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && status === 'available') {
        e.preventDefault();
        onClick?.(number);
      }
    },
    [number, status, onClick]
  );

  const statusLabel = {
    available: 'Disponible',
    reserved: 'Reservado',
    sold: 'Vendido',
    winner: 'Ganador',
  }[status];

  return (
    <button
      ref={cellRef}
      className={`number-cell number-cell--${status}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={status !== 'available'}
      aria-label={`Número ${number} - ${statusLabel}`}
      data-number={number}
      id={`number-${number}`}
    >
      {number}
      {status === 'winner' && (
        <span className="number-cell__crown" aria-hidden="true">
          👑
        </span>
      )}
    </button>
  );
}
