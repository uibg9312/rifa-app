# Wireframes y Componentes — RifaOnline

## 1. Mapa de Páginas y Componentes

```
[locale]/
├── page.tsx (Landing)
│   ├── <Header />
│   │   ├── Logo
│   │   ├── <LanguageSwitcher />
│   │   └── Nav: [Reglas, Comprar]
│   ├── <HeroSection />
│   │   ├── H1 + H2 + CTA
│   │   └── Stats: números vendidos / disponibles
│   ├── <NumberGrid />
│   │   ├── 100x <NumberCell />
│   │   ├── <GridLegend /> (Available, Reserved, Sold, Winner)
│   │   └── <NumberCounter /> (XX/100 disponibles)
│   ├── <HowItWorks />
│   │   ├── Step 1: Elige número
│   │   ├── Step 2: Paga seguro
│   │   └── Step 3: Espera el sorteo
│   ├── <DrawInfo />
│   │   ├── Fecha del sorteo
│   │   ├── Descripción del SuperEnalotto
│   │   └── Link verificación
│   ├── <PrizeSection />
│   │   ├── Imagen del premio
│   │   └── Descripción
│   └── <Footer />
│       ├── Disclaimer legal
│       ├── Links: Privacidad, Términos, Reglas
│       └── © RifaOnline 2026
│
├── checkout/
│   └── page.tsx
│       ├── <CheckoutHeader /> (Número seleccionado + precio)
│       ├── <BuyerForm /> (nombre, email)
│       ├── <PaymentSelector />
│       │   ├── <StripeCheckoutButton />
│       │   └── <PayPalCheckoutButton />
│       └── <OrderSummary />
│
├── checkout/success/
│   └── page.tsx
│       └── <SuccessConfirmation />
│           ├── ✅ Icono animado
│           ├── "Número #XX asegurado"
│           ├── Resumen de compra
│           └── CTA: "Ver todos los números"
│
├── checkout/cancel/
│   └── page.tsx
│       └── <CancelledMessage />
│           └── CTA: "Intentar de nuevo"
│
├── rules/
│   └── page.tsx
│       ├── <RulesExplanation />
│       │   ├── Pasos numerados con iconos
│       │   ├── Ejemplo visual de cálculo
│       │   └── Link a sisal.it
│       └── <FAQ />
│           └── Accordion con preguntas
│
├── privacy/
│   └── page.tsx
│       └── <PrivacyPolicy />
│
└── admin/ (protegido)
    └── page.tsx
        ├── <AdminLogin /> (si no autenticado)
        ├── <Dashboard />
        │   ├── Stats: vendidos, recaudación, pendientes
        │   └── Tabla de tickets con estados
        ├── <DrawManager />
        │   ├── Input: números del SuperEnalotto
        │   ├── Botón: "Calcular ganador"
        │   └── Resultado + notificación
        └── <ExportData /> (CSV)
```

---

## 2. Wireframe — Landing Page (Mobile 375px)

```
┌─────────────────────────┐
│  🎰 RifaOnline    [ES▾] │  ← Header sticky glass
├─────────────────────────┤
│                         │
│  Elige tu número        │  ← H1 (Outfit, 2xl)
│  de la suerte           │
│                         │
│  100 números, 1 gran    │  ← H2 (Inter, text-secondary)
│  premio. Sorteo trans-  │
│  parente vinculado al   │
│  SuperEnalotto italiano │
│                         │
│  ┌───────────────────┐  │
│  │ Ver números       │  │  ← CTA (btn--primary btn--lg)
│  │ disponibles  ↓    │  │
│  └───────────────────┘  │
│                         │
│  72 de 100 disponibles  │  ← Counter animado
│  25€ · Pago seguro      │
├─────────────────────────┤
│                         │
│  ■ Disponible           │  ← Leyenda
│  ■ Reservado            │
│  ■ Vendido              │
│                         │
│  ┌──┬──┬──┬──┬──┬──┬──┐ │
│  │01│02│03│04│05│06│07│ │  ← Grid 7 cols mobile
│  ├──┼──┼──┼──┼──┼──┼──┤ │     (10 cols desktop)
│  │08│09│10│11│12│13│14│ │
│  ├──┼──┼──┼──┼──┼──┼──┤ │  Verde = disponible
│  │15│16│17│18│19│20│21│ │  Gris  = vendido
│  ├──┼──┼──┼──┼──┼──┼──┤ │  Ámbar = reservado
│  │22│23│24│25│26│27│28│ │
│  ├──┼──┼──┼──┼──┼──┼──┤ │
│  │...    continúa   ...│ │
│  ├──┼──┼──┼──┼──┼──┼──┤ │
│  │93│94│95│96│97│98│99│ │
│  ├──┴──┴──┼──┼──┴──┴──┤ │
│  │  100   │  │        │ │
│  └────────┴──┴────────┘ │
├─────────────────────────┤
│                         │
│  ¿Cómo funciona?        │  ← Section "How it works"
│                         │
│  ① Elige tu número      │
│     Selecciona uno de   │
│     los 100 números     │
│                         │
│  ② Paga seguro          │
│     Con tarjeta o       │
│     PayPal              │
│                         │
│  ③ Espera el sorteo     │
│     Vinculado al        │
│     SuperEnalotto       │
├─────────────────────────┤
│                         │
│  🏆 El Premio           │
│                         │
│  [Imagen del premio]    │
│  Descripción...         │
├─────────────────────────┤
│  📋 Reglas · 🔒 Priv.  │
│  Disclaimer legal...    │
│  © RifaOnline 2026      │
└─────────────────────────┘
```

