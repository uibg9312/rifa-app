# 🚨 MANDATO BLOQUEANTE — LEER ANTES DE TOCAR CÓDIGO 🚨

## Proyecto: RifaOnline — Sistema de Rifa Digital Multiplataforma
## Fecha de creación: 2026-04-21

---

## INSTRUCCIONES PARA CUALQUIER AGENTE O DESARROLLADOR

**ANTES de escribir una sola línea de código, DEBES leer los siguientes archivos en ESTE orden:**

### 1. Contrato Inmutable
- 📄 `.constructor/PROGRAM.md` — Restricciones de complejidad, stack definido, reglas innegociables

### 2. Directrices del Proyecto  
- 📄 `PROJECT_GUIDELINES.md` — System Prompt del proyecto, reglas de estilo y deployment

### 3. Registro de Despliegues
- 📄 `.constructor/DEPLOY_REGISTRY.md` — Log inmutable de cada deploy realizado

### 4. Arquitectura y Diseño
- 📄 `.constructor/01_Contexto_Justificacion_Objetivo.md` — Qué y por qué
- 📄 `.constructor/02_Propuesta_Software_y_Librerias.md` — Stack técnico detallado
- 📄 `.constructor/Arquitectura_Sistema.mermaid` — Diagrama de arquitectura
- 📄 `.constructor/Esquemas_Base_Datos.json` — Esquemas de PostgreSQL/Supabase
- 📄 `.constructor/OpenAPI_Spec.yaml` — Contrato API-First

### 5. Diseño Visual y Textos
- 📄 `.constructor/Design_System.css` — Variables CSS, paleta, tipografía
- 📄 `.constructor/04_Copywriting_y_Textos.md` — Textos finales de la app
- 📄 `.constructor/Wireframes_y_Componentes.md` — Mapas de UI

### 6. Compliance y Seguridad
- 📄 `.constructor/Matriz_Cumplimiento_GDPR.md` — RGPD y privacy
- 📄 `.constructor/05_Plan_Despliegue_y_Hosting.md` — Infraestructura

### 7. Testing
- 📄 `.constructor/Testing_Strategy.md` — Estrategia de pruebas
- 📄 `.constructor/03_Estrategia_Validacion_Monitoreo.md` — Monitoreo y SLOs

---

## REGLAS CRÍTICAS

1. **NO modifiques el stack** definido en `PROGRAM.md` sin autorización explícita del usuario
2. **NO almacenes datos de tarjeta** — Solo tokenización via Stripe Elements / PayPal Buttons
3. **NO uses Lorem Ipsum** — Todo texto debe ser real y orientado a conversión
4. **Concurrencia**: La compra de números DEBE usar RPC atómico en PostgreSQL
5. **i18n obligatorio**: ES, IT, EN en toda la interfaz
6. **Responsive-first**: Mobile → Tablet → Desktop
7. **RGPD**: Privacy by Design, consentimientos explícitos, soberanía de datos EU

---

## CONTEXTO RÁPIDO

Sistema de rifa digital con 100 números a 25€ cada uno. El sorteo se vincula al SuperEnalotto italiano (resultado público verificable). Los participantes compran números online (Stripe/PayPal), ven en tiempo real qué números están disponibles/vendidos, y el ganador se determina automáticamente al mapear el primer número del SuperEnalotto al rango 1-100.
