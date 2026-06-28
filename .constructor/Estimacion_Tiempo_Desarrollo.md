# Estimación de Tiempo de Desarrollo — RifaOnline

## Modelo de Trabajo
- **Par**: Humano (dirección) + Agente LLM (codificación, debugging, ejecución)
- **Sesión**: 3-4 horas de trabajo enfocado por sesión
- **Modalidad**: El humano aprueba decisiones, el agente ejecuta código

---

## Desglose por Componente

| # | Componente | Horas Estimadas | Sesiones | Dependencias |
|:--|:-----------|:---------------|:---------|:-------------|
| 1 | **Setup proyecto** (Next.js, Supabase, estructura, Design System) | 3-4h | 1 | Ninguna |
| 2 | **Base de datos** (tablas, RLS, RPCs, seed, migrations) | 3-4h | 1 | #1 |
| 3 | **Landing page + NumberGrid** (UI + Realtime) | 6-8h | 2 | #1, #2 |
| 4 | **Flujo de checkout** (formulario, reserva atómica) | 4-6h | 1-2 | #2, #3 |
| 5 | **Integración Stripe** (Checkout Session, Webhook) | 4-5h | 1-2 | #4 |
| 6 | **Integración PayPal** (Buttons, Orders API, Capture) | 4-5h | 1-2 | #4 |
| 7 | **Emails** (confirmación compra, notificación ganador) | 2-3h | 1 | #5 |
| 8 | **i18n** (ES, IT, EN — routing + traducciones) | 3-4h | 1 | #3 |
| 9 | **Página de reglas** (contenido, FAQ) | 2-3h | 1 | #8 |
| 10 | **Panel admin** (dashboard, sorteo, gestión) | 4-6h | 1-2 | #2 |
| 11 | **Mecánica del sorteo** (cálculo SuperEnalotto, UI) | 3-4h | 1 | #10 |
| 12 | **Testing** (unit, integration, E2E básico) | 4-6h | 1-2 | #1-11 |
| 13 | **Deploy + configuración producción** | 2-3h | 1 | #1-12 |
| 14 | **Polish** (animaciones, responsive, bugfixes) | 4-6h | 1-2 | #1-13 |
| 15 | **Legal** (privacy policy, disclaimer, GDPR) | 2-3h | 1 | #8 |

---

## Tiempo Total Estimado

| Métrica | Optimista | Realista | Pesimista |
|:--------|:----------|:---------|:----------|
| **Horas brutas** | 44h | 58h | 72h |
| **Sesiones** (3-4h/sesión) | 12 | 16 | 20 |
| **Días hábiles** (1 sesión/día) | 12 días | 16 días | 20 días |
| **Semanas calendario** | 2.5 sem | 3.5 sem | 4 sem |
| **Con 2 sesiones/día** | 6 días | 8 días | 10 días |

---

## Ruta Crítica (Secuencial Obligatorio)

```
Setup (#1) → DB (#2) → Landing+Grid (#3) → Checkout (#4) → Stripe (#5) → Deploy (#13)
```

### Paralelizables (una vez completado #2):
- PayPal (#6) ∥ Emails (#7)
- i18n (#8) ∥ Admin (#10)
- Reglas (#9) ∥ Legal (#15)
- Testing (#12) después de todos los anteriores

---

## Riesgos de Tiempo

| Riesgo | Impacto | Probabilidad | Mitigación |
|:-------|:--------|:-------------|:-----------|
| Configuración Stripe (webhooks, test mode) | +3-5h | Media | Usar Stripe CLI local |
| Configuración PayPal (Sandbox buggy) | +3-5h | Alta | Documentación extensa, sandbox accounts |
| RLS policies incorrectas en Supabase | +2-4h | Media | Testear cada policy individualmente |
| Edge cases en concurrencia de compra | +2-3h | Baja | RPC atómico ya diseñado |
| i18n routing con Next.js 15 | +1-2h | Baja | next-intl documentación estable |
| Aprobación cuenta Stripe (si nueva) | +1-3 días | Media | Crear cuenta ASAP |
| Verificación dominio Resend | +24h propagación DNS | Baja | Usar dominio de prueba primero |

---

## Recomendación de Sprints (Agile)

### Sprint 1 (Semana 1): Foundation
- Setup proyecto, DB, Landing con Grid, Realtime

### Sprint 2 (Semana 2): Payments & Core
- Checkout flow, Stripe, PayPal, Emails

### Sprint 3 (Semana 3): Admin & Polish
- Admin panel, Sorteo, i18n, Testing, Deploy

### Sprint 4 (Si necesario): Hardening
- Testing E2E, bugfixes, optimización, documentación legal
