# 03 — Estrategia de Validación y Monitoreo

## 1. Plan de Testing (Resumen Ejecutivo)

Ver `Testing_Strategy.md` para detalle completo.

| Capa | Framework | Coverage Target |
|:-----|:----------|:---------------|
| Unit (70%) | Vitest | ≥ 80% líneas |
| Integration (20%) | Vitest + Supabase Local | Flujos críticos |
| E2E (10%) | Playwright | Happy paths + edge cases |

## 2. Validación Pre-Deploy

### Checks Automáticos (CI — GitHub Actions)
```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run test -- --coverage
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
```

### Checks Manuales (Pre-Release)
1. Verificar flujo de compra completo en Stripe Test Mode
2. Verificar flujo de compra completo en PayPal Sandbox
3. Verificar i18n en los 3 idiomas
4. Verificar responsive en 3 viewports
5. Verificar accesibilidad con Lighthouse
6. Verificar headers de seguridad con securityheaders.com

## 3. SLIs / SLOs

| Indicador (SLI) | Objetivo (SLO) | Herramienta |
|:-----------------|:----------------|:------------|
| Uptime | ≥ 99.5% | Vercel Status |
| LCP | < 2.5s (P75) | Vercel Web Vitals |
| FID/INP | < 200ms (P75) | Vercel Web Vitals |
| CLS | < 0.1 (P75) | Vercel Web Vitals |
| API Latency | < 500ms (P95) | Vercel Logs |
| Error Rate | < 1% | Vercel Logs |
| Payment Success Rate | ≥ 95% | Stripe/PayPal Dashboard |
| Double-purchase incidents | 0 | Custom monitoring |

## 4. Alertas

| Evento | Canal | Acción |
|:-------|:------|:-------|
| Deploy fallido | Vercel email | Investigar build logs |
| Webhook falló 3x consecutivas | Stripe Dashboard | Verificar endpoint |
| Error rate > 5% | Vercel email | Investigar logs |
| Pago disputado (chargeback) | Stripe email | Contactar comprador |

## 5. Monitoreo en Producción

### Dashboards
1. **Vercel Dashboard**: Deployments, functions, web vitals
2. **Supabase Dashboard**: Database health, auth events, realtime connections
3. **Stripe Dashboard**: Payments, refunds, disputes, webhook events
4. **PayPal Dashboard**: Orders, captures, disputes

### Healthcheck Endpoint
```
GET /api/health
Response: {
  "status": "ok",
  "database": "connected",
  "tickets_available": 72,
  "tickets_sold": 28,
  "timestamp": "2026-04-21T12:00:00Z"
}
```

## 6. Rollback Strategy

1. **Frontend**: Vercel "Instant Rollback" a deployment anterior
2. **Database**: Migrations reversibles, backups diarios automáticos (Supabase)
3. **Pagos**: Refund manual via Stripe/PayPal dashboard si error crítico
