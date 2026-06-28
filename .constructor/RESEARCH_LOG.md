# RESEARCH LOG — RifaOnline

## Investigaciones Realizadas

### 1. Lotería Nacional de Italia (SuperEnalotto)
- **Fecha**: 2026-04-21
- **Método**: `search_web`
- **Hallazgos**: 
  - SuperEnalotto y Lotteria Italia son juegos distintos
  - SuperEnalotto: 6 números sobre 90, extracciones 4x/semana (mar, jue, vie, sáb) a las 20:00 CET
  - Gestionado por Sisal, supervisado por ADM
  - Resultados verificables en sisal.it y lotteria-italia.it
- **Decisión**: Usar SuperEnalotto como fuente del sorteo por frecuencia y verificabilidad
- **URL**: https://www.sisal.it/superenalotto

### 2. Regulación de Rifas Online en EU
- **Fecha**: 2026-04-21
- **Método**: `search_web`
- **Hallazgos**:
  - Rifas de pago son actividad de juego regulada en la EU
  - Requieren autorización administrativa previa
  - Sanciones severas por operar sin licencia
  - Los participantes menores de edad están prohibidos
- **Decisión**: Incluir disclaimer legal prominente. La plataforma es tecnología, no operador de juego.
- **Riesgo asumido**: El usuario fue informado del riesgo legal en el Paso 0.0

### 3. Integración Stripe + PayPal con Next.js
- **Fecha**: 2026-04-21
- **Método**: `search_web`
- **Hallazgos**:
  - Stripe: Usar Server Actions para crear checkout sessions, webhooks para confirmar
  - PayPal: @paypal/react-paypal-js con PayPalButtons, createOrder + captureOrder
  - Idempotencia obligatoria en webhooks
  - Verificación de firma en webhooks
- **URLs**: https://vercel.com/docs, https://docs.stripe.com

### 4. Hosting: Vercel vs Firebase
- **Fecha**: 2026-04-21
- **Método**: `search_web`
- **Hallazgos**:
  - Vercel: Zero-config para Next.js, Hobby tier gratuito, per-seat pricing en Pro
  - Firebase: No per-seat fees, pero Next.js SSR requiere Cloud Run adicional
  - Para un MVP solo/hobby: Vercel es objetivamente superior para Next.js
- **Decisión**: Vercel Hobby tier

### 5. Supabase Concurrency (Optimistic Locking)
- **Fecha**: 2026-04-21
- **Método**: `search_web`
- **Hallazgos**:
  - PostgREST no soporta SELECT FOR UPDATE entre requests
  - Solución: Optimistic locking con columna `version`
  - Mejor: RPC functions para operaciones atómicas
  - RLS respeta Realtime (necesitar policy SELECT para recibir updates)
- **Decisión**: RPC `reserve_number()` con WHERE status='available' para atomicidad

---

## Alternativas Descartadas

| Alternativa | Razón de descarte |
|:-----------|:-----------------|
| Firebase Firestore | Peor para queries complejas, no SQL nativo, vendor lock-in |
| Vercel KV/Postgres | Más caro, menos features que Supabase free |
| MongoDB Atlas | Over-engineering para 100 rows, no realtime nativo gratuito |
| Lotteria Italia | Solo 1 extracción/año (6 enero), no práctico |
| Random.org | Requiere API key pagada para uso comercial, no tan transparente |
| Cloudflare Pages | Buen hosting pero peor DX que Vercel para Next.js |
