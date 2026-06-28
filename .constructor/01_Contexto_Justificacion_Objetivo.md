# 01 — Contexto, Justificación y Objetivo

## 1. Contexto del Problema

Un organizador necesita gestionar una rifa de 100 números (a 25€ cada uno) de forma digital, transparente y accesible desde cualquier dispositivo y país. Los participantes deben poder:
- Ver en tiempo real qué números están disponibles y cuáles ya fueron comprados
- Comprar su número de forma segura con tarjeta o PayPal
- Confiar en un mecanismo de sorteo público y verificable (no manipulable)
- Acceder a la plataforma en su idioma (español, italiano, inglés)

### Problemas que resuelve
1. **Falta de transparencia**: Las rifas tradicionales en papel no ofrecen visibilidad en tiempo real ni prueba pública del resultado
2. **Barrera geográfica**: Participantes en distintos países no pueden comprar fácilmente
3. **Doble compra**: Sin un sistema digital, dos personas podrían reclamar el mismo número
4. **Cobro fragmentado**: El organizador debe perseguir pagos uno por uno

## 2. Justificación de Negocio

| Métrica | Valor |
|:--------|:------|
| Números totales | 100 |
| Precio por número | 25€ |
| Recaudación bruta máxima | 2.500€ |
| Comisiones pago estimadas (~3%) | ~75€ |
| Recaudación neta estimada | ~2.425€ |
| Costo infraestructura mensual | 0€ (Free Tiers) |
| ROI del sistema | Positivo desde la primera venta |

### Análisis de Viabilidad
- **Técnica**: ✅ Stack moderno, probado, free tiers cubren el volumen
- **Económica**: ✅ Cero costos fijos, solo comisiones por transacción
- **Operativa**: ✅ Sistema autoservicio, mínima intervención del organizador
- **Legal**: ⚠️ Requiere disclaimer — el organizador debe obtener licencias según jurisdicción

## 3. Solución Propuesta

**RifaOnline** — Una plataforma web responsive que permite:
1. Visualizar una grilla interactiva de 100 números con estado en tiempo real
2. Seleccionar y comprar números mediante Stripe o PayPal
3. Prevenir colisiones de compra mediante bloqueo atómico en base de datos
4. Determinar el ganador de forma transparente usando el resultado del SuperEnalotto italiano
5. Notificar al ganador por email automáticamente

### Mecanismo del Sorteo (SuperEnalotto)

**¿Por qué SuperEnalotto?**
- Es la lotería nacional de Italia, gestionada por Sisal bajo supervisión de la ADM (Agenzia delle Dogane e dei Monopoli)
- Las estracciones son públicas, televisiadas y verificables en [sisal.it](https://www.sisal.it)
- Se realizan 4 veces por semana (martes, jueves, viernes y sábado a las 20:00 CET)
- Los resultados son inalterables y están registrados oficialmente

**Algoritmo de determinación del ganador:**
1. El organizador define una fecha de sorteo que coincida con una extracción del SuperEnalotto
2. Se toma el **primer número extraído** (Jolly o primer número de la combinación)
3. Se aplica la fórmula: `numero_ganador = (primer_numero_superenalotto % 100) + 1`
4. Esto produce un número entre 1 y 100, determinístico y públicamente verificable
5. Si el número resultante no fue comprado por nadie, se toma el siguiente número extraído y se repite la fórmula
6. La plataforma muestra el resultado del SuperEnalotto junto con el cálculo para total transparencia

## 4. KPIs de Éxito (SLOs)

| KPI | Objetivo |
|:----|:---------|
| Disponibilidad del sistema | ≥ 99.5% uptime |
| Tiempo de carga (LCP) | < 2.5s |
| Tasa de conversión de compra | ≥ 60% de visitantes con intención |
| Conflictos de doble compra | 0 (cero) |
| Tiempo de notificación al ganador | < 5 minutos post-resultado |
| Soporte idiomas | 3 (ES, IT, EN) |

## 5. Público Objetivo

- Comunidades en línea (grupos de WhatsApp, Telegram, redes sociales)
- Familias o amigos organizando rifas para eventos
- Pequeñas organizaciones o asociaciones
- Usuarios en España, Italia y Latinoamérica

## 6. Daños Colaterales / Análisis de Riesgos

| Riesgo | Impacto | Mitigación |
|:-------|:--------|:-----------|
| Regulación de juego | ALTO — Sanciones legales | Disclaimer legal prominente + bases legales |
| Fraude en pagos | MEDIO — Chargebacks | Stripe Radar + verificación de identidad básica |
| SuperEnalotto cambia formato | BAJO — Sorteo inoperable | Diseño modular: fuente del sorteo configurable |
| Tráfico masivo instantáneo | BAJO — 100 números = tráfico limitado | Supabase + Vercel escalan automáticamente |
| Disputa del ganador | MEDIO — Confianza | Resultado público verificable + screenshot automático |