---

## 3. Wireframe — Checkout (Mobile)

```
┌─────────────────────────┐
│  ← Volver    Checkout   │
├─────────────────────────┤
│                         │
│  ┌───────────────────┐  │
│  │  Número #42       │  │  ← Card glass con número
│  │  25€              │  │     seleccionado
│  └───────────────────┘  │
│                         │
│  Tus datos              │
│  ┌───────────────────┐  │
│  │ Nombre completo   │  │
│  └───────────────────┘  │
│  ┌───────────────────┐  │
│  │ Email             │  │
│  └───────────────────┘  │
│  □ Acepto las reglas    │
│    y la política de     │
│    privacidad           │
│                         │
│  Elige cómo pagar       │
│                         │
│  ┌───────────────────┐  │
│  │  💳 Tarjeta       │  │  ← Stripe Checkout
│  │  (Stripe)         │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │  PayPal           │  │  ← PayPal Buttons
│  │  [PayPal Button]  │  │
│  └───────────────────┘  │
│                         │
│  🔒 Pago 100% seguro   │
│  Nunca almacenamos      │
│  datos de tu tarjeta    │
└─────────────────────────┘
```

---

## 4. Wireframe — Admin Panel

```
┌─────────────────────────┐
│  Admin · RifaOnline     │
├─────────────────────────┤
│                         │
│  Dashboard              │
│  ┌─────┬─────┬────────┐│
│  │ 28  │ 72  │ 700€   ││  ← Stats cards
│  │Sold │Avail│Revenue ││
│  └─────┴─────┴────────┘│
│                         │
│  Sorteo                 │
│  ┌───────────────────┐  │
│  │ Fecha: 2026-04-26 │  │
│  │ Números SE: ___   │  │  ← Input 6 números
│  │ Jolly: ___        │  │
│  │ [Calcular Ganador] │  │
│  └───────────────────┘  │
│                         │
│  Tickets                │
│  ┌──┬──────┬─────┬───┐  │
│  │# │Estado│Buyer│€  │  │  ← Tabla de tickets
│  ├──┼──────┼─────┼───┤  │
│  │01│Sold  │Juan │25 │  │
│  │02│Avail │ --  │ - │  │
│  │03│Sold  │Mari │25 │  │
│  └──┴──────┴─────┴───┘  │
│                         │
│  [Exportar CSV]         │
└─────────────────────────┘
```

---

## 5. Clasificación Atomic Design

### ⚛️ Átomos (Elementos primitivos, indivisibles)
| Componente | Propósito |
|:-----------|:----------|
| `<NumberCell />` | Celda individual de un número (1-100) con estado visual |
| `<Button />` | Botón reutilizable (primary, secondary, lg) |
| `<Input />` | Campo de formulario con label y validación |
| `<Badge />` | Etiqueta de estado (Disponible, Vendido, etc.) |
| `<Logo />` | Logotipo de la app |
| `<Icon />` | Iconos SVG inline (check, lock, arrow, etc.) |
| `<Spinner />` | Indicador de carga animado |

### 🧬 Moléculas (Combinaciones de átomos con propósito único)
| Componente | Composición |
|:-----------|:------------|
| `<GridLegend />` | Badge × 4 (Available, Reserved, Sold, Winner) |
| `<NumberCounter />` | Icon + número animado + texto "de 100 disponibles" |
| `<PaymentSelector />` | Button × 2 (Stripe, PayPal) + labels |
| `<OrderSummary />` | Badge + número + precio |
| `<LanguageSwitcher />` | Button dropdown con flags |
| `<StepCard />` | Icon + título + descripción (para "How it works") |
| `<CheckoutHeader />` | NumberCell (preview) + precio |

