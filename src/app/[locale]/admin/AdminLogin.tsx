'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import './admin.css';

interface AdminLoginProps {
  onLogin: (email: string, password: string) => Promise<boolean>;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const t = useTranslations('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const success = await onLogin(email, password);
      if (!success) {
        setError('Credenciales inválidas');
      }
    } catch {
      setError('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login glass" onSubmit={handleSubmit}>
        <div className="admin-login__header">
          <span className="admin-login__icon" aria-hidden="true">🔐</span>
          <h1 className="admin-login__title">{t('title')}</h1>
        </div>

        {error && (
          <div className="admin-login__error" role="alert">
            {error}
          </div>
        )}

        <div className="admin-login__field">
          <label htmlFor="admin-email">Email</label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@rifaonline.com"
            required
            autoComplete="email"
            className="checkout-form__input"
          />
        </div>

        <div className="admin-login__field">
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            minLength={6}
            autoComplete="current-password"
            className="checkout-form__input"
          />
        </div>

        <button
          type="submit"
          className="btn btn--primary btn--lg admin-login__btn"
          disabled={isLoading || !email || !password}
        >
          {isLoading ? '...' : t('login')}
        </button>
      </form>
    </div>
  );
}
