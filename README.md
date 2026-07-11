# 🎟️ RifaOnline

> Showcase de arquitectura frontend enterprise: plataforma de rifas multilingüe con diseño de alta gama.

Aplicación web construida con **Next.js 15** que demuestra una arquitectura frontend completa para una plataforma de rifas online: grid de 100 números, checkout multilenguaje, panel de administración y un algoritmo de sorteo determinista verificable. La interfaz, el sistema de diseño y la arquitectura están totalmente implementados.

> ⚠️ **Estado del proyecto:** Este es un **showcase frontend / arquitectura**. Las integraciones de backend (Stripe, PayPal, Supabase) están esqueletizadas con datos simulados (*mocks*) — el frontend es totalmente funcional, pero no procesa pagos reales ni persiste datos.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-61dafb)
![i18n](https://img.shields.io/badge/i18n-ES%20%2F%20IT%20%2F%20EN-blue)

## ✨ Características (implementadas)

- **🌍 Multilingüe** — Español, italiano e inglés con `next-intl` y routing por locale.
- **🎨 Sistema de diseño completo** — Tema "Fortuna Elegante" (azul noche + dorado) con tokens de spacing, tipografía, sombras, radii, z-index y breakpoints. Glassmorphism, gradientes y animaciones (hover, scale, pulse, glow).
- **🏛️ Arquitectura Atomic Design** — Componentes organizados en átomos, moléculas y organismos con exports tipo *barrel*.
- **🎫 Grid de rifas interactivo** — Vista de 100 números con selección visual.
- **💳 Flujo de checkout** — Formulario de compra con validación Zod v4 (frontend completo; la pasarela de pago es mock).
- **📊 Panel de administración** — Login + gestión de tickets.
- **🎰 Algoritmo de sorteo verificable** — Basado en los números del sorteo SuperEnalotto para un resultado determinista y públicamente auditable.
- **📧 Plantillas de email** — Integración Resend (esqueleto).
- **🎬 Animaciones** — Entrada escalonada con GSAP.

## 🛠️ Stack técnico

| Tecnología | Rol |
|---|---|
| **Next.js 15** (App Router, Turbopack) | Framework full-stack |
| **React 19** | UI |
| **next-intl** | Internacionalización (ES/IT/EN) |
| **Zod v4** | Validación de schemas |
| **GSAP** | Animaciones |
| **CSS personalizado** | Sistema de diseño (sin Tailwind) |
| **Supabase / Stripe / PayPal / Resend** | Integraciones backend (esqueletizadas) |

## 🚀 Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno (opcional para el showcase frontend)
cp .env.example .env.local
#    Rellena .env.local si quieres conectar servicios reales

# 3. Servidor de desarrollo
npm run dev

# 4. Build de producción
npm run build
```

> 💡 El frontend funciona sin configurar `.env.local` usando los datos simulados incluidos.

## 📐 Qué demuestra este proyecto

Este showcase evidencia capacidad para:

- **Diseñar sistemas de diseño** robustos y consistentes desde cero (CSS nativo + design tokens).
- **Estructurar apps escalables** con Atomic Design y TypeScript end-to-end.
- **Implementar i18n** con routing internacionalizado.
- **Modelar dominios** complejos (rifas, tickets, sorteos verificables) con tipos y validación.

## 📄 Licencia

MIT
