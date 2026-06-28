# 05 — Plan de Despliegue y Hosting

## 1. Arquitectura de Despliegue

```
GitHub (main)
    │
    ▼ (auto-deploy on push)
Vercel (Hobby Tier)
    ├── Next.js 15 SSR/ISR
    ├── Edge Middleware (rate limiting, i18n)
    ├── Serverless Functions (API Routes)
    └── Static Assets (CDN global)

Supabase (Free Tier)
    ├── PostgreSQL (eu-central-1 Frankfurt)
    ├── Auth (email + OAuth)
    ├── Realtime (WebSocket subscriptions)
    └── Edge Functions (si se necesita cron)
```

## 2. Entornos

| Entorno | Trigger | Base de Datos | Url |
|:--------|:--------|:-------------|:----|
| **Development** | `localhost:3000` | Supabase local (supabase start) | http://localhost:3000 |
| **Preview** | Pull Request a `main` | Supabase staging (branch DB) | Vercel Preview URL |
| **Production** | Merge a `main` | Supabase production | rifaonline.vercel.app |

## 3. Variables de Entorno (Vercel)

| Variable | Entorno | Descripción |
|:---------|:--------|:------------|
| `NEXT_PUBLIC_SUPABASE_URL` | All | URL pública del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | All | Clave anon de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Clave de servicio (admin) |
| `STRIPE_SECRET_KEY` | Server only | Clave secreta de Stripe |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | All | Clave publicable de Stripe |
| `STRIPE_WEBHOOK_SECRET` | Server only | Secreto para verificar webhooks |
| `PAYPAL_CLIENT_ID` | All | Client ID de PayPal |
| `PAYPAL_CLIENT_SECRET` | Server only | Secret de PayPal |
| `RESEND_API_KEY` | Server only | API key de Resend |
| `ADMIN_EMAIL` | Server only | Email del administrador |

### Seguridad de variables
- Variables sin `NEXT_PUBLIC_` → NUNCA expuestas al browser
- En Vercel: configurar per-environment (production vs preview vs development)
- NUNCA commitear `.env.local` al repositorio

## 4. Pasos de Despliegue Inicial

### 4.1 Supabase
```bash
# 1. Crear proyecto en supabase.com (región: EU Central - Frankfurt)
# 2. Ejecutar migrations
supabase db push

# 3. Crear las funciones RPC
# (incluidas en las migrations)

# 4. Configurar RLS policies
# (incluidas en las migrations)

# 5. Seed inicial (100 tickets)
supabase db seed
```

### 4.2 Stripe
```bash
# 1. Crear cuenta en stripe.com
# 2. Obtener API keys (Test mode primero)
# 3. Configurar webhook endpoint:
#    URL: https://rifaonline.vercel.app/api/webhooks/stripe
#    Events: checkout.session.completed
# 4. Guardar webhook secret
```

### 4.3 PayPal
```bash
# 1. Crear cuenta developer en developer.paypal.com
# 2. Crear App (Sandbox primero)
# 3. Obtener Client ID y Secret
# 4. Configurar webhook:
#    URL: https://rifaonline.vercel.app/api/webhooks/paypal
#    Events: CHECKOUT.ORDER.APPROVED, PAYMENT.CAPTURE.COMPLETED
```

### 4.4 Vercel
```bash
# 1. Conectar repo GitHub
# 2. Configurar variables de entorno
# 3. Deploy automático desde `main`

# Framework: Next.js (auto-detectado)
# Build Command: next build
# Output Directory: .next
# Install Command: npm install
```

### 4.5 Resend
```bash
# 1. Crear cuenta en resend.com
# 2. Verificar dominio o usar dominio de prueba
# 3. Obtener API key
```

## 5. Estrategia de Zero-Downtime

- **Vercel Atomic Deployments**: Cada deploy es atómico — no hay ventana de downtime
- **Supabase Migrations**: Las migrations de DB son aditivas — no se borran columnas sin migración inversa primero
- **Rollback**: Vercel permite revertir a cualquier deploy anterior con 1 click

## 6. CDN y Performance

| Asset | Estrategia |
|:------|:-----------|
| HTML (SSR) | Vercel Edge Network, ISR revalidate 10s |
| CSS/JS | Hashed filenames, immutable cache |
| Imágenes | Next.js Image optimization, WebP automatic |
| Fonts | `next/font` con preload, self-hosted subset |

## 7. Monitoreo Post-Deploy

- **Vercel Analytics**: Web Vitals automáticos (LCP, FID, CLS)
- **Vercel Logs**: Logs de funciones serverless en tiempo real
- **Supabase Dashboard**: Queries, connections, auth events
- **Stripe Dashboard**: Pagos, disputas, webhooks
- **Uptime**: Vercel Status Page + healthcheck endpoint
