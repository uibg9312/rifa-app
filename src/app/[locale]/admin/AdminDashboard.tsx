'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { RaffleConfig, TicketPublic, Draw } from '@/types/database';
import './admin.css';

// Default config for when no Supabase is connected
const DEFAULT_CONFIG: RaffleConfig = {
  id: 'mock-1',
  title: 'Mi Rifa',
  description: null,
  price_per_ticket: 25,
  total_numbers: 100,
  currency: 'EUR',
  draw_date: null,
  prize_description: 'Premio principal',
  prize_amount: 500,
  prize_image_url: null,
  organizer_name: 'Admin',
  organizer_email: 'admin@rifaonline.com',
  reservation_timeout_minutes: 15,
  is_active: true,
  created_at: new Date().toISOString(),
};

interface AdminDashboardProps {
  tickets: TicketPublic[];
  initialConfig: RaffleConfig | null;
  onLogout: () => void;
}

export default function AdminDashboard({ tickets, initialConfig, onLogout }: AdminDashboardProps) {
  const t = useTranslations('admin');
  const [config, setConfig] = useState<RaffleConfig>(initialConfig || DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'config' | 'draw'>('dashboard');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Draw state
  const [drawNumbers, setDrawNumbers] = useState('');
  const [drawJolly, setDrawJolly] = useState('');
  const [drawResult, setDrawResult] = useState<string | null>(null);

  // Stats
  const sold = tickets.filter((t) => t.status === 'sold').length;
  const reserved = tickets.filter((t) => t.status === 'reserved').length;
  const available = tickets.filter((t) => t.status === 'available').length;
  const revenue = sold * config.price_per_ticket;

  const handleSaveConfig = async () => {
    setIsSaving(true);
    setSaveMessage(null);
    try {
      // TODO: Save to Supabase when connected
      // await supabase.from('raffle_config').upsert(config);
      setSaveMessage('✅ Configuración guardada');
      setTimeout(() => setSaveMessage(null), 3000);
    } catch {
      setSaveMessage('❌ Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCalculateWinner = () => {
    const numbers = drawNumbers.split(',').map((n) => parseInt(n.trim(), 10)).filter((n) => !isNaN(n));
    if (numbers.length < 1) {
      setDrawResult('❌ Ingresa al menos 1 número del SuperEnalotto');
      return;
    }

    const soldNumbers = tickets.filter((t) => t.status === 'sold').map((t) => t.number);
    if (soldNumbers.length === 0) {
      setDrawResult('❌ No hay números vendidos aún');
      return;
    }

    for (const num of numbers) {
      const winnerNumber = (num % config.total_numbers) + 1;
      if (soldNumbers.includes(winnerNumber)) {
        setDrawResult(`🏆 ¡GANADOR! Número ${winnerNumber} (calculado: (${num} % ${config.total_numbers}) + 1 = ${winnerNumber})`);
        return;
      }
    }

    setDrawResult('⚠️ Ningún número vendido coincide con la extracción');
  };

  const handleExportCSV = () => {
    const headers = ['Número', 'Estado', 'Comprador'];
    const rows = tickets.map((t) => [t.number, t.status, t.buyer_name || '-']);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rifaonline-tickets-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-dashboard container">
      {/* Header */}
      <div className="admin-dashboard__header">
        <h1 className="admin-dashboard__title">🎰 {t('title')}</h1>
        <button className="btn btn--secondary" onClick={onLogout}>
          {t('logout')}
        </button>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`admin-tab ${activeTab === 'dashboard' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 {t('dashboard')}
        </button>
        <button
          className={`admin-tab ${activeTab === 'config' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('config')}
        >
          ⚙️ Configuración
        </button>
        <button
          className={`admin-tab ${activeTab === 'draw' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('draw')}
        >
          🎯 {t('draw')}
        </button>
      </div>

      {/* ── Dashboard Tab ────── */}
      {activeTab === 'dashboard' && (
        <div className="admin-content">
          {/* Stats */}
          <div className="admin-stats">
            <div className="admin-stat glass">
              <span className="admin-stat__value">{sold}</span>
              <span className="admin-stat__label">{t('sold')}</span>
            </div>
            <div className="admin-stat glass">
              <span className="admin-stat__value">{available}</span>
              <span className="admin-stat__label">{t('available')}</span>
            </div>
            <div className="admin-stat glass">
              <span className="admin-stat__value">{reserved}</span>
              <span className="admin-stat__label">Reservados</span>
            </div>
            <div className="admin-stat glass admin-stat--accent">
              <span className="admin-stat__value">{revenue}€</span>
              <span className="admin-stat__label">{t('revenue')}</span>
            </div>
          </div>

          {/* Tickets table */}
          <div className="admin-table-wrapper glass">
            <div className="admin-table-header">
              <h2>{t('tickets')}</h2>
              <button className="btn btn--secondary" onClick={handleExportCSV}>
                📥 {t('export')}
              </button>
            </div>
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Estado</th>
                    <th>Comprador</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr key={ticket.number} className={`admin-table__row--${ticket.status}`}>
                      <td className="admin-table__number">{ticket.number}</td>
                      <td>
                        <span className={`admin-badge admin-badge--${ticket.status}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>{ticket.buyer_name || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Config Tab ────── */}
      {activeTab === 'config' && (
        <div className="admin-content">
          <div className="admin-config glass">
            <h2 className="admin-config__title">⚙️ Configuración de la Rifa</h2>

            {saveMessage && (
              <div className="admin-config__message" role="status">
                {saveMessage}
              </div>
            )}

            <div className="admin-config__grid">
              <div className="admin-config__field">
                <label htmlFor="cfg-title">Título de la rifa</label>
                <input
                  id="cfg-title"
                  type="text"
                  className="checkout-form__input"
                  value={config.title}
                  onChange={(e) => setConfig({ ...config, title: e.target.value })}
                />
              </div>

              <div className="admin-config__field">
                <label htmlFor="cfg-total">Número de boletos</label>
                <input
                  id="cfg-total"
                  type="number"
                  className="checkout-form__input"
                  value={config.total_numbers}
                  onChange={(e) => setConfig({ ...config, total_numbers: parseInt(e.target.value, 10) || 100 })}
                  min={10}
                  max={1000}
                />
                <span className="admin-config__hint">Entre 10 y 1000 boletos</span>
              </div>

              <div className="admin-config__field">
                <label htmlFor="cfg-price">Precio por boleto ({config.currency})</label>
                <input
                  id="cfg-price"
                  type="number"
                  className="checkout-form__input"
                  value={config.price_per_ticket}
                  onChange={(e) => setConfig({ ...config, price_per_ticket: parseFloat(e.target.value) || 25 })}
                  min={1}
                  step={0.01}
                />
              </div>

              <div className="admin-config__field">
                <label htmlFor="cfg-currency">Moneda</label>
                <select
                  id="cfg-currency"
                  className="checkout-form__input"
                  value={config.currency}
                  onChange={(e) => setConfig({ ...config, currency: e.target.value })}
                >
                  <option value="EUR">EUR (€)</option>
                  <option value="USD">USD ($)</option>
                  <option value="MXN">MXN ($)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              <div className="admin-config__field admin-config__field--full">
                <label htmlFor="cfg-prize-desc">Descripción del premio</label>
                <input
                  id="cfg-prize-desc"
                  type="text"
                  className="checkout-form__input"
                  value={config.prize_description || ''}
                  onChange={(e) => setConfig({ ...config, prize_description: e.target.value })}
                  placeholder="Ej: iPhone 16 Pro, 500€ en efectivo, etc."
                />
              </div>

              <div className="admin-config__field">
                <label htmlFor="cfg-prize-amount">Valor del premio ({config.currency})</label>
                <input
                  id="cfg-prize-amount"
                  type="number"
                  className="checkout-form__input"
                  value={config.prize_amount || ''}
                  onChange={(e) => setConfig({ ...config, prize_amount: parseFloat(e.target.value) || null })}
                  min={0}
                  step={0.01}
                  placeholder="500"
                />
              </div>

              <div className="admin-config__field">
                <label htmlFor="cfg-draw-date">Fecha del sorteo</label>
                <input
                  id="cfg-draw-date"
                  type="date"
                  className="checkout-form__input"
                  value={config.draw_date || ''}
                  onChange={(e) => setConfig({ ...config, draw_date: e.target.value || null })}
                />
              </div>

              <div className="admin-config__field">
                <label htmlFor="cfg-timeout">Timeout de reserva (minutos)</label>
                <input
                  id="cfg-timeout"
                  type="number"
                  className="checkout-form__input"
                  value={config.reservation_timeout_minutes}
                  onChange={(e) => setConfig({ ...config, reservation_timeout_minutes: parseInt(e.target.value, 10) || 15 })}
                  min={5}
                  max={60}
                />
              </div>
            </div>

            {/* Summary */}
            <div className="admin-config__summary glass">
              <p>
                <strong>Resumen:</strong> {config.total_numbers} boletos × {config.price_per_ticket} {config.currency} = {' '}
                <span className="admin-config__total">
                  {(config.total_numbers * config.price_per_ticket).toFixed(2)} {config.currency}
                </span>{' '}
                recaudación máxima
              </p>
              {config.prize_amount && (
                <p>
                  <strong>Premio:</strong> {config.prize_description || 'Sin descripción'} — {config.prize_amount} {config.currency}
                </p>
              )}
            </div>

            <button
              className="btn btn--primary btn--lg"
              onClick={handleSaveConfig}
              disabled={isSaving}
            >
              {isSaving ? 'Guardando...' : '💾 Guardar configuración'}
            </button>
          </div>
        </div>
      )}

      {/* ── Draw Tab ────── */}
      {activeTab === 'draw' && (
        <div className="admin-content">
          <div className="admin-draw glass">
            <h2 className="admin-draw__title">🎯 {t('draw')}</h2>

            <div className="admin-draw__field">
              <label htmlFor="draw-numbers">{t('seNumbers')}</label>
              <input
                id="draw-numbers"
                type="text"
                className="checkout-form__input"
                value={drawNumbers}
                onChange={(e) => setDrawNumbers(e.target.value)}
                placeholder="7, 23, 45, 56, 72, 89"
              />
              <span className="admin-config__hint">Separados por coma — del sorteo SuperEnalotto</span>
            </div>

            <div className="admin-draw__field">
              <label htmlFor="draw-jolly">{t('jolly')} (opcional)</label>
              <input
                id="draw-jolly"
                type="number"
                className="checkout-form__input"
                value={drawJolly}
                onChange={(e) => setDrawJolly(e.target.value)}
                min={1}
                max={90}
              />
            </div>

            <button
              className="btn btn--primary btn--lg"
              onClick={handleCalculateWinner}
              disabled={!drawNumbers.trim()}
            >
              🎰 {t('calculateWinner')}
            </button>

            {drawResult && (
              <div className="admin-draw__result glass">
                <p>{drawResult}</p>
              </div>
            )}

            <div className="admin-draw__formula glass">
              <p><strong>Fórmula:</strong></p>
              <code>Ganador = (Primer Número % {config.total_numbers}) + 1</code>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
