# MEMORIA — Constructor LTM (Long Term Memory)

## Sesión: 2026-04-21 — Proyecto RifaOnline

### Preferencias del Usuario Confirmadas
- **Presupuesto**: CERO — Solo Free Tiers, ninguna suscripción
- **Idioma de comunicación**: Español (con italiano e inglés en el producto)
- **Ecosistema**: Aceptó Vercel + Supabase (no Google Cloud para este proyecto)
- **Pagos**: Stripe + PayPal ambos requeridos

### Decisiones Arquitectónicas Exitosas
- Next.js 15 + Supabase + Vercel como stack Lean
- RPC atómico para prevenir doble compra (en lugar de optimistic locking client-side)
- SuperEnalotto como fuente de sorteo transparente
- Vanilla CSS con Design System tokens (en lugar de Tailwind)

### Reglas de Oro para Futuros Proyectos
1. Para presupuesto cero: Vercel Hobby + Supabase Free es la combinación más potente
2. Para concurrencia en Supabase: SIEMPRE usar RPC functions, no updates directos
3. Para pagos: Stripe Checkout es más simple que Stripe Elements para MVPs
4. Para i18n en Next.js 15: next-intl con subpath routing es el estándar
5. Rifas/sorteos online tienen riesgo legal alto — siempre incluir disclaimer

### APIs/Tecnologías Validadas
- Supabase Realtime funciona con RLS (necesita policy SELECT)
- Stripe webhooks requieren verificación de firma con constructEvent()
- PayPal @paypal/react-paypal-js maneja el ciclo completo en-browser
- Resend free tier: 100 emails/día, suficiente para rifas pequeñas

### Stack del Usuario
- OS: Windows
- Shell: PowerShell
- Cuenta Google: uibg931204@gmail.com
- Proyecto GCP default: memorypalace-7ecda (NO usado en este proyecto)
