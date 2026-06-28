# 02 — Propuesta de Software y Librerías

## 1. Stack Tecnológico Detallado

### Frontend

| Paquete | Versión | Propósito | Costo |
|:--------|:--------|:----------|:------|
| `next` | ^15.2.x | Framework fullstack, App Router, Server Actions | 0€ |
| `react` | ^19.x | UI Library | 0€ |
| `react-dom` | ^19.x | React DOM renderer | 0€ |
| `next-intl` | ^4.x | i18n routing y traducciones | 0€ |
| `zod` | ^3.x | Validación de schemas (client + server) | 0€ |
| `@stripe/stripe-js` | ^5.x | Stripe client-side SDK | 0€ |
| `@stripe/react-stripe-js` | ^3.x | Stripe Elements para React | 0€ |
| `@paypal/react-paypal-js` | ^8.x | PayPal Buttons SDK | 0€ |
| `@supabase/supabase-js` | ^2.x | Cliente Supabase (auth + db + realtime) | 0€ |
| `@supabase/ssr` | ^0.5.x | Helpers SSR para Supabase + Next.js | 0€ |
| `sonner` | ^2.x | Toast notifications (lightweight) | 0€ |
| `gsap` | ^3.12.x | Animaciones avanzadas: stagger, timeline, ScrollTrigger | 0€ (Standard License, gratis para uso no comercial y uso estándar) |

### Backend / Serverless

| Componente | Tecnología | Propósito | Costo |
|:-----------|:-----------|:----------|:------|
| API Routes | Next.js Route Handlers | Webhooks, endpoints protegidos | 0€ (Vercel) |
| Server Actions | Next.js Server Actions | Lógica de negocio server-side | 0€ |
| `stripe` (Node) | ^17.x | SDK servidor para crear sessions | 0€ |
| Base de Datos | Supabase PostgreSQL | Persistencia, RLS, Realtime, RPCs | 0€ Free Tier |
| Auth | Supabase Auth | Login email/OAuth | 0€ |
| Email | Resend SDK | Notificación ganador | 0€ (100/día) |

### DevDependencies

| Paquete | Propósito |
|:--------|:----------|
| `typescript` ^5.x | Type safety |
| `eslint` + `eslint-config-next` | Linting |
| `vitest` ^3.x | Unit testing |
| `@testing-library/react` | Component testing |
| `playwright` ^1.x | E2E testing |

---

## 2. Arquitectura del Sistema

### Patrón: Monolito Modular (Next.js Fullstack)

Justificación: Con solo 100 números y un flujo de compra lineal, un monolito Next.js con Server Actions es la arquitectura más eficiente. No hay necesidad de microservicios separados.

### Flujo de Datos Principal

```
[Usuario] → [Next.js Frontend]
                ↓ (Server Actions)
            [Lógica de Negocio]
                ↓ (Supabase Client)
            [PostgreSQL + RLS]
                ↓ (Realtime)
            [Actualización en vivo → todos los clientes]
```

### Flujo de Compra

```
1. Usuario selecciona número disponible
2. Server Action: reserva atómica (RPC PostgreSQL)
   → UPDATE tickets SET status='reserved', reserved_by=user_id
     WHERE number=X AND status='available'
   → Si 0 rows affected → número ya tomado → error
3. Redirect a Stripe Checkout / PayPal
4. Webhook confirma pago
   → UPDATE tickets SET status='sold', paid_at=now()
5. Supabase Realtime notifica a todos los clientes
6. Si pago no se confirma en 15 min → cronjob libera reserva
```

### Flujo del Sorteo

```
1. Organizador define fecha de sorteo (debe coincidir con SuperEnalotto)
2. Post-extracción: Admin ingresa los números del SuperEnalotto
3. Sistema calcula: ganador = (primer_numero % 100) + 1
4. Si el número resultante no está vendido → usar siguiente número
5. Marcar ticket ganador → enviar email → mostrar en UI
```

---

## 3. Módulos del Sistema

### 3.1 Módulo de Grilla de Números
- **Componente**: `<NumberGrid />`
- **Datos**: Suscripción Realtime a tabla `tickets`
- **Estados**: available | reserved | sold | winner
- **Animaciones**: Scale-in al cargar, pulse en reservados, glow en ganador

### 3.2 Módulo de Compra/Checkout
- **Componente**: `<CheckoutFlow />`
- **Paso 1**: Formulario datos del comprador (nombre, email)
- **Paso 2**: Selección de método de pago (Stripe / PayPal)
- **Paso 3**: Procesamiento (redirect a Stripe Checkout o PayPal inline)
- **Paso 4**: Confirmación de compra + email

### 3.3 Módulo de Webhooks
- **Stripe**: `/api/webhooks/stripe` — Verifica firma, confirma pago
- **PayPal**: `/api/webhooks/paypal` — Verifica evento, confirma pago
- **Idempotencia**: Ambos handlers verifican `payment_intent_id` / `order_id` contra DB antes de procesar

