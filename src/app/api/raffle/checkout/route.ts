import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const checkoutSchema = z.object({
  number: z.number().int().min(1).max(100),
  buyer_name: z.string().min(2).max(100).trim(),
  buyer_email: z.string().email().max(255).trim().toLowerCase(),
  payment_provider: z.enum(['stripe', 'paypal']),
  locale: z.enum(['es', 'it', 'en']).default('es'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { number, buyer_name, buyer_email, payment_provider, locale } = parsed.data;

    // TODO: Replace with real Supabase + Stripe logic when configured
    // 1. Reserve the number atomically via RPC
    // 2. Create Stripe Checkout Session or PayPal Order
    // 3. Return redirect URL

    // For now, return a mock response for development
    if (payment_provider === 'stripe') {
      // Mock Stripe Checkout URL
      const successUrl = `${process.env.NEXT_PUBLIC_APP_URL}/${locale}/checkout/success?number=${number}`;
      const cancelUrl = `${process.env.NEXT_PUBLIC_APP_URL}/${locale}/checkout/cancel`;

      return NextResponse.json({
        url: successUrl, // In production, this will be the Stripe Checkout URL
        message: `Checkout initiated for number ${number} by ${buyer_name} (${buyer_email})`,
      });
    }

    // PayPal flow
    return NextResponse.json({
      orderID: `MOCK-PAYPAL-${number}-${Date.now()}`,
      message: 'PayPal order created (mock)',
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
