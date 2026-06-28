'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import './checkout.css';

interface CheckoutPageClientProps {
  locale: string;
}

export default function CheckoutPageClient({ locale }: CheckoutPageClientProps) {
  const t = useTranslations('checkout');
  const tError = useTranslations('error');
  const searchParams = useSearchParams();
  const number = parseInt(searchParams.get('number') || '0', 10);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFormValid = name.length >= 2 && email.includes('@') && consent && number >= 1 && number <= 100;

  const handleStripeCheckout = async () => {
    if (!isFormValid) return;
    setIsProcessing(true);
    setError(null);

    try {
      const res = await fetch('/api/raffle/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          number,
          buyer_name: name,
          buyer_email: email,
          payment_provider: 'stripe',
          locale,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || tError('generic'));
        setIsProcessing(false);
        return;
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setError(tError('generic'));
      setIsProcessing(false);
    }
  };

  if (number < 1 || number > 100) {
    return (
      <>
        <Header locale={locale} />
        <main className="checkout-page container">
          <div className="checkout-error glass">
            <p>{tError('invalidData')}</p>
            <a href={`/${locale}`} className="btn btn--primary">
              ← {t('back')}
            </a>
          </div>
        </main>
        <Footer locale={locale} />
      </>
    );
  }

  return (
    <>
      <Header locale={locale} />
      <main className="checkout-page container">
        <a href={`/${locale}`} className="checkout-back">
          ← {t('back')}
        </a>

        <div className="checkout-layout">
          {/* Selected number card */}
          <div className="checkout-number-card glass">
            <span className="checkout-number-card__label">{t('title')}</span>
            <span className="checkout-number-card__number">#{number}</span>
            <span className="checkout-number-card__price">25€</span>
          </div>

          {/* Form */}
          <div className="checkout-form glass">
            <h2 className="checkout-form__title">{t('yourDetails')}</h2>

            {error && (
              <div className="checkout-form__error" role="alert">
                {error}
              </div>
            )}

            <div className="checkout-form__field">
              <label htmlFor="name" className="checkout-form__label">
                {t('fullName')}
              </label>
              <input
                id="name"
                type="text"
                className="checkout-form__input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mario Rossi"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
              />
            </div>

            <div className="checkout-form__field">
              <label htmlFor="email" className="checkout-form__label">
                {t('email')}
              </label>
              <input
                id="email"
                type="email"
                className="checkout-form__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mario@example.com"
                required
                maxLength={255}
                autoComplete="email"
              />
              <p className="checkout-form__hint">{t('emailHint')}</p>
            </div>

            <label className="checkout-form__consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>{t('consent')}</span>
            </label>

            <h3 className="checkout-form__payment-title">{t('choosePayment')}</h3>

            <div className="checkout-form__actions">
              <button
                className="btn btn--primary btn--lg checkout-form__stripe-btn"
                onClick={handleStripeCheckout}
                disabled={!isFormValid || isProcessing}
              >
                {isProcessing ? t('processing') : `💳 ${t('card')}`}
              </button>

              {/* PayPal button placeholder - will be replaced with PayPal SDK */}
              <button
                className="btn btn--secondary btn--lg checkout-form__paypal-btn"
                disabled={!isFormValid || isProcessing}
              >
                PayPal
              </button>
            </div>

            <p className="checkout-form__secure">🔒 {t('secure')}</p>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