### 🦠 Organismos (Secciones complejas, autónomas)
| Componente | Composición |
|:-----------|:------------|
| `<Header />` | Logo + Nav + LanguageSwitcher (sticky glass) |
| `<HeroSection />` | H1 + H2 + Button CTA + NumberCounter |
| `<NumberGrid />` | NumberCell × 100 + GridLegend + Realtime subscription |
| `<HowItWorks />` | StepCard × 3 |
| `<PrizeSection />` | Image + description + glassmorphism card |
| `<DrawInfo />` | Fecha + descripción SuperEnalotto + link verificación |
| `<CheckoutFlow />` | CheckoutHeader + BuyerForm + PaymentSelector + OrderSummary |
| `<DrawResult />` | Reveal animado de números SE + cálculo paso a paso |
| `<AdminDashboard />` | Stats cards + TicketsTable + DrawManager + ExportData |
| `<Footer />` | Disclaimer + links + copyright |
| `<FAQ />` | Accordion con preguntas/respuestas |

### 📄 Templates (Layouts de página)
| Template | Organismos |
|:---------|:-----------|
| `LandingTemplate` | Header + HeroSection + NumberGrid + HowItWorks + PrizeSection + DrawInfo + Footer |
| `CheckoutTemplate` | Header (minimal) + CheckoutFlow + Footer (minimal) |
| `AdminTemplate` | AdminHeader + AdminDashboard |
| `ContentTemplate` | Header + prose content (Rules, Privacy) + Footer |

---

## 6. Componentes Críticos — Especificaciones Detalladas

### `<NumberCell />` (Átomo)
- **Props**: `number`, `status`, `onClick`, `isAnimating`
- **Estados visuales**:
  - `available`: bg-esmeralda, cursor pointer, hover scale 1.08
  - `reserved`: bg-ámbar, cursor wait, pulse animation
  - `sold`: bg-gris-muted, opacity 0.6, cursor not-allowed
  - `winner`: bg-dorado, glow animation, border accent
- **Accesibilidad**: `role="button"`, `aria-label="Número X - {estado}"`, `tabIndex=0`
- **Animación de entrada**: GSAP `gsap.from()` con stagger (delay = index * 20ms, ease: "back.out(1.7)")
- **GPU optimization**: `will-change: transform; transform: translateZ(0);`

### `<NumberGrid />` (Organismo)
- **Layout**: CSS Grid `repeat(auto-fill, minmax(48px, 1fr))`
- **Mobile**: ~7 columnas
- **Desktop**: 10 columnas fijas
- **Realtime**: Suscripción a `tickets` via Supabase Realtime
- **Optimistic UI**: Al seleccionar, cambiar a "reserved" inmediatamente mientras Server Action ejecuta
- **Animación de carga**: GSAP `gsap.from(".number-cell", { scale: 0, stagger: 0.02, ease: "back.out(1.7)" })`

### `<PaymentSelector />` (Molécula)
- **Tabs o Cards**: Stripe / PayPal
- **Stripe**: Redirect a Stripe Checkout (hosted page — minimal PCI scope)
- **PayPal**: Inline PayPal Smart Buttons via `@paypal/react-paypal-js`

### `<DrawResult />` (Organismo)
- **Animación**: GSAP Timeline con reveal progresivo de los números del SuperEnalotto
- **Cálculo visible**: Mostrar la fórmula paso a paso con GSAP ScrollTrigger
- **Link verificación**: Botón "Verificar en sisal.it" con URL dinámica

---

## 7. Micro-interacciones Definidas (GSAP + CSS)

| Elemento | Trigger | Motor | Animación |
|:---------|:--------|:------|:----------|
| NumberCell | Hover | CSS | `scale(1.08)` + `box-shadow: var(--shadow-glow)` — GPU via `will-change: transform` |
| NumberCell | Click | CSS | `scale(0.95)` → bounce back via `ease-bounce` |
| NumberCell | Status change (realtime) | GSAP | `gsap.fromTo(el, {backgroundColor: "flash"}, {backgroundColor: newColor, duration: 0.4})` |
| CTA Buttons | Hover | CSS | `box-shadow: var(--shadow-glow)` + `translateY(-2px)` — `will-change: transform, box-shadow` |
| CTA Buttons | Active | CSS | `scale(0.96)` |
| Hero H1 | Load | GSAP | `gsap.from(".hero-h1", {y: 40, opacity: 0, duration: 0.6, ease: "power3.out"})` |
| Grid cells | Load | GSAP | `gsap.from(".number-cell", {scale: 0, stagger: 0.02, ease: "back.out(1.7)"})` |
| Counter | Number change | GSAP | `gsap.to(counter, {innerText: newValue, snap: {innerText: 1}, duration: 1})` |
| Checkout Success | Load | GSAP | SVG path draw: `gsap.from(".checkmark path", {drawSVG: 0, duration: 0.8})` |
| Winner cell | Persistent | CSS | `@keyframes glow-winner` infinite alternate — GPU accelerated |
| Toast notifications | Appear | CSS | `slide-up` + `fade-in` via `@keyframes` |
| How it works | Scroll | GSAP | `ScrollTrigger: gsap.from(".step-card", {y: 30, opacity: 0, stagger: 0.15})` |
| Prize section | Scroll | GSAP | `ScrollTrigger: gsap.from(".prize-card", {scale: 0.9, opacity: 0})` |