### 3.4 Módulo de Administración
- **Ruta**: `/admin` — Protegida por Supabase Auth + RLS (role=admin)
- **Funciones**: Ver dashboard, ingresar resultado SuperEnalotto, determinar ganador, exportar datos

### 3.5 Módulo de Sorteo
- **Componente**: `<DrawResult />`
- **Datos**: Números del SuperEnalotto ingresados por admin
- **Cálculo**: Determinístico, mostrado paso a paso con animación
- **Verificación**: Link directo a resultados oficiales de sisal.it

### 3.6 Módulo i18n
- **Routing**: `/es/`, `/it/`, `/en/` (subpath routing)
- **Archivos**: `messages/es.json`, `messages/it.json`, `messages/en.json`
- **Detección**: Basada en `Accept-Language` header del navegador

---

## 4. Estrategia de Caché y Performance

| Capa | Estrategia |
|:-----|:-----------|
| Página principal | ISR (Incremental Static Regeneration) — revalidar cada 10s |
| Grid de números | Supabase Realtime (no cache — siempre en vivo) |
| Páginas estáticas (rules, privacy) | Static Generation |
| Imágenes | Next.js Image optimization + Vercel CDN |

### ¿Por qué NO Redis/Memcached?

**Justificación técnica explícita:**
- El dataset completo son exactamente **100 rows** (~5KB de datos). No hay carga de lectura que justifique una capa intermedia de caché.
- **ISR (revalidate: 10s)** sirve la página desde CDN global, evitando queries repetitivas a la DB para visitantes pasivos.
- **Supabase Realtime** elimina la necesidad de polling: los clientes activos reciben actualizaciones por WebSocket push, sin roundtrips HTTP.
- Añadir Redis supondría: (1) un servicio adicional que mantener, (2) lógica de invalidación de caché, (3) posible inconsistencia entre caché y DB durante la ventana de TTL — todo esto para 100 rows.
- **Conclusión**: ISR + Realtime cubren exactamente los dos patrones de acceso (visitantes pasivos y compradores activos). Redis sería over-engineering puro.

### Autenticación y JWT

**Supabase Auth** gestiona la autenticación usando:
- **JWT firmados con HS256** (HMAC-SHA256) internamente para access tokens
- **Refresh tokens** con rotación automática
- **Justificación HS256 vs RS256**: Supabase usa HS256 porque el signing secret es compartido solo entre Supabase Auth y PostgreSQL (mismo sistema). RS256 se justifica cuando hay múltiples servicios independientes que necesitan verificar tokens sin compartir secretos. En nuestro monolito Next.js + Supabase, HS256 es criptográficamente seguro y más eficiente.
- **HttpOnly cookies**: `@supabase/ssr` gestiona tokens en cookies HttpOnly + Secure + SameSite=Lax
- **Rotación**: Access tokens de corta duración (1 hora), refresh tokens rotados en cada uso

---

## 5. Seguridad

### Concurrencia — Compra Atómica
```sql
-- RPC Function: reserve_number
CREATE OR REPLACE FUNCTION reserve_number(
  p_number INTEGER,
  p_user_id UUID,
  p_user_name TEXT,
  p_user_email TEXT
)
RETURNS BOOLEAN AS $$
DECLARE
  rows_affected INTEGER;
BEGIN
  UPDATE tickets 
  SET 
    status = 'reserved',
    reserved_by = p_user_id,
    buyer_name = p_user_name,
    buyer_email = p_user_email,
    reserved_at = NOW(),
    version = version + 1
  WHERE 
    number = p_number 
    AND status = 'available';
  
  GET DIAGNOSTICS rows_affected = ROW_COUNT;
  RETURN rows_affected > 0;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### Rate Limiting
- Vercel edge middleware: Limitar a 10 requests/minuto por IP en endpoints de compra
- Supabase RLS: Usuarios solo pueden leer tickets, no modificar directamente

### Validación
- Zod schemas compartidos entre client y server
- Input sanitization en todos los Server Actions
- CSRF protection nativa de Next.js Server Actions

---

## 6. Dependencias Externas y URLs de Referencia

| Servicio | Documentación | Free Tier |
|:---------|:-------------|:----------|
| Supabase | https://supabase.com/docs | 500MB DB, 1GB storage, 50K MAU |
| Vercel | https://vercel.com/docs | 100GB BW, 6000 min builds |
| Stripe | https://docs.stripe.com | Solo comisión por transacción |
| PayPal | https://developer.paypal.com | Solo comisión por transacción |
| Resend | https://resend.com/docs | 100 emails/día |
| next-intl | https://next-intl.dev | Open Source |
| SuperEnalotto | https://www.sisal.it/superenalotto | Resultados públicos |
