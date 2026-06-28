# Testing Strategy — RifaOnline

## 1. Framework y Herramientas

| Herramienta | Propósito | Capa |
|:------------|:----------|:-----|
| **Vitest** | Unit tests + Integration tests | Base (70%) |
| **@testing-library/react** | Component tests | Base (70%) |
| **Playwright** | E2E tests | Punta (10%) |
| **Stripe CLI** | Forward webhooks localmente | Dev tooling |
| **PayPal Sandbox** | Simular pagos PayPal | Dev tooling |

---

## 2. Pirámide de Pruebas

### 2.1 Unit Tests (70% — Vitest)

| Módulo | Tests Obligatorios |
|:-------|:-------------------|
| **Cálculo ganador** | `(73 % 100) + 1 = 74`, `(100 % 100) + 1 = 1`, `(0 % 100) + 1 = 1`, cascada si no vendido |
| **Validación Zod** | Schema de reserva (nombre vacío → error, email inválido → error, número fuera de rango → error) |
| **Formateo i18n** | Textos correctos en ES/IT/EN para estados de ticket |
| **Lógica de expiración** | Reservas > 15 min → marcadas como expiradas |
| **Idempotencia webhooks** | Mismo payment_intent_id procesado 2 veces → solo 1 actualización |

### 2.2 Integration Tests (20% — Vitest + Supabase Local)

| Flujo | Tests Obligatorios |
|:------|:-------------------|
| **Reserva atómica** | 2 reservas concurrentes del mismo número → solo 1 exitosa |
| **Confirmar pago** | Reserva → confirm_payment RPC → status cambia a 'sold' |
| **Liberar reserva** | Reserva → esperar timeout → release_expired_reservations → status vuelve a 'available' |
| **Stripe webhook** | Llamar a `/api/webhooks/stripe` con evento mock → verificar cambio en DB |
| **PayPal capture** | Crear orden → capturar → verificar estado 'sold' en DB |

### 2.3 E2E Tests (10% — Playwright)

| Escenario | Pasos |
|:----------|:------|
| **Compra exitosa Stripe** | Abrir landing → click número → llenar datos → seleccionar Stripe → Stripe Test Card → verificar confirmación |
| **Compra exitosa PayPal** | Abrir landing → click número → llenar datos → seleccionar PayPal → Sandbox login → verificar confirmación |
| **Número ya vendido** | Abrir landing → click número vendido → verificar mensaje de error |
| **Cambio de idioma** | Abrir en /es → cambiar a /it → verificar textos en italiano |
| **Admin: calcular ganador** | Login admin → ingresar números SE → calcular → verificar ganador en grid |
| **Responsive** | Ejecutar todos los tests en viewport 375px (mobile) y 1440px (desktop) |

---

## 3. Escenarios Críticos — Tolerancia CERO

Estos tests DEBEN pasar antes de CUALQUIER merge a `main`:

1. **Race Condition de Compra**: Simular 10 requests concurrentes para reservar el mismo número. Exactamente 1 debe tener éxito, las otras 9 deben recibir error 409.
2. **Webhook Idempotencia**: Enviar el mismo evento de webhook 3 veces. Solo debe procesarse 1 vez.
3. **Expiración de Reserva**: Reservar un número, esperar 15+ minutos (mock de tiempo), verificar que vuelve a 'available'.
4. **Cálculo del Ganador**: Probar con todos los edge cases: primer número = 0, 1, 50, 89, 90, 100.

---

## 4. Coverage Targets

| Métrica | Objetivo |
|:--------|:---------|
| Line coverage | ≥ 80% |
| Branch coverage | ≥ 75% |
| Function coverage | ≥ 85% |
| Critical path coverage | 100% |

---

## 5. Healthcheck y Monitoreo

### Endpoint de Healthcheck
```
GET /api/health → { status: "ok", db: "connected", timestamp: "..." }
```

### SLIs/SLOs

| SLI | SLO | Medición |
|:----|:----|:---------|
| Availability | ≥ 99.5% | Vercel status |
| Latency P50 | < 200ms | Vercel analytics |
| Latency P99 | < 2s | Vercel analytics |
| Error rate | < 1% | Vercel logs |
| LCP | < 2.5s | Vercel Web Vitals |

---

## 6. Comandos de Ejecución

```bash
# Unit + Integration tests
npm run test

# Unit tests en modo watch
npm run test:watch

# Coverage report
npm run test:coverage

# E2E tests (requiere app corriendo)
npm run test:e2e

# Stripe webhook local forwarding
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```
