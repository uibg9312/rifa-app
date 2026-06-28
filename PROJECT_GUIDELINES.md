# PROJECT GUIDELINES — RifaOnline
## System Prompt para IAs y Desarrolladores

---

## Identidad del Proyecto
- **Nombre**: RifaOnline
- **Tipo**: Web App — Sistema de Rifa Digital Multiplataforma
- **Clasificación**: MVP Lean / Zero Budget

## Stack Tecnológico Inmutable

| Capa | Tecnología | Notas |
|:-----|:-----------|:------|
| Frontend | Next.js 15 (App Router, TypeScript) | Vanilla CSS + Design System tokens |
| Base de Datos | Supabase (PostgreSQL) | Free Tier, RLS, Realtime, RPCs |
| Auth | Supabase Auth | Email + OAuth (Google) |
| Pagos | Stripe Checkout + PayPal Buttons | Tokenización obligatoria |
| Hosting | Vercel Hobby | Zero-config, EU Edge |
| Email | Resend | Free: 100/día |
| i18n | next-intl | ES, IT, EN |
| Validación | Zod | Schemas compartidos client/server |

## Reglas de Código

### TypeScript
- `strict: true` en `tsconfig.json`
- Interfaces explícitas para todos los modelos de datos
- No `any` — Usar `unknown` + narrowing si es necesario

### CSS
- Vanilla CSS con Custom Properties (variables)
- Mobile-first breakpoints: 320px → 768px → 1024px → 1440px
- Nomenclatura BEM adaptada: `.component__element--modifier`
- Animaciones con `@keyframes` y `transition` — No librerías extra

### Estructura de Carpetas
```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/           # i18n routing
│   │   ├── page.tsx        # Landing / Grid de números
│   │   ├── checkout/       # Flujo de compra
│   │   ├── rules/          # Reglas del sorteo
│   │   └── admin/          # Panel admin (protegido)
│   ├── api/                # API Routes
│   │   ├── webhooks/       # Stripe + PayPal webhooks
│   │   └── raffle/         # Endpoints de la rifa
│   └── layout.tsx          # Root layout
├── components/             # Componentes reutilizables
├── lib/                    # Utilidades, Supabase client, Stripe config
├── styles/                 # Design System CSS
├── messages/               # Archivos i18n (es.json, it.json, en.json)
└── types/                  # TypeScript types compartidos
```

### Git
- Rama principal: `main`
- Features: `feature/nombre-descriptivo`
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`)

## Reglas de Deployment

1. **Plataforma**: Vercel (conectado a GitHub)
2. **Entorno**: Production auto-deploy desde `main`
3. **Preview**: Cada PR genera preview URL automática
4. **Variables de entorno**: NUNCA en código. Usar Vercel Environment Variables
5. **Región**: EU (Frankfurt/Amsterdam)

## Compliance

- RGPD/GDPR: Consentimiento explícito, minimización de datos
- PCI-DSS: Cero almacenamiento de datos de tarjeta
- Disclaimer legal obligatorio: El organizador es responsable de obtener licencias
- Datos almacenados exclusivamente en regiones EU
