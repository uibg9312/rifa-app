import { NextRequest, NextResponse } from 'next/server';

/**
 * PayPal Webhook Handler
 * 
 * Receives payment confirmation from PayPal.
 * In production, this will:
 * 1. Verify the webhook signature via PayPal API
 * 2. Extract the order details from CHECKOUT.ORDER.APPROVED event
 * 3. Confirm the ticket purchase via Supabase RPC (confirm_payment)
 * 4. Send confirmation email via Resend
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Verify PayPal webhook signature
    // TODO: Handle CHECKOUT.ORDER.APPROVED event
    // TODO: Confirm payment in DB
    // TODO: Send confirmation email

    console.log('[PayPal Webhook] Received event (placeholder)', body.event_type);

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('PayPal webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
