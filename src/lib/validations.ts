import { z } from 'zod';

// ── Reserve Number ──
export const reserveNumberSchema = z.object({
  number: z.number().int().min(1).max(100),
  buyer_name: z.string().min(2).max(100).trim(),
  buyer_email: z.string().email().max(255).trim().toLowerCase(),
});

export type ReserveNumberInput = z.infer<typeof reserveNumberSchema>;

// ── Checkout Request ──
export const checkoutRequestSchema = z.object({
  number: z.number().int().min(1).max(100),
  locale: z.enum(['es', 'it', 'en']).default('es'),
});

export type CheckoutRequestInput = z.infer<typeof checkoutRequestSchema>;

// ── Draw Input (Admin) ──
export const drawInputSchema = z.object({
  draw_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  numbers: z.array(z.number().int().min(1).max(90)).length(6),
  jolly: z.number().int().min(1).max(90).optional(),
});

export type DrawInput = z.infer<typeof drawInputSchema>;

// ── GDPR Consent ──
export const gdprConsentSchema = z.object({
  consent_type: z.enum(['privacy_policy', 'terms', 'marketing', 'cookies']),
  granted: z.boolean(),
});

export type GdprConsentInput = z.infer<typeof gdprConsentSchema>;

// ── PayPal Capture ──
export const paypalCaptureSchema = z.object({
  orderID: z.string().min(1),
  number: z.number().int().min(1).max(100),
});

export type PayPalCaptureInput = z.infer<typeof paypalCaptureSchema>;
