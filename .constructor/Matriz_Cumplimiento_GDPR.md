# Matriz de Cumplimiento GDPR — RifaOnline

## 1. Principios RGPD Aplicados

| Principio | Implementación | Estado |
|:----------|:---------------|:-------|
| **Licitud, lealtad y transparencia** | Política de privacidad en 3 idiomas, bases legales claras | ✅ Diseñado |
| **Limitación de la finalidad** | Datos solo usados para gestión de la rifa y notificaciones | ✅ Diseñado |
| **Minimización de datos** | Solo se recopila: nombre, email. No fecha nacimiento, no género, no dirección | ✅ Diseñado |
| **Exactitud** | El usuario proporciona los datos directamente | ✅ Por diseño |
| **Limitación del plazo** | Retención: 6 meses post-sorteo, luego eliminación automática | ✅ Diseñado |
| **Integridad y confidencialidad** | TLS en tránsito, emails no almacenados en logs, IPs hasheadas | ✅ Diseñado |
| **Responsabilidad proactiva** | Tabla `gdpr_consents` para audit trail de consentimientos | ✅ Diseñado |

---

## 2. Privacy by Design — Arquitectura

### 2.1 Datos Recopilados (Minimización Estricta)

| Dato | Necesidad | Base Legal | Almacenamiento |
|:-----|:----------|:-----------|:---------------|
| Nombre completo | Identificar comprador | Ejecución de contrato | Supabase PostgreSQL (EU) |
| Email | Confirmación + notificación ganador | Ejecución de contrato | Supabase PostgreSQL (EU) |
| IP (hash SHA256) | Prevención de fraude | Interés legítimo | Supabase PostgreSQL (EU) |
| Consentimiento GDPR | Registro de aceptación | Obligación legal | Tabla `gdpr_consents` |
| Datos de pago | Procesar transacción | Ejecución de contrato | **NO almacenados** — Stripe/PayPal |

### Datos NO recopilados (PROHIBIDOS en el schema):
- ❌ Fecha de nacimiento
- ❌ Género
- ❌ Dirección postal
- ❌ Número de teléfono
- ❌ Datos de tarjeta de crédito (PAN, CVV, etc.)

### 2.2 Privacy by Default
- Los campos opcionales no existen — solo nombre y email
- No hay tracking analítico pre-consentimiento
- No se cargan cookies de terceros sin aceptación explícita
- No hay marketing sin opt-in explícito

---

## 3. Consentimiento Explícito

### 3.1 Flujo de Consentimiento
```
1. Usuario llega a checkout
2. Checkbox obligatorio (NO pre-marcado): 
   "Acepto las reglas de la rifa y la política de privacidad"
3. Al marcar y proceder al pago:
   → INSERT INTO gdpr_consents (user_identifier, consent_type, granted, ip_hash, granted_at)
   → Se registran: 'privacy_policy' y 'terms' como tipos de consentimiento
4. El pago NO procede sin consentimiento registrado
```

### 3.2 Sin Google Consent Mode
- No se usan herramientas de analítica (GA4, Meta Pixel) en el MVP
- Si se añaden en el futuro: implementar Google Consent Mode v2 con banner de cookies
- **Por ahora: CERO tracking = CERO riesgo de cookies intrusivas**

---

## 4. Derechos del Interesado (Art. 15-22 RGPD)

| Derecho | Mecanismo |
|:--------|:----------|
| **Acceso** (Art. 15) | Email a la dirección del responsable para solicitar datos |
| **Rectificación** (Art. 16) | Email al responsable |
| **Supresión** (Art. 17) | Endpoint o solicitud manual — soft delete, luego hard delete a 30 días |
| **Portabilidad** (Art. 20) | Exportación JSON de datos del comprador |
| **Oposición** (Art. 21) | No aplica marketing sin opt-in previo |

### Implementación técnica del Derecho al Olvido
```sql
-- Pseudonimización (para tickets históricos que deben mantenerse)
UPDATE tickets 
SET buyer_name = 'REDACTED', 
    buyer_email = 'REDACTED',
    reserved_by = NULL
WHERE buyer_email = 'usuario@ejemplo.com';

-- Eliminación de consentimientos
DELETE FROM gdpr_consents 
WHERE user_identifier = 'hash_del_email';
```

---

## 5. Sub-Procesadores (Art. 28 RGPD)

| Sub-procesador | Datos que recibe | Región | DPA |
|:---------------|:-----------------|:-------|:----|
| **Supabase** | Nombre, email, IP hash | EU (Frankfurt) | ✅ DPA disponible |
| **Stripe** | Datos de pago (tokenizados) | EU | ✅ PCI DSS Level 1 |
| **PayPal** | Datos de pago | EU/Global | ✅ DPA disponible |
| **Vercel** | Requests HTTP (sin PII en logs) | EU Edge | ✅ DPA disponible |
| **Resend** | Email del destinatario | EU | ✅ DPA disponible |

---

## 6. Soberanía del Dato

- **Base de datos**: Supabase proyecto en `eu-central-1` (Frankfurt)
- **Hosting**: Vercel con EU Edge priority
- **Stripe**: Configurar cuenta en modo EU
- **Transferencias internacionales**: No se envían datos fuera de la EU/EEE
- **Logs**: IPs hasheadas con SHA256, no se almacenan IPs crudas

---

## 7. Seguridad Técnica (Art. 32 RGPD)

| Medida | Implementación |
|:-------|:---------------|
| Cifrado en tránsito | TLS 1.3 (Vercel + Supabase) |
| Cifrado en reposo | Supabase: cifrado AES-256 por defecto |
| Control de acceso | RLS (Row Level Security) en todas las tablas |
| Autenticación admin | Supabase Auth + rol admin |
| Rate limiting | Edge middleware: 10 req/min por IP en checkout |
| Input validation | Zod schemas en todos los endpoints |
| CSRF | Protección nativa de Next.js Server Actions |
| XSS | React auto-escaping + CSP headers |
| SQL Injection | Supabase client usa queries parametrizadas |

---

## 8. Retención y Eliminación

| Categoría | Retención | Post-retención |
|:----------|:----------|:---------------|
| Tickets (datos de comprador) | 6 meses post-sorteo | Pseudonimización automática |
| Consentimientos GDPR | 3 años (obligación legal) | Hard delete |
| Logs de pago (IDs de transacción) | 5 años (obligación fiscal) | Mantenidos sin PII |
| Datos del sorteo | Indefinido (transparencia) | Públicos, sin PII |
