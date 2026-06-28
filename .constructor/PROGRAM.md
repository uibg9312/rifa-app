# CONTRATO INMUTABLE — PROGRAM.md
## Proyecto: RifaOnline (Sistema de Rifa Digital Multiplataforma)
## Fecha: 2026-04-21
## Clasificación: Lean / Presupuesto Cero Suscripciones

---

## RESTRICCIONES DE COMPLEJIDAD (REC) — INNEGOCIABLES

### Presupuesto
- **Tipo**: Lean/Optimizado — Zero Budget (Free Tiers exclusivamente)
- **Costo mensual máximo permitido en infraestructura**: 0€ (CERO)
- **Costo por herramientas/suscripciones**: 0€ (CERO)
- **Recaudación total del sistema**: 100 números × 25€ = 2.500€

### Límites Arquitectónicos Estrictos
- **Máximo 1 base de datos**: Supabase (PostgreSQL) — Free Tier
- **Máximo 1 framework frontend**: Next.js 15 (App Router)
- **Hosting**: Vercel Hobby Tier (gratuito)
- **PROHIBIDO**: Kubernetes, Docker en producción, multi-contenedor, servidores dedicados
- **OBLIGATORIO**: PaaS/Serverless exclusivamente
- **Máximo 1 servicio de autenticación**: Supabase Auth (integrado)

### Límites de Pagos
- **Stripe**: Free (0€/mes, comisión solo por transacción: 1.5% + 0.25€ EU)
- **PayPal**: Free (0€/mes, comisión solo por transacción: ~3.49% + 0.49€)
- **PROHIBIDO**: Almacenar PAN/CVV/datos de tarjeta — Solo tokenización via iframe/Elements

### Compliance
- **RGPD**: Privacy by Design obligatorio
- **PCI-DSS**: Scope Reduction via pasarelas certificadas (Stripe Elements, PayPal Buttons)
- **Jurisdicción**: Multi-país EU, disclaimer legal obligatorio sobre licencias de juego
- **Soberanía datos**: Regiones EU (Supabase eu-central-1, Vercel EU edge)

### Mecanismo de Sorteo
- **Vinculado a**: SuperEnalotto — Estrazione italiana, resultados públicos verificables
- **Frecuencia**: 4 estracciones/semana (mar, jue, vie, sáb) a las 20:00 CET
- **Transparencia**: Se usa el PRIMER número extraído del SuperEnalotto como número ganador (mapeado 1-100 via módulo)

---

## DIRECTRICES TECNOLÓGICAS INMUTABLES

| Componente | Tecnología | Versión | Free Tier |
|:---|:---|:---|:---|
| Frontend | Next.js | 15.x (App Router) | ✅ |
| Base de Datos | Supabase (PostgreSQL) | Latest | ✅ 500MB, 50K rows |
| Auth | Supabase Auth | Integrado | ✅ 50K MAU |
| Hosting | Vercel | Hobby | ✅ 100GB BW |
| Pagos | Stripe + PayPal | Latest APIs | ✅ Solo comisión |
| Realtime | Supabase Realtime | Integrado | ✅ |
| Email | Resend | Free | ✅ 100/día |
| i18n | next-intl | Latest | ✅ Open Source |

---

## REGLAS DE ORO PARA AGENTES EJECUTORES

1. Todo código DEBE usar TypeScript estricto
2. CSS con Vanilla CSS + Custom Properties (Design System)
3. NUNCA almacenar datos de tarjeta
4. Concurrencia en compra de números: RPC atómico en PostgreSQL con optimistic locking
5. Todos los textos en producción — CERO Lorem Ipsum
6. Responsive-first: Mobile → Tablet → Desktop
7. i18n: ES, IT, EN como mínimo
8. TODOS los endpoints validados con Zod
