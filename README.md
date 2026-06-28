# Rifa App

An enterprise-grade raffle application built with Next.js, featuring multilingual support (i18n), Atomic Design architecture, and integrated payment gateways.

## Architecture
- **Framework**: Next.js 15
- **Design Pattern**: Atomic Design (Atoms, Molecules, Organisms, Templates)
- **Database & Auth**: Supabase
- **Payments**: Stripe & PayPal integrations
- **i18n**: Multi-language support (English, Spanish, Italian) using `next-intl`
- **Styling**: Tailwind CSS & GSAP for animations
- **Validation**: Zod v4

## Setup
1. Clone the repository.
2. Run `npm install`.
3. Set up your `.env.local` with keys for Supabase, Stripe, and PayPal (see `.env.example`).
4. Run `npm run dev` to start the development server.
