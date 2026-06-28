import { NextRequest, NextResponse } from 'next/server';

/**
 * Stripe Webhook Handler
 * 
 * Receives payment confirmation from Stripe Checkout.
 * In production, this will:
 * 1. Verify the webhook signature with stripe.webhooks.constructEvent()
 * 2. Extract the payment_intent from the checkout.session.completed event
 * 3. Confirm the ticket purchase via Supabase RPC (confirm_payment)
 * 4. Send confirmation email via Resend
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const sig = request.headers.get('stripe-signature');

    if (!sig) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      );
    }

    // TODO: Verify webhook signature
    // const event = stripe.webhooks.constructEvent(
    //   body,
    //   sig,
    //   process.env.STRIPE_WEBHOOK_SECRET!
    // );

    // TODO: Handle checkout.session.completed event
    // if (event.type === 'checkout.session.completed') {
    //   const session = event.data.object;
    //   const { number, buyer_email } = session.metadata;
    //   
    //   // Confirm payment in DB
    //   await supabase.rpc('confirm_payment', {
    //     p_number: parseInt(number),
    //     p_payment_intent_id: session.payment_intent,
    //     p_payment_provider: 'stripe',
    //     p_amount: session.amount_total / 100,
    //   });
    //   
    //   // Send confirmation email
    //   await resend.emails.send({ ... });
    // }

    console.log('[Stripe Webhook] Received event (placeholder)');

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Stripe webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
