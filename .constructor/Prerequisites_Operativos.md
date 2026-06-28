# Prerequisites Operativos — RifaOnline

## 1. Cuentas Requeridas

| Servicio | Necesario | Costo | Estado |
|:---------|:----------|:------|:-------|
| **GitHub** | Repositorio del código | Free | ⬜ Verificar |
| **Vercel** | Hosting Frontend + Serverless | Free (Hobby) | ⬜ Crear cuenta |
| **Supabase** | Base de datos + Auth + Realtime | Free (Starter) | ⬜ Crear cuenta |
| **Stripe** | Pagos con tarjeta | Free (solo comisión) | ⬜ Crear cuenta |
| **PayPal Developer** | Pagos con PayPal | Free (solo comisión) | ⬜ Crear cuenta |
| **Resend** | Emails transaccionales | Free (100/día) | ⬜ Crear cuenta |

### Costo Total de Suscripciones: **0€/mes**

---

## 2. Herramientas de Desarrollo (CLI/SDK)

| Herramienta | Versión Mínima | Instalación |
|:------------|:---------------|:------------|
| **Node.js** | ≥ 20.x LTS | https://nodejs.org |
| **npm** | ≥ 10.x | Incluido con Node.js |
| **Git** | ≥ 2.40 | https://git-scm.com |
| **Supabase CLI** | ≥ 1.x | `npm install -g supabase` |
| **Stripe CLI** | ≥ 1.x | https://docs.stripe.com/stripe-cli |
| **Vercel CLI** (opcional) | ≥ 37.x | `npm install -g vercel` |

---

## 3. Configuraciones Previas

### 3.1 Variables de Entorno Necesarias
Crear archivo `.env.local` (NO commitear):

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID=AxxxxB...
PAYPAL_CLIENT_SECRET=ExxxxF...

# Resend
RESEND_API_KEY=re_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
ADMIN_EMAIL=admin@ejemplo.com
```

### 3.2 Supabase Setup
1. Crear proyecto en dashboard.supabase.com (región: EU Central)
2. Ejecutar script SQL de inicialización (tablas, RLS, RPCs)
3. Seed data: 100 tickets con status='available'
4. Configurar Auth: habilitar email + Google OAuth

### 3.3 Stripe Setup
1. Registrarse en dashboard.stripe.com
2. Obtener API keys (modo Test)
3. Configurar webhook endpoint con la URL del deploy
4. Crear producto/precio de 25€

### 3.4 PayPal Setup
1. Registrarse en developer.paypal.com
2. Crear app sandbox
3. Obtener Client ID y Secret
4. Crear cuentas de prueba (buyer + seller)

---

## 4. Accesos y Permisos

| Recurso | Permiso Necesario |
|:--------|:-----------------|
| GitHub Repo | Push access a `main` |
| Vercel Project | Admin |
| Supabase Project | Owner/Admin |
| Stripe Account | Account owner |
| PayPal Developer | App owner |

---

## 5. Checklist Pre-Desarrollo

- [ ] Node.js 20+ instalado
- [ ] Git configurado con SSH/HTTPS
- [ ] Cuenta GitHub con repo creado
- [ ] Cuenta Vercel creada y conectada a GitHub
- [ ] Proyecto Supabase creado (EU region)
- [ ] Cuenta Stripe creada (modo Test)
- [ ] Cuenta PayPal Developer creada
- [ ] Cuenta Resend creada
- [ ] Archivo `.env.local` configurado con todas las keys
- [ ] Supabase CLI instalado
- [ ] Stripe CLI instalado
- [ ] `.gitignore` incluye `.env.local`
